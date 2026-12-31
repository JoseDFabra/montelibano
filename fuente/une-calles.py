# python3 une-calles.py   reconstruye src/10-calles.js = casas/base-calles.json + casas/calles-*.json (se puede correr siempre)
import json,re,glob,os
P='src/10-calles.js';s=open(P).read();i=s.index('const CALLES=')+13;j=s.index(';',i);C=json.loads(s[i:j]);B='casas/base-calles.json'
O=['hospital','sanjose','hotel','zonarosa','pinalito','sanbernardo','tacasaluma','entrada','vianegra','pindo']
def L(z):
    d=json.load(open(f'casas/calles-{z}.json'));d=d.get('calles',d) if isinstance(d,dict) else d
    return [q[:3] for q in d if isinstance(q,list) and len(q)>2 and len(q[2])>1]
if not os.path.exists(B):
    y=[json.dumps(q) for z in('hospital','sanjose') for q in L(z)];json.dump([q for q in C if json.dumps(q) not in y],open(B,'w'),ensure_ascii=False)
R=json.load(open(B));n=len(R);Z=O+[f[13:-5] for f in sorted(glob.glob('casas/calles-*.json')) if f[13:-5] not in O]
for z in Z:
    if os.path.exists(f'casas/calles-{z}.json'):
        q=L(z);R+=q;print(z,len(q))
open(P,'w').write(s[:i]+json.dumps(R,ensure_ascii=False,separators=(',',':'))+s[j:]);print('base',n,'total',len(R))
from collections import Counter
print('repetidas',{k:v for k,v in Counter(q[0] for q in R).items() if v>1})
