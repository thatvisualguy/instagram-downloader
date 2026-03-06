import fetch from 'node-fetch';

async function run() {
  const res = await fetch('http://localhost:3000/api/transcribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' })
  });
  const data = await res.json();
  console.log(data);
}
run();
