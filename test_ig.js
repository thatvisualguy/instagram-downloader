const { chromium } = require('playwright');
const path = require('path');
process.env.PLAYWRIGHT_BROWSERS_PATH = path.join(process.cwd(), '.playwright');

(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  });
  const page = await context.newPage();
  await page.goto('https://www.instagram.com/p/DVgIxEMjAKS/?img_index=1&igsh=bTk4bHBqZnJ0ZWF6', { waitUntil: 'networkidle', timeout: 30000 });
  
  const title = await page.title();
  console.log('Title:', title);
  
  const html = await page.content();
  console.log('HTML length:', html.length);
  
  if (html.includes('login')) {
    console.log('Login page detected');
  }
  
  await browser.close();
})();
