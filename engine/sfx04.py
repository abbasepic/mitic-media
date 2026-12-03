import numpy as np, wave, json, re
SR=44100; DUR=33.2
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
W=whoosh()
for c in [4.5,8.2,14.05,20.85,26.4,30.4]: add(c-.12,W,.55)
add(0.02,thud(),.8); add(3.1,pop(),.9); add(3.65,pop(),.7)          # hook tags
add(4.65,pop(),.6); add(6.4,bell([1318,1760],.8,5),.7)              # eye / ring
add(8.4,thud(),.8); add(9.8,pop(),.8)                               # trick 2, menu
for k in range(3): add(10.8+k*.12,pop(),.5)                         # zeros vanish
for k in range(9): add(11.65+k*.11,beep(),.35)                      # coins stacking
add(14.3,thud(),.8); add(16.15,pop(),.8); add(17.3,pop(),.9); add(18.62,pop(),.8)
add(21.3,buzz(.4),.6); add(23.65,chime(),.7)                        # X, spotlight
add(26.5,pop(),.8); add(29.4,pop(),1); add(29.45,bell([1568,2093],.8,6),.6)
add(30.45,chime(),.5)
# quiet music bed: soft plucked arpeggio, 100 bpm
mus=np.zeros_like(out); beat=60/100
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
for name,arr in [('sfx04.wav',out),('mus04.wav',mus)]:
    w=wave.open(name,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(arr,-1,1)*32767).astype(np.int16).tobytes()); w.close()
print('ok')
