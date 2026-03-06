import instagram from '@mrnima/instagram-downloader';

(async () => {
  try {
    const url = process.argv[2] || 'https://www.instagram.com/p/C3_0_0_0_0/';
    const result = await instagram(url);
    console.log(JSON.stringify(result, null, 2));
  } catch (e) {
    console.error(e);
  }
})();
