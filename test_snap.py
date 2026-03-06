import requests
import sys
import re

url = sys.argv[1]

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': '*/*',
    'Origin': 'https://snapinsta.app',
    'Referer': 'https://snapinsta.app/'
}

data = {
    'url': url,
    'action': 'post'
}

try:
    response = requests.post('https://snapinsta.app/action.php', headers=headers, data=data)
    print(response.status_code)
    print(response.text[:500])
except Exception as e:
    print(e)
