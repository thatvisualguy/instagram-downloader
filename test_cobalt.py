import requests
import json

url = "https://api.cobalt.tools/api/json"
headers = {
    "Accept": "application/json",
    "Content-Type": "application/json"
}
data = {
    "url": "https://www.instagram.com/p/DVX6zK-DBu4/?igsh=MTFicTFianN0MGNpbQ=="
}
try:
    response = requests.post(url, headers=headers, json=data)
    print(response.status_code)
    print(response.text)
except Exception as e:
    print(e)
