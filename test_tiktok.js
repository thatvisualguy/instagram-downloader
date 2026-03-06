import { TiktokDL } from '@tobyg74/tiktok-api-dl';

(async () => {
  try {
    const url = process.argv[2] || 'https://www.tiktok.com/@tiktok/video/7106594312292453675';
    const result = await TiktokDL(url);
    console.log(JSON.stringify(result, null, 2));
  } catch (e) {
    console.error(e);
  }
})();
