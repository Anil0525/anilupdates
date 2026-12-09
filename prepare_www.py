"""Website files ni www lo copy chesi, app kosam index.html ni patch chestundi."""
import os, re, shutil

ROOT = os.path.abspath(os.path.dirname(__file__))
SRC = os.path.abspath(os.environ.get('SITE_DIR', 'site'))
WWW = os.path.join(ROOT, 'www')
SKIP = {'.github', '.git', 'node_modules', 'CNAME', 'sw.js'}

if os.path.exists(WWW):
    shutil.rmtree(WWW)
os.makedirs(WWW)

for name in os.listdir(SRC):
    if name in SKIP or name.startswith('.'):
        continue
    src = os.path.join(SRC, name)
    dst = os.path.join(WWW, name)
    if os.path.isdir(src):
        shutil.copytree(src, dst)
    else:
        shutil.copy2(src, dst)

index = os.path.join(WWW, 'index.html')
if not os.path.exists(index):
    raise SystemExit('index.html website repo lo ledu!')

html = open(index, encoding='utf-8').read()
html = re.sub(r'<script[^>]*googlesyndication\.com[^>]*>\s*</script>', '', html, flags=re.I)

bridge = open(os.path.join(ROOT, 'app-bridge.js'), encoding='utf-8').read()
tag = '<script>\n' + bridge + '\n</script>'
if re.search(r'<head[^>]*>', html, flags=re.I):
    html = re.sub(r'(<head[^>]*>)', lambda m: m.group(1) + tag, html, count=1, flags=re.I)
else:
    html = tag + html

open(index, 'w', encoding='utf-8').write(html)
print('www ready')
