import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
  
  page.on('response', async (response) => {
    const url = response.url();
    if (url.includes('graphql')) {
      try {
        const text = await response.text();
        if (text.includes('video_url')) {
          console.log('Found video_url in response:', url);
          console.log(text.substring(0, 200));
        }
      } catch (e) {}
    }
  });

  await page.goto(process.argv[2], { waitUntil: 'networkidle2' });
  await browser.close();
})();
