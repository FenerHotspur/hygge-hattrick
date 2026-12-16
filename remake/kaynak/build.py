import json, base64, sys, os, re
sys.path.insert(0, '/home/claude/hhr/art')
import importlib, mapgen
R='/home/claude/hhr/'
src=''.join(open(R+'src/'+f).read()+'\n' for f in ['core.js','world.js','actors.js','ui.js','hhui.js','match.js','main.js'])
A=json.load(open(R+'assets.json')); F=json.load(open(R+'font.json'))
uri=lambda p,m:'data:'+m+';base64,'+base64.b64encode(open(p,'rb').read()).decode()
MUS={k:uri(R+f'audio/{k}.ogg','audio/ogg') for k in ('title','city','night','match','boat','final')}
SFX={f[:-4]:uri(R+'audio/sfx/'+f,'audio/ogg') for f in sorted(os.listdir(R+'audio/sfx'))}
L={k:json.load(open(R+f'lang/{k}.json')) for k in ('da','en','tr')}
J=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
src=src.replace('/*ASSETS*/',J(A)).replace('/*FONT*/',J(F)).replace('/*MUSIC*/',J(MUS)).replace('/*SFX*/',J(SFX)).replace('/*MAP*/',J(mapgen.build()))
for k in L: src=src.replace('/*LANG_'+k.upper()+'*/',J(L[k]))
html=open(R+'tpl.html').read().replace('/*JS*/',src)
open(R+'out/index.html','w').write(html)
code=''.join(open(R+'src/'+f).read() for f in ['hhui.js','match.js','main.js','actors.js','world.js'])
keys=set(re.findall(r"T\('([a-zA-Z0-9_]+)'",code))|set(re.findall(r"say\([^,]+,\['([a-zA-Z0-9_]+)'",code))
print('eksik:',sorted(k for k in keys if k not in L['da']))
print('font eksik:',sorted(set(c for l in L.values() for v in l.values() for c in v if c not in F['g'])))
print('boyut',len(html)//1024,'KB')
