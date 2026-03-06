import instaloader
import re
import sys
import json

def get_shortcode(url):
    match = re.search(r"(?:/p/|/reel/|/tv/)([^/?]+)", url)
    return match.group(1) if match else None

def scrape_instagram(url):
    shortcode = get_shortcode(url)

    if not shortcode:
        return {"error": "Invalid Instagram URL"}

    L = instaloader.Instaloader(
        download_pictures=False,
        download_videos=False,
        download_video_thumbnails=False,
        save_metadata=False,
        quiet=True
    )
    
    # Update user agent to help avoid 401 errors
    L.context._session.headers.update({
        'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1'
    })

    try:
        post = instaloader.Post.from_shortcode(L.context, shortcode)
    except Exception as e:
        return {"error": f"Failed to fetch post: {str(e)}"}

    media = []

    # CAROUSEL POST
    if post.typename == "GraphSidecar":
        for node in post.get_sidecar_nodes():
            if node.is_video:
                media.append(node.video_url)
            else:
                media.append(node.display_url)

    # VIDEO POST / REEL
    elif post.is_video:
        media.append(post.video_url)

    # IMAGE POST
    else:
        media.append(post.url)

    return {
        "caption": post.caption,
        "media": media
    }

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No URL provided"}))
        sys.exit(1)
    
    url = sys.argv[1]
    result = scrape_instagram(url)
    print(json.dumps(result))
