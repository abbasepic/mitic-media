import numpy as np, wave, json, re
SR=44100; DUR=71.0
out=np.zeros(int(SR*DUR)); rng=np.random.default_rng(7)
def add(t,s,g=1.0):
    i=int(t*SR); s=s[:len(out)-i]; out[i:i+len(s)]+=s*g
def env(n,a=.005,r=None):
    t=np.arange(n)/SR; e=np.minimum(1,t/a); 
    return e*np.exp(-t/(r if r else n/SR/4))
def lp(x,k):  # simple one-pole
    y=np.zeros_like(x); a=k; acc=0
    for i in range(len(x)): acc+=a*(x[i]-acc); y[i]=acc
    return y
def whoosh(d=.32):
    n=int(d*SR); x=rng.standard_normal(n); t=np.arange(n)/SR
    f=np.linspace(.02,.35,n)  # rising brightness
    y=np.zeros(n); acc=0
    for i in range(n): acc+=f[i]*(x[i]-acc); y[i]=acc
    return y*np.sin(np.pi*t/d)**2*1.6
def thud():
    n=int(.25*SR); t=np.arange(n)/SR; f=110*np.exp(-t*18)+55
    s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*22)
    c=rng.standard_normal(n)*np.exp(-t*90)*.5
    return (s+c)*.9
def pop():
    n=int(.09*SR); t=np.arange(n)/SR; f=900*np.exp(-t*30)+300
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*45)*.6
def bell(fs,d=1.2,dec=3):
    n=int(d*SR); t=np.arange(n)/SR; s=sum(np.sin(2*np.pi*f*t)*(0.6**k) for k,f in enumerate(fs))
    return s*np.minimum(1,t/.003)*np.exp(-t*dec)*.35
def chime():
    s=np.zeros(int(1.6*SR))
    for k,f in enumerate([1046.5,1318.5,1568,2093]):
        b=bell([f,f*2.01],1.4,3.5); i=int(k*.07*SR); s[i:i+len(b)]+=b[:len(s)-i]
    return s
def beep(): 
    n=int(.12*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*1900*t)*np.minimum(1,t/.004)*np.exp(-t*20)*.35
def buzz(d=.7):
    n=int(d*SR); t=np.arange(n)/SR; s=np.sign(np.sin(2*np.pi*150*t))*.25*(0.5+0.5*np.sign(np.sin(2*np.pi*7*t)))
    return lp(s,.08)*np.minimum(1,t/.01)
def boing():
    n=int(.5*SR); t=np.arange(n)/SR; f=220+120*np.sin(2*np.pi*14*t)*np.exp(-t*5)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*6)*.5
def murmur(d):
    n=int(d*SR); x=lp(rng.standard_normal(n),.05); t=np.arange(n)/SR
    m=0.6+0.4*np.sin(2*np.pi*3.1*t)*np.sin(2*np.pi*1.7*t+1)
    return x*m*np.minimum(1,np.minimum(t,(d-t))/.4)*2.2
def shimmer():
    s=np.zeros(int(2*SR))
    for k in range(10):
        f=1500+rng.random()*2500; b=bell([f],1.0,5); i=int(k*.05*SR); s[i:i+len(b)]+=b[:len(s)-i]*.6

A=[(0,0),(3.77,3.9),(7.84,8.16),(13.16,13.48),(16.29,16.72),(21.5,22.24),(25.16,25.58),(27.74,27.5),(29.88,31.44),(33.08,34.34),(37.66,38.72),(42.25,42.28),(44.67,45.24),(48.3,49.68),(52.32,54.6),(55.15,57.14),(59.67,61.96),(64.27,67.4),(70.0,71.3)]
def T(s):
    for (t0,s0),(t1,s1) in zip(A,A[1:]):
        if s<s1: return t0+(s-s0)/(s1-s0)*(t1-t0)
    return A[-1][0]+(s-A[-1][1])
def tick():
    n=int(.03*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*3200*t)*np.exp(-t*220)*.5
def click():
    n=int(.025*SR); return rng.standard_normal(n)*np.exp(-np.arange(n)/SR*260)*.35
def scribble(d):
    n=int(d*SR); t=np.arange(n)/SR; x=rng.standard_normal(n)
    y=np.zeros(n); acc=0
    for i in range(n): acc+=.35*(x[i]-acc); y[i]=acc
    m=(0.5+0.5*np.abs(np.sin(2*np.pi*7*t)))*np.minimum(1,np.minimum(t,d-t)/.05)
    return (x-y)*m*.22
