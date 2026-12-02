import numpy as np, wave, json, re
SR=44100; DUR=44.6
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
    return s
def sting():
    return bell([392,466,587],1.0,4)*1.2

TL=json.loads(re.search(r'window.TL=(\[.*?\]);',open('timeline.js').read()).group(1))
W=whoosh()
for s in TL[1:]: add(s['t0']-.12,W,.55)
add(0.4,shimmer(),.5)                                    # color done
add(2.45,bell([1318,1760],1.0,4),.8); add(2.6,bell([1046,1396],1.0,4),.8)   # door bell
add(3.2,pop(),.9)                                        # bubble
add(6.35,thud(),1); add(8.15,thud(),1); add(9.7,thud(),1.1); add(9.72,boing(),.7)  # weeks
add(10.8,buzz(.5),.4)                                    # clock tick-ish
add(15.4,pop(),.9); add(15.5,sting(),.9)                 # shock
add(16.7,boing(),.9); add(17.8,thud(),1)                 # why / hichi
add(18.85,pop(),.8); add(21.6,buzz(.5),.6)               # calendars, X
add(25.6,buzz(.65),.8); add(25.65,bell([1568,2093],.8,6),.9)   # notif
add(28.4,pop(),.8)
add(30.6,pop(),.8); [add(31.8+k*.45,thud(),.9) for k in range(3)]   # stamps
add(33.75,thud(),1.1); add(34.6,chime(),1)               # gift
add(36.5,pop(),.8); add(37.95,thud(),.7)                 # truth
add(41.6,sting(),.8)                                     # ask
out=out/np.max(np.abs(out))*0.9
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
print('ok')
