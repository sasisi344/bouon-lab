import sys,csv,json,re,io,pathlib,collections
S=sys.argv[1]; sys.path.insert(0,S+'/kw'); from groups import G
A='C:/Users/sasis/344blog/bouon-lab/.workspace/access-data/api/'
pq=list(csv.DictReader(open(A+'2026-11-24-h51-gsc-pq-3m/gsc.csv',encoding='utf-8-sig')))
gq=list(csv.DictReader(open(A+'2026-11-24-h51-gsc-query-3m/gsc.csv',encoding='utf-8-sig')))
bq=list(csv.DictReader(open(A+'2026-11-24-h51-bing-3m/bing-query.csv',encoding='utf-8-sig')))
arts=json.load(open(S+'/articles.json',encoding='utf-8'))
uni=[]
for f in pathlib.Path('.workspace').rglob('rakkokeyword_suggestKeywords_*.csv'):
    for r in list(csv.reader(io.StringIO(f.read_bytes().decode('utf-16')),delimiter='\t'))[1:]:
        if len(r)>3: uni.append(r[3])
for f in pathlib.Path('.workspace/projects/query-check').glob('classified_*.csv'):
    for r in csv.DictReader(open(f,encoding='utf-8-sig')): uni.append(r.get('query') or list(r.values())[0])
for r in csv.DictReader(open(S+'/sg/google-suggest-2026-11-30.csv',encoding='utf-8')): uni.append(r['suggest'])
uni=set(uni)
out=[]
for i,(pil,main,sub,qre,ure,src) in enumerate(G,1):
    rx=re.compile(qre,re.I)
    n=sum(1 for q in uni if rx.search(q))
    gi=sum(int(r['impressions']) for r in gq if rx.search(r['query'])); gc=sum(int(r['clicks']) for r in gq if rx.search(r['query']))
    bi=sum(int(r['impressions']) for r in bq if rx.search(r['query'])); bc=sum(int(r['clicks']) for r in bq if rx.search(r['query']))
    pages=collections.Counter(); best={}
    for r in pq:
        if rx.search(r['query']):
            u=r['page'].replace('https://bouon-lab.com/ja/','').strip('/'); pages[u]+=int(r['impressions'])
            best[u]=min(best.get(u,999),float(r['position']))
    top=pages.most_common(1)
    cand=[a[0] for a in arts if re.search(ure,a[0],re.I) and not a[2]][:4]
    out.append(dict(id=f'K-{i:02d}',pil=pil,main=main,sub=sub,n=n,gi=gi,gc=gc,bi=bi,bc=bc,page=top[0][0] if top else '',pos=round(best[top[0][0]],1) if top else '',cand=cand,src=src))
json.dump(out,open(S+'/kw/ledger.json','w',encoding='utf-8'),ensure_ascii=False)
for o in out: print(o['id'],o['pil'],o['main'],'語',o['n'],'G',o['gi'],o['gc'],'B',o['bi'],o['bc'],'|',o['page'],o['pos'],'|',' '.join(o['cand']))
