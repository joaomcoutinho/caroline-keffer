import re, html, sys, difflib, itertools, json
base=sys.argv[1]
pags=["madalena","cordeiro","zumbi","iputinga","jaqueira-e-parnamirim","gracas"]
def texto(rota):
    s=open(f"{base}/como-chegar/{rota}/index.html" if rota else f"{base}/como-chegar/index.html").read()
    m=re.search(r'<main.*?</main>',s,re.S).group(0)
    m=re.sub(r'<(script|style)\b.*?</\1>','',m,flags=re.S)
    t=html.unescape(re.sub(r'<[^>]+>',' ',m))
    t=re.sub(r'\s+',' ',t).strip()
    i=t.find("Continue por aqui")
    return t[:i] if i>0 else t
def palavras(t): return re.findall(r'\w+', t.lower())
def sh(t,n=5):
    w=palavras(t); return {tuple(w[i:i+n]) for i in range(len(w)-n+1)}
def jac(a,b):
    A,B=sh(a),sh(b); return len(A&B)/len(A|B) if A|B else 0
def dif(a,b): return difflib.SequenceMatcher(None,palavras(a),palavras(b),autojunk=False).ratio()
T={p:texto(p) for p in pags}; T["hub"]=texto("")
for p in pags+["hub"]: print(p, len(palavras(T[p])), "palavras")
print("\npar | Jaccard 5-gramas | difflib")
res=[]
for a,b in itertools.combinations(pags,2):
    j,d=jac(T[a],T[b]),dif(T[a],T[b]); res.append((a,b,j,d)); print(f"{a} x {b} | {j:.1%} | {d:.1%}")
print()
for a in pags:
    j,d=jac(T[a],T["hub"]),dif(T[a],T["hub"]); res.append((a,"hub",j,d)); print(f"{a} x /como-chegar/ | {j:.1%} | {d:.1%}")
json.dump(res,open(sys.argv[2] if len(sys.argv)>2 else "/dev/null","w"))
if "--texto" in sys.argv:
    for p in pags: print("\n==",p,"\n",T[p])
