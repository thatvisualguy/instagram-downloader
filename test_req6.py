import re
with open('page.html', 'r') as f:
    html = f.read()

print("video_versions:", len(re.findall(r'video_versions', html)))
print("display_resources:", len(re.findall(r'display_resources', html)))
print("image_versions2:", len(re.findall(r'image_versions2', html)))
print("video_url:", len(re.findall(r'video_url', html)))
print("display_url:", len(re.findall(r'display_url', html)))
print("shortcode_media:", len(re.findall(r'shortcode_media', html)))
print("xdt_shortcode_media:", len(re.findall(r'xdt_shortcode_media', html)))
print("carousel_media:", len(re.findall(r'carousel_media', html)))
print("edge_sidecar_to_children:", len(re.findall(r'edge_sidecar_to_children', html)))
