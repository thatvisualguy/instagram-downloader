with open('page.html', 'r') as f:
    html = f.read()

print(html[:1000])
print("...")
print(html[-1000:])
