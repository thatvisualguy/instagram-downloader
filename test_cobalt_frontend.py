import requests

try:
    response = requests.get('https://cobalt.tools/')
    print(response.status_code)
    print(response.text[:1000])
except Exception as e:
    print(e)