def notif():
    return bell([1318.5,2637],.7,6)+np.concatenate([np.zeros(int(.12*SR)),bell([1760,3520],.7,6)])[:int(.7*SR)]
def swish():
    n=int(.22*SR); t=np.arange(n)/SR; x=rng.standard_normal(n); return x*np.sin(np.pi*t/.22)**2*.35
W=whoosh()
for s in [0.0,3.4,7.5,12.9,16.4,21.7,27.7,30.5,38.3,44.7,49.1,54.5,61.6,66.9]: add(max(0,T(s)-0.12),W,.4)
P=lambda s,g=.7: add(T(s),pop(),g)
for s in [0.02,0.8,0.85,2.1,3.42,4.9,5.02,5.14,7.55,9.0,11.4,11.5,11.6,11.8,11.9,12.95,13.55,16.85,18.3,19.8,21.75,23.3,27.8,28.2,28.3,28.4,30.55,35.1,40.1,44.9,49.2,50.5,56.3,57.9,58.6,59.9,61.95,64.9,65.02,65.14,67.7,67.82,67.94,68.06,68.18,68.3,68.6,69.8,70.6]: P(s)
for i in range(12): add(T(8.2+i*0.085),pop(),.35)
for k in range(14): add(T(5.8+k*0.1),tick(),.6)
for k in range(8): add(T(9.2+k*0.09),tick(),.6)
for k in range(10): add(T(57.9+k*0.06),tick(),.5)
for k in range(16): add(T(62.9+k*0.11),tick(),.45)
for k in range(10): add(T(2.0+k*0.13),click(),.6)
add(T(13.75),scribble(T(16.0)-T(13.75)),1.0)
add(T(17.8),swish(),.7); add(T(18.05),swish(),.7)
for k in range(4): add(T(21.9+k*0.37),tick(),.7)
add(T(25.4),buzz(.25),.5); add(T(25.9),buzz(.25),.5)
add(T(29.9),chime(),.6); add(T(29.9),thud(),.6)
for s in [33.4,34.9,36.0,36.6,38.9]: add(T(s),bell([1046.5,1568],.25,18),.6)
for s in [35.3,36.6,37.0]: add(T(s)+0.05,tick(),.6)
for k in range(5): add(T(40.0)+k*0.12,click(),.4)
for k in range(14): add(T(41.6+k*0.1),beep(),.12)
for k in range(3): add(T(43.0)+k*0.1,bell([1568,2093],.4,8),.35)
add(T(47.0),click(),.9); add(T(47.6),chime(),.55)
add(T(50.4),bell([880,1320],.6,5),.5)
add(T(51.7)-0.1,W,.35); add(T(52.2),notif(),.6)
add(T(65.5),thud(),.9)
for k in range(4): add(T(69.3)+k*0.12,click(),.7)
add(T(69.85),swish(),.6); add(T(70.6),notif(),.6)
# quiet music bed: soft plucked arpeggio, 100 bpm
mus=np.zeros_like(out); beat=60/112
prog=[[220,277.2,329.6],[196,246.9,293.7],[174.6,220,261.6],[196,246.9,293.7]]
i=0;t=0.0
while t<DUR-1:
    ch=prog[(i//8)%4]; f=ch[i%3]*(2 if i%4==3 else 1)
    n=int(.6*SR); tt=np.arange(n)/SR; s=(np.sin(2*np.pi*f*tt)+.3*np.sin(4*np.pi*f*tt))*np.exp(-tt*6)*np.minimum(1,tt/.004)
    j=int(t*SR); mus[j:j+n]+=s[:len(mus)-j]
    if i%8==0:
        n2=int(beat*4*SR); t2=np.arange(n2)/SR; b=np.sin(2*np.pi*ch[0]/2*t2)*np.exp(-t2*1.2)
        mus[j:j+n2]+=b[:len(mus)-j]*.6
    i+=1; t+=beat/2
mus*=np.minimum(1,np.arange(len(mus))/SR/1.0)*np.minimum(1,(DUR-np.arange(len(mus))/SR)/1.5)
out=out/np.max(np.abs(out))*0.9; mus=mus/np.max(np.abs(mus))*0.9
for name,arr in [('sfx07.wav',out),('mus07.wav',mus)]:
    w=wave.open(name,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(arr,-1,1)*32767).astype(np.int16).tobytes()); w.close()
print('ok')
