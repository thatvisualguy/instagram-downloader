import re
import json

with open('page.html', 'r') as f:
    html = f.read()

print("video_url:", len(re.findall(r'"video_url":"[^"]*"', html)))
print("display_url:", len(re.findall(r'"display_url":"[^"]*"', html)))
print("graphql:", len(re.findall(r'graphql', html)))
print("require:", len(re.findall(r'require\([^)]+\)', html)))

# Let's find any large JSON object
matches = re.findall(r'<script type="application/json" data-sjs>([^<]+)</script>', html)
print("data-sjs scripts:", len(matches))

matches2 = re.findall(r'<script type="application/json" data-requiremodule="[^"]+">([^<]+)</script>', html)
print("data-requiremodule scripts:", len(matches2))

matches3 = re.findall(r'<script type="application/json">([^<]+)</script>', html)
print("application/json scripts:", len(matches3))
