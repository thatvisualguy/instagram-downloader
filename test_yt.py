import yt_dlp
import sys
import json

def scrape_instagram_fallback(url):
    ydl_opts = {
        'quiet': True,
        'extract_flat': False,
        'dump_single_json': True,
    }
    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(url, download=False)
        return info

url = sys.argv[1]
print(json.dumps(scrape_instagram_fallback(url)))
