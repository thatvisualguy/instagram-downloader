import requests
import json

try:
    response = requests.get('https://instances.cobalt.tools/instances.json')
    print(response.status_code)
    print(response.text[:500])
except Exception as e:
    print(e)
