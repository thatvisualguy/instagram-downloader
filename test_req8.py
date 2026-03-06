import re
with open('page2.html', 'r') as f:
    html = f.read()

print("video_url:", len(re.findall(r'video_url', html)))
print("graphql:", len(re.findall(r'graphql', html)))
print("blob:", len(re.findall(r'blob:', html)))
print("mp4:", len(re.findall(r'\.mp4', html)))
