import numpy as np, wave, json, re
SR=44100; DUR=79.87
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

A=[[0.0, 0], [5.04, 4.0], [7.78, 6.6], [12.48, 11.0], [20.92, 18.4], [24.08, 21.0], [26.78, 24.0], [30.3, 27.0], [34.44, 31.0], [37.48, 34.0], [41.44, 37.0], [43.43, 39.0], [43.44, 42.0], [48.175, 46.0], [53.875, 52.0], [60.355, 59.0], [64.434, 63.0], [70.154, 72.0], [76.174, 79.0], [79.874, 82.4]]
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
P=lambda s,g=.7: add(T(s),pop(),g)
# source-time events (deeppilot.ia DgQ7WIkvgyz shot list)
add(T(0.2),chime(),.3)
P(3.1,.8); P(5.0,.9)
for c in [8.65,9.17,18.37,24.02,24.9,26.75,34.0,37.0,42.0,46.02,52.0,62.22,63.02,72.5]: add(max(0,T(c)-0.12),W,.4)
P(9.3,.7); P(9.9,.7); add(T(9.8),buzz(.25),.35); add(T(10.0),buzz(.25),.35)
for k in range(40): add(T(13.0+k*0.13),tick(),.22)
P(15.0,.8); add(T(16.5),scribble(.7),.5); P(16.5,.6); add(T(17.9),buzz(.4),.45); P(17.9,.6)
add(T(18.9),shimmer() if False else chime(),.3)
for k in range(15): add(T(21.75+k*0.11),pop(),.35)
P(23.0,.8)
add(T(25.9),beep(),.6)
for k in range(4): P(27.4+k*0.12,.4)
for x in [31.6,32.0,32.4]: add(T(x),click(),.7); P(x,.5)
add(T(33.4),notif(),.6)
P(37.9,.8); add(T(38.0),bell([1568,2093],.8,4),.4)
add(T(41.8),swish(),.6); add(T(43.0),swish(),.6); add(T(43.6),notif(),.5)
for x in [48.6,49.9]: add(T(x),click(),.7)
add(T(50.0),chime(),.35)
add(T(56.0),swish(),.5)
for k in range(8): add(T(56.3+k*0.08),tick(),.3)
add(T(57.0),click(),.6)
add(T(60.4),notif(),.7); add(T(61.2),notif(),.6)
for k in range(5): P(64.8+(0 if k==0 else 0.6+k*0.12),.6)
add(T(67.0),chime(),.4)
for k in range(4): add(T(68.0+k*0.15),click(),.5)
P(71.0,.7)
add(T(72.6),thud(),.6); add(T(72.7),chime(),.35)
for k in range(4): P(75.2+k*0.45,.6)
for k in range(8): add(T(80.6+k*0.08),click(),.45)
add(T(81.4),notif(),.6)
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
for name,arr in [('sfx10.wav',out),('mus10.wav',mus)]:
    w=wave.open(name,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(arr,-1,1)*32767).astype(np.int16).tobytes()); w.close()
print('ok')
