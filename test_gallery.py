import sys
import json
import subprocess

url = sys.argv[1]
try:
    result = subprocess.run(['gallery-dl', '-j', url], capture_output=True, text=True)
    print(result.stdout)
except Exception as e:
    print(e)
