import requests
import sys

url = sys.argv[1]
headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}
response = requests.get(url + "&__a=1&__d=dis", headers=headers)
print(response.status_code)
print(response.text[:500])
