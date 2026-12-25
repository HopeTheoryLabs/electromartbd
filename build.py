"""Build the portable demo from local assets with no network or dependencies."""
from pathlib import Path
import json,base64

ROOT=Path(__file__).resolve().parent
def build():
    src=ROOT/'src'
    page=(src/'shell.html').read_text(encoding='utf8')
    rows=json.loads((src/'products.json').read_text(encoding='utf8'))
    if len(rows)!=49 or [x['i'] for x in rows]!=list(range(49)):
        raise ValueError('Changing stable indices requires updating categories, variants and tests')
    if any(type(x['p']) is not int or x['p']<=0 for x in rows):
        raise ValueError('Expected positive whole BDT')
    data=json.dumps(rows,ensure_ascii=False,separators=(',',':'))
    if '<' in data.replace('<2mA','') or '@@' in data:
        raise ValueError('Review non-text catalog values before publishing')
    for f in ('theme.css','app.js'):
        page=page.replace('@@'+f+'@@',(src/f).read_text(encoding='utf8').replace('JSON_DATA',data))
    for image in ('hero','grid'):
        raw=(ROOT/'assets'/(image+'.jpg')).read_bytes()
        page=page.replace('@@'+image+'@@','data:image/jpeg;base64,'+base64.b64encode(raw).decode())
    if '@@' in page: raise ValueError('Unresolved placeholder')
    return page

if __name__=='__main__':
    (ROOT/'index.html').write_bytes(build().encode('utf8'))

