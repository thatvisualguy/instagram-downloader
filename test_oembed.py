import requests
import sys

url = sys.argv[1]

try:
    response = requests.get(f'https://api.instagram.com/oembed/?url={url}')
    print(response.status_code)
    print(response.text[:500])
except Exception as e:
    print(e)
