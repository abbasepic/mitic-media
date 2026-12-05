import numpy as np, wave, json, re
SR=44100; DUR=115.0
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

import re
A=[(0,0),(4.58,3.6),(6.4,5.34),(8.9,6.4),(10.6,7.6),(12.02,8.96),(14.52,11.24),(16.7,12.68),(18.36,14.3),(20.6,16.52),(22.0,17.94),(23.26,19.02),(25.98,21.62),(29.22,24.18),(30.68,25.36),(34.12,28.22),(38.06,32.3),(39.5,34.3),(42.6,36.24),(44.87,38.56),(45.96,40.18),(48.14,42.8),(51.05,45.4),(54.08,48.96),(57.28,51.76),(60.2,54.1),(63.02,56.78),(65.52,58.82),(68.14,61.3),(71.06,64.02),(74.12,67.54),(76.74,70.16),(78.86,72.3),(81.98,74.88),(83.76,77.52),(85.92,79.68),(88.4,81.68),(90.16,83.36),(91.88,85.04),(94.2,88.42),(96.56,90.22),(98.24,91.82),(99.28,92.86),(101.32,95.54),(105.3,98.74),(108.34,101.3)]
def inv(s):
    for (t0,s0),(t1,s1) in zip(A,A[1:]):
        if s<s1: return t0+(s-s0)/(s1-s0)*(t1-t0)
    return A[-1][0]+(s-A[-1][1])
labels=[0.45,3.8,5.55,6.45,7.65,9.05,11.45,12.75,14.85,16.55,17.6,19.1,21.65,24.3,25.4,28.8,32.35,34.2,38.7,40.1,45.35,49.05,52.05,54.35,56.3,58.9,61.3,64.1,67.6,69.1,70.3,74.95,77.7,79.8,81.65,83.4,85.6,87.3,88.4,89.45,90.05,91.4,91.95,95.55,96.3,98.7]
W=whoosh()
for s in labels: add(max(0,inv(s)-0.1),W,.35); add(inv(s)+0.02,pop(),.45)
for s in [24.0,28.05,39.45,44.9,51.95,53.05,56.4,57.95,86.45]: add(inv(s),beep(),.5)
for s in [30.5,53.45,80.8,82.2,89.5]: add(inv(s),chime(),.45)
add(inv(18.2),shimmer() if False else bell([1568,2093],1.0,4),.5)
add(0.05,thud(),.6)
for k in range(10): add(inv(1.95)+k*0.1,beep(),.15)
add(108.9,thud(),.7); add(109.0,chime(),.6)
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
for name,arr in [('sfx06.wav',out),('mus06.wav',mus)]:
    w=wave.open(name,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(arr,-1,1)*32767).astype(np.int16).tobytes()); w.close()
print('ok')
