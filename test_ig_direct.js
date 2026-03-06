import { instagramGetUrl } from 'instagram-url-direct';

(async () => {
  try {
    const url = 'https://www.instagram.com/p/C3_0_0_0_0/'; // This is an invalid URL, but let's try a valid one
    const validUrl = 'https://www.instagram.com/p/C-VvY5_S_0_/'; // Some random valid-looking URL format
    const result = await instagramGetUrl('https://www.instagram.com/p/C-VvY5_S_0_/');
    console.log(JSON.stringify(result, null, 2));
  } catch (e) {
    console.error(e);
  }
})();
