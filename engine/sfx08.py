import numpy as np, wave, json, re
SR=44100; DUR=45.0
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

A=[[0, 0], [3.63, 3.58], [5.11, 4.9], [6.3, 6.34], [6.88, 6.92], [9.45, 7.45], [11.7, 8.7], [12.85, 9.0], [14.55, 10.2], [15.538, 10.92], [16.748, 11.96], [17.888, 13.06], [20.078, 15.3], [20.488, 16.02], [23.938, 18.92], [26.748, 21.58], [27.228, 22.3], [32.168, 26.78], [33.758, 28.02], [35.608, 29.74], [38.598, 32.36], [39.658, 33.42], [43.078, 35.82], [44.858, 37.6]]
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
for s in [0.7,1.8,4.9,6.3,11.0,15.3,17.1,18.9,21.6,25.7,28.0,29.7,32.3]: add(max(0,T(s)-0.12),W,.4)
for k in range(8): add(T(0.1+k*0.11),buzz(.08),.25)
for k in range(6): add(T(0.8+k*0.14),buzz(.08),.2)
for k in range(12): add(T(1.85+k*0.07),pop(),.25)
P(3.3,.9); add(T(3.8),swish(),.8)
P(4.95,.9);P(5.3,.9);P(5.6,.9); P(6.35)
P(7.0); 
for i in range(8): add(T(7.5+i*0.2),pop(),.35)
P(9.05,.5); P(10.25,.8)
add(T(12.0),notif(),.7); add(T(12.8),chime(),.5)
P(15.35); P(15.45); P(16.1); add(T(16.4),thud(),.6)
P(17.1);P(17.25); P(18.2,.9); add(T(18.5),bell([1046.5,1568],.3,12),.6)
for s in [18.9,19.2,19.25,19.6,19.68,19.76,19.84]: P(s,.5)
P(20.8,.8); add(T(21.0),swish(),.8)
P(21.65,.9); P(22.2,.5); P(22.3,.6); P(22.9,.6); P(23.9,.6); add(T(24.7),whoosh(.5),.5)
add(T(26.9),notif(),.7)
for k in range(5): add(T(28.2+k*0.3),click(),.8)
P(28.3,.8); add(T(31.0),thud(),.8); add(T(31.0),chime(),.5)
for i in range(7): add(T(30.5+i*0.06),pop(),.3)
P(32.3,.6); P(32.9,.6)
for k in range(5): add(T(33.45+k*0.11),click(),.5)
add(T(34.3),swish(),.6); add(T(34.6),notif(),.6)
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
for name,arr in [('sfx08.wav',out),('mus08.wav',mus)]:
    w=wave.open(name,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(arr,-1,1)*32767).astype(np.int16).tobytes()); w.close()
print('ok')
