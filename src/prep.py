"""Готовит data.json для презентации. Запуск: python prep.py папка_с_сырыми_данными"""
import sys,json,csv,math,pathlib
from shapely.geometry import shape,box
R=pathlib.Path(sys.argv[1]); here=pathlib.Path(__file__).parent; P=here.parent.parent
merc=lambda la: math.degrees(math.log(math.tan(math.pi/4+math.radians(la)/2)))
def proj(b,W):
    x0,y0,x1,y1=b; k=W/(x1-x0); H=k*(merc(y1)-merc(y0))
    return (lambda lo,la,*_:(round((lo-x0)*k,1),round((merc(y1)-merc(la))*k,1))),round(H,1)
def land(f,b,W,tol):
    p,H=proj(b,W); bx=box(*b); d=''
    for ft in json.load(open(R/f))['features']:
        g=shape(ft['geometry']).buffer(0).intersection(bx).simplify(tol)
        for q in getattr(g,'geoms',[g]):
            if q.geom_type!='Polygon' or q.area<tol*tol*4: continue
            for ring in [q.exterior,*q.interiors]:
                d+='M'+'L'.join(f'{a},{c}' for a,c in (p(*xy) for xy in ring.coords))+'Z'
    return d,H,p
def faults(b,p):
    bx=box(*b); d=''; n=0
    for ft in json.load(open(R/'gem.json'))['features']:
        g=shape(ft['geometry'])
        if not g.intersects(bx): continue
        g=g.intersection(bx).simplify(.02); n+=1
        for l in getattr(g,'geoms',[g]):
            if l.geom_type=='LineString': d+='M'+'L'.join(f'{a},{c}' for a,c in (p(*xy) for xy in l.coords))
    return d,n
sta=[]
for l in open(P/'data/raw/ngl_DataHoldings.txt'):
    q=l.split()
    try: n=int(q[10]); la=float(q[1]); lo=(float(q[2])+180)%360-180
    except Exception: continue
    if n>1000: sta.append((q[0],la,lo,q[7],q[8],n))
eq=[(float(r['latitude']),float(r['longitude']),float(r['mag']),r['time'][:10],float(r['depth'] or 0),r['place']) for r in csv.DictReader(open(R/'q6.csv'))]
out={}
for key,b,W,tol in (('arc',(138,40,167,58),900,.03),('kam',(153,49.6,167,59),460,.03)):
    d,H,p=land('land50.json',b,W,tol); f,n=faults(b,p); ins=lambda la,lo:b[1]<la<b[3] and b[0]<lo<b[2]
    out[key]=dict(W=W,H=H,land=d,faults=f,nf=n,sta=[[s[0],*p(s[2],s[1]),s[3],s[4],s[5]] for s in sta if ins(s[1],s[2])],eq=[[*p(e[1],e[0]),*e[2:]] for e in eq if ins(e[0],e[1])],box=b)
d,H,_=land('land110.json',(-180,-58,180,78),1000,.4); out['world']=dict(W=1000,H=H,land=d,top=merc(78),k=1000/360)
r=[l.split() for l in open(R/'pett.txt')][1:]
ser=[(x[1],float(x[2]),*[(float(x[i])+float(x[i+1]))*1e3 for i in (7,9,11)]) for x in r if 2025.0<=float(x[2])<2026.0]
o=ser[0]; out['pett']=[[s[0],round(s[1],4)]+[round(s[i]-o[i],1) for i in (2,3,4)] for s in ser]
dj=json.load(open(R/'day.json')); out['snap']=dict(t=dj['metadata']['generated'],q=[[f['properties']['mag'],f['properties']['place'],f['properties']['time'],*f['geometry']['coordinates']] for f in dj['features']])
out['src']=[r for r in csv.reader(open(P/'data/sources.csv',encoding='utf-8-sig'))][1:]
json.dump(out,open(here/'data.json','w'),ensure_ascii=False,separators=(',',':'))
for k in('arc','kam'): print(k,out[k]['H'],len(out[k]['sta']),len(out[k]['eq']),out[k]['nf'],len(out[k]['land']),len(out[k]['faults']))
print('world',out['world']['H'],len(out['world']['land']),'pett',len(ser),'snap',len(out['snap']['q']))
