import re,json,sys
text=open('script2.txt').read().strip()
sil=eval('['+sys.argv[1]+']'); total=float(sys.argv[2])
# phrases split after punctuation
parts=re.findall(r'[^،.؟!:…»\n]+[،.؟!:…»]*\s*',text.replace('...','…'))
parts=[p.strip() for p in parts if p.strip()]
# merge stray closing marks
ph=[];
for p in parts:
    if ph and re.fullmatch(r'[»…]+',p): ph[-1]+=p
    else: ph.append(p)
L=[len(p.replace(' ',''))+1 for p in ph]; cum=[0]
for l in L: cum.append(cum[-1]+l)
# speech time excluding silences
speech=[];prev=0
for a,b in sil: speech.append((prev,a)); prev=b
if prev<total-0.05: speech.append((prev,total))
spT=sum(b-a for a,b in speech)
# speech-time position of each silence (cumulative speech before it)
pos=[];acc=0
for (a,b) in speech[:len(sil)]: acc+=b-a; pos.append(acc/spT)
nb=len(ph)-1  # internal boundaries 1..nb
fr=[cum[i]/cum[-1] for i in range(len(ph)+1)]
ns=len(pos)
INF=1e9; import functools
# dp over silences assign boundary index strictly increasing in 1..len(ph)
dp=[[INF]*(len(ph)+1) for _ in range(ns+1)]; bk=[[0]*(len(ph)+1) for _ in range(ns+1)]
for j in range(len(ph)+1): dp[0][j]=0
for i in range(1,ns+1):
    best=INF;bj=0
    for j in range(1,len(ph)+1):
        if dp[i-1][j-1]<best: best=dp[i-1][j-1];bj=j-1
        dp[i][j]=best+abs(fr[j]-pos[i-1]); bk[i][j]=bj
j=min(range(len(ph)+1),key=lambda j:dp[ns][j]); assign=[]
for i in range(ns,0,-1): assign.append(j); j=bk[i][j]
assign=assign[::-1]
# build groups
groups=[];start=0
for k,bidx in enumerate(assign):
    groups.append((' '.join(ph[start:bidx]),speech[k])); start=bidx
if start<len(ph): groups.append((' '.join(ph[start:]),speech[len(assign)] if len(speech)>len(assign) else (sil[-1][1],total)))
for g,(a,b) in groups: print(f'{a:6.2f}-{b:6.2f} {g}')
json.dump([[g,a,b] for g,(a,b) in groups],open('groups.json','w'),ensure_ascii=False)
