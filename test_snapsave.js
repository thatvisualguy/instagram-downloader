import { snapsave } from 'snapsave-media-downloader';

(async () => {
  try {
    const url = 'https://www.instagram.com/p/C3_0_0_0_0/';
    const result = await snapsave(url);
    console.log(JSON.stringify(result, null, 2));
  } catch (e) {
    console.error(e);
  }
})();
