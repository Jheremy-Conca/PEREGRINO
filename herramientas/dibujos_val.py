import sys,re
sys.path.insert(0,'/home/user/PEREGRINO/herramientas')
src=open('/home/user/PEREGRINO/juego/game/graficos.js').read()
P=set(re.findall(r'(\w):0x',re.search(r'BPAL=\{(.*?)\}',src).group(1)))|{'.'}
import glob
for r in sorted(glob.glob('/home/user/PEREGRINO/herramientas/dibujos/*.txt')):
    nom=None;n=0
    for i,l in enumerate(open(r,encoding='utf-8').read().split('\n')+['== ']):
        if l.startswith('#'):continue
        if l.startswith('== '):
            if nom and n!=14: print(r[-10:],nom,'filas',n)
            nom=l[3:];n=0
        elif l.strip():
            n+=1;l=l.strip()
            if len(l) not in(9,18) or set(l)-P: print(r[-10:],i+1,nom,repr(l))
