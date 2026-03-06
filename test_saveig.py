import requests
import sys

url = sys.argv[1]
headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Origin': 'https://saveig.app',
    'Referer': 'https://saveig.app/'
}
data = {
    'q': url,
    't': 'media',
    'lang': 'en'
}
response = requests.post('https://saveig.app/api/ajaxSearch', headers=headers, data=data)
print(response.status_code)
print(response.text[:500])
