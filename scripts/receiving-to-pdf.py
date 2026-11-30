# Render bon-de-réception .md files to a PDF: photo + name/code + big qty badge per row.
# Usage: python3 scripts/receiving-to-pdf.py <out.pdf> <bon1.md> [bon2.md ...]
# Photos: Flood Irrigation/receiving/img/<key>.jpg, matched by keyword in IMAGE_BY_KEYWORD.
import html,os,subprocess,sys,tempfile
IMAGE_DIRECTORY=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','Flood Irrigation','receiving','img'))
output_path,markdown_paths=sys.argv[1],sys.argv[2:]
IMAGE_BY_KEYWORD={'0173005':'r_flex','Y 45':'r_wye','coude 90 extra':'r_elbow','bouchon permanent':'r_cap','Sealproof':'a_flex','Barrina':'a_t8','19–29':'a_clamp',
'ICC C075':'camC','ICC E075':'camE','II 439131':'reduit','II 1436131':'adapt_red','II 861104':'mamelon','II 1406015':'coude','II 1429211':'manchon_reduit','II 1401010':'te','II 1401007':'te','II 1436010':'adapt_male','II 1436007':'adapt_male','II 448010':'capuchon','IC HAS':'collier','IS 42155':'valvebarb','IB MI4':'coudebarb','IV 0920':'valvepvc'}
IMAGE_BY_KEYWORD['Aqua-Dynamic']='r_flex'
def pick(t):
    for k,v in IMAGE_BY_KEYWORD.items():
        if k.lower() in t.lower(): return v
out=''
for markdown_path in markdown_paths:
    for l in open(markdown_path).read().split('\n'):
        if l.startswith('# '): out+=f'<h1>{html.escape(l[2:])}</h1>'
        elif l.startswith('## '): out+=f'<h2>{html.escape(l[3:])}</h2>'
        elif l.startswith('- [ ] '):
            t=l[6:]; i=pick(t)
            im=f'<img src="file://{IMAGE_DIRECTORY}/{i}.jpg">' if i else '<div class="ph"></div>'
            p=[x.strip() for x in t.split(' · ')]
            name=p[0]; qty=p[1] if len(p)>1 else ''; code=p[2] if len(p)>2 else ''
            c=f'<div class="code">{html.escape(code)}</div>' if code else ''
            out+=f'<div class="row"><span class="cb">☐</span>{im}<div class="txt">{html.escape(name)}{c}</div><span class="qty">× {html.escape(qty)}</span></div>'
css="body{font-family:sans-serif;margin:20px;color:#222}h1{font-size:18px;border-bottom:2px solid #2a7;margin-top:22px}h2{font-size:13px;color:#2a7;margin:10px 0 4px}.row{display:flex;align-items:center;gap:10px;padding:3px 0;border-bottom:1px solid #eee;break-inside:avoid;font-size:12px}.cb{font-size:18px}.txt{flex:1}.code{color:#777;font-size:10px}.qty{font-size:18px;font-weight:700;min-width:70px;text-align:right;background:#e8f6ef;border-radius:6px;padding:4px 10px}img,.ph{width:48px;height:48px;object-fit:contain;background:#f4f4f4}"
page=tempfile.NamedTemporaryFile('w',suffix='.html',delete=False)
page.write(f'<!doctype html><meta charset="utf-8"><title>Bons de réception</title><style>{css}</style>{out}');page.close()
subprocess.run(['chromium','--headless','--disable-gpu','--no-sandbox','--no-pdf-header-footer',f'--print-to-pdf={output_path}','--allow-file-access-from-files',page.name],stderr=subprocess.DEVNULL,check=True)
os.unlink(page.name);print('wrote',output_path)
