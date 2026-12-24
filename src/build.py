"""Собирает один автономный HTML. Запуск: python build.py"""
import base64,json,pathlib
H=pathlib.Path(__file__).parent; rd=lambda n:(H/n).read_text(encoding='utf8')
UR={'latin':'U+0000-00FF,U+2000-206F,U+2190-2193,U+2212,U+2264,U+2265','cyrillic':'U+0301,U+0400-045F,U+0490-0491,U+2116'}
fonts=''.join(f"@font-face{{font-family:{f};font-weight:400 700;font-display:block;src:url(data:font/woff2;base64,{base64.b64encode((H/f'fonts/{f}-{s}.woff2').read_bytes()).decode()}) format('woff2');unicode-range:{UR[s]}}}\n" for f in('Literata','Commissioner') for s in UR)
ch=[l.split('|') for l in (H.parent.parent/'code/changes.psv').read_text(encoding='utf8').splitlines() if l.strip()]
dj=json.loads(rd('data.json')); dj.pop('pett',None)
js='const D='+json.dumps(dj,ensure_ascii=False,separators=(',',':'))+',HOK=%HOK%,CH='+json.dumps(ch,ensure_ascii=False)+';\n'+rd('content.js')+rd('viz.js')+rd('app.js')
js=js.replace('%HOK%',(H/'hok.txt').read_text().strip()).replace('</script','<\\/script')
out=H.parent/'Презентация_блок-схема.html'
out.write_text(rd('index.src.html').replace('/*FONTS*/',fonts).replace('/*CSS*/',rd('style.css')).replace('/*JS*/',js),encoding='utf8'); print(out,out.stat().st_size//1024,'КБ')
