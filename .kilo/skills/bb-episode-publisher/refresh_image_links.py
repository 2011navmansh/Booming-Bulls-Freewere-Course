import pathlib
import re
import sys
from urllib.parse import unquote

root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else r"C:\Projects\Booming Bulls Trading course")
pattern = re.compile(r"https://(?:www\.modelscope\.ai|img\.youtube\.com)\S+")
images = set()

for path in root.iterdir():
    if path.suffix not in (".html", ".css", ".js"):
        continue
    text = path.read_text(encoding="utf-8")
    for raw in pattern.findall(text):
        url = re.split(r"['\")>},]", raw)[0].replace("&amp;", "&")
        lower = unquote(url).lower()
        if any(ext in lower for ext in (".mp4", ".mp3", ".webm")):
            continue
        if any(ext in lower for ext in (".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif")):
            images.add(url)

out = root / "image-links.txt"
out.write_text("\n".join(sorted(images)) + "\n", encoding="utf-8")
print("%d image URLs -> %s" % (len(images), out))
for url in sorted(images):
    print(url)
