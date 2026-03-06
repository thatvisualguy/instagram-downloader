import requests
import sys
import re
import json

url = sys.argv[1]
headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}
response = requests.get(url, headers=headers)

# Find __additionalDataLoaded
match = re.search(r'window\.__additionalDataLoaded\([^,]+,\s*({.+?})\);', response.text)
if match:
    data = json.loads(match.group(1))
    print("Found __additionalDataLoaded")
else:
    print("Not found __additionalDataLoaded")
    
# Find sharedData
match2 = re.search(r'window\._sharedData\s*=\s*({.+?});</script>', response.text)
if match2:
    print("Found _sharedData")
else:
    print("Not found _sharedData")
    
# Find xdt_api__v1__media__shortcode__web_info
match3 = re.search(r'"xdt_api__v1__media__shortcode__web_info":\s*({.+?})\s*,\s*"', response.text)
if match3:
    print("Found xdt_api__v1__media__shortcode__web_info")
else:
    print("Not found xdt_api__v1__media__shortcode__web_info")

# Find require("PolarisPostRoot")
match4 = re.search(r'require\("PolarisPostRoot"\.react\),\[{"post":({.+?})\]', response.text)
if match4:
    print("Found PolarisPostRoot")
else:
    print("Not found PolarisPostRoot")
