import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
  await page.goto(process.argv[2], { waitUntil: 'networkidle2' });
  const content = await page.content();
  console.log(content.length);
  const videoUrl = await page.evaluate(() => {
    const video = document.querySelector('video');
    return video ? video.src : null;
  });
  console.log(videoUrl);
  await browser.close();
})();
