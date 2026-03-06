import express from 'express';
import { createServer as createViteServer } from 'vite';
import { Readable } from 'stream';
import { snapsave } from 'snapsave-media-downloader';
import ffmpeg from 'fluent-ffmpeg';
import ffmpegStatic from 'ffmpeg-static';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { GoogleGenAI } from '@google/genai';

if (ffmpegStatic) {
  ffmpeg.setFfmpegPath(ffmpegStatic);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.post('/api/scrape', async (req, res) => {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    try {
      const result = await snapsave(url);
      
      if (!result || !result.success || !result.data || !result.data.media || result.data.media.length === 0) {
        throw new Error('Could not find any media on this page. The post might be private or require login.');
      }

      return res.json({
        caption: '', // snapsave doesn't seem to return caption
        media: result.data.media.map((m: any) => ({ url: m.url, type: m.type || (m.url.includes('.mp4') ? 'video' : 'image') }))
      });
    } catch (error: any) {
      console.error('Error scraping Instagram URL:', error);
      return res.status(500).json({ error: error.message || 'Failed to scrape Instagram URL. Please check if the link is valid and public.' });
    }
  });

  app.get('/api/download', async (req, res) => {
    const mediaUrl = req.query.url as string;
    const download = req.query.download === 'true';
    if (!mediaUrl) {
      return res.status(400).send('URL is required');
    }

    try {
      const response = await fetch(mediaUrl);
      if (!response.ok) {
        throw new Error(`Failed to fetch media: ${response.statusText}`);
      }

      const contentType = response.headers.get('content-type') || 'application/octet-stream';
      res.setHeader('Content-Type', contentType);
      
      if (download) {
        res.setHeader('Content-Disposition', 'attachment');
      } else {
        res.setHeader('Content-Disposition', 'inline');
      }

      if (response.body) {
        // @ts-ignore
        const readable = Readable.fromWeb(response.body);
        readable.pipe(res);
      } else {
        res.status(500).send('No response body');
      }
    } catch (err) {
      console.error('Error downloading media:', err);
      res.status(500).send('Failed to download media');
    }
  });

  app.post('/api/ocr', async (req, res) => {
    const { imageUrl } = req.body;
    if (!imageUrl) {
      return res.status(400).json({ error: 'Image URL is required' });
    }

    const openRouterApiKey = process.env.OPENROUTER_API_KEY;
    if (!openRouterApiKey) {
      return res.status(500).json({ error: 'OPENROUTER_API_KEY is not configured on the server.' });
    }

    try {
      // Fetch the image first to convert it to base64, as the URL might be temporary or restricted
      const imageRes = await fetch(imageUrl);
      if (!imageRes.ok) {
        throw new Error(`Failed to fetch image for OCR: ${imageRes.statusText}`);
      }
      
      const arrayBuffer = await imageRes.arrayBuffer();
      const base64Image = Buffer.from(arrayBuffer).toString('base64');
      const mimeType = imageRes.headers.get('content-type') || 'image/jpeg';
      const dataUrl = `data:${mimeType};base64,${base64Image}`;

      const orRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${openRouterApiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.APP_URL || 'http://localhost:3000',
          'X-Title': 'Instagram Downloader & OCR'
        },
        body: JSON.stringify({
          model: 'qwen/qwen3-vl-30b-a3b-thinking',
          messages: [
            {
              role: 'user',
              content: [
                { type: 'text', text: 'Extract all the text from this image. Return ONLY the extracted text, without any additional commentary or formatting.' },
                { type: 'image_url', image_url: { url: dataUrl } }
              ]
            }
          ]
        })
      });

      const orData = await orRes.json();
      if (!orRes.ok) {
        console.error('OpenRouter API error:', orData);
        throw new Error(orData.error?.message || 'Failed to process image with OpenRouter');
      }

      const text = orData.choices?.[0]?.message?.content || '';
      return res.json({ text: text.trim() });
    } catch (err: any) {
      console.error('Error in OCR:', err);
      return res.status(500).json({ error: err.message || 'Failed to extract text from image' });
    }
  });

  app.post('/api/extract-audio', async (req, res) => {
    const { videoUrl } = req.body;
    if (!videoUrl) {
      return res.status(400).json({ error: 'Video URL is required' });
    }

    const tempVideoPath = path.join(os.tmpdir(), `video-${Date.now()}.mp4`);
    const tempAudioPath = path.join(os.tmpdir(), `audio-${Date.now()}.mp3`);

    try {
      // 1. Download the video
      const videoRes = await fetch(videoUrl);
      if (!videoRes.ok) {
        throw new Error(`Failed to fetch video: ${videoRes.statusText}`);
      }
      const arrayBuffer = await videoRes.arrayBuffer();
      fs.writeFileSync(tempVideoPath, Buffer.from(arrayBuffer));

      // 2. Extract audio using ffmpeg
      await new Promise<void>((resolve, reject) => {
        ffmpeg(tempVideoPath)
          .toFormat('mp3')
          .audioBitrate(64) // Lower bitrate to save size
          .on('error', (err) => {
            console.error('ffmpeg error:', err);
            reject(err);
          })
          .on('end', () => {
            resolve();
          })
          .save(tempAudioPath);
      });

      // 3. Read audio and return as base64
      const audioBuffer = fs.readFileSync(tempAudioPath);
      const base64Audio = audioBuffer.toString('base64');

      return res.json({ base64Audio });
    } catch (err: any) {
      console.error('Error extracting audio:', err);
      return res.status(500).json({ error: err.message || 'Failed to extract audio from video' });
    } finally {
      // Clean up temp files
      if (fs.existsSync(tempVideoPath)) {
        fs.unlinkSync(tempVideoPath);
      }
      if (fs.existsSync(tempAudioPath)) {
        fs.unlinkSync(tempAudioPath);
      }
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
