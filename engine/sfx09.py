import numpy as np, wave, json, re
SR=44100; DUR=35.4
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

A=[[0, 0], [1.761, 1.74], [5.088, 4.66], [7.798, 7.82], [8.615, 8.92], [9.076, 9.52], [11.43, 11.54], [13.798, 13.74], [16.084, 16.04], [16.579, 16.7], [18.517, 17.68], [19.475, 19.14], [20.668, 20.46], [21.428, 21.44], [22.773, 22.38], [23.925, 23.88], [25.588, 26.14], [27.881, 28.16], [30.065, 31.12], [30.959, 32.24], [35.178, 35.1]]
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
# source-time events (torna.club DgEGU1jAteF shot list)
add(0.0,murmur(0.9),.15); add(T(0.45),shimmer() if False else chime(),.35)
add(max(0,T(0.9)-0.1),W,.45); add(T(0.95),murmur(4.6),.22)
P(2.0,.9); add(T(2.5),swish(),.7); P(3.0,.9); add(T(3.5),swish(),.7)
add(max(0,T(5.4)),W,.5)
P(7.95,.9); P(8.15,.9); P(8.35,.9)
add(max(0,T(9.0)-0.1),W,.45); P(9.05,.6); add(T(10.0),swish(),.6)
for k in range(3): add(T(12.4+k*0.08),click(),.6)
add(T(12.9),beep(),.6); P(13.9,.8); P(14.7,.8)
add(max(0,T(16.0)-0.1),W,.45); P(16.05,.6); add(T(16.9),bell([880,1760],.6,5),.4)
add(T(17.4),swish(),.6); add(T(18.1),notif(),.7)
add(max(0,T(20.4)-0.1),W,.45); P(20.5,.6); add(T(20.9),bell([1568,3136],.8,4),.3)
add(T(22.45),swish(),.6); add(T(23.5),notif(),.7)
for i in range(10): add(T(23.9+i*0.05),pop(),.3)
add(T(23.95),chime(),.5)
add(max(0,T(26.2)-0.1),W,.45); add(T(26.3),murmur(4.6),.2)
add(T(31.0),thud(),.6); P(31.2,.9)
for k in range(4): add(T(32.25+k*0.12),click(),.6)
add(T(33.4),notif(),.6)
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
for name,arr in [('sfx09.wav',out),('mus09.wav',mus)]:
    w=wave.open(name,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(arr,-1,1)*32767).astype(np.int16).tobytes()); w.close()
print('ok')
