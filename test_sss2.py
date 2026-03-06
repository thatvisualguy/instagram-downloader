import requests
import sys

url = sys.argv[1]
headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Origin': 'https://sssinstagram.com',
    'Referer': 'https://sssinstagram.com/',
    'X-Requested-With': 'XMLHttpRequest'
}
data = {
    'id': url,
    'locale': 'en',
    'tt': '0'
}
try:
    response = requests.post('https://sssinstagram.com/request', headers=headers, data=data)
    print(response.status_code)
    print(response.text[:500])
except Exception as e:
    print(e)
