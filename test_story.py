import instaloader
import sys

L = instaloader.Instaloader()
try:
    story_item = instaloader.StoryItem.from_mediaid(L.context, int(sys.argv[1]))
    print(story_item.video_url or story_item.url)
except Exception as e:
    print(e)
