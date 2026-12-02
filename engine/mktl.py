import json,re
G=json.load(open('groups.json'))
gold=set('دو صفه… پشه چرا؟ ستاره. کارت مهر. پنجم جایزه: واکس هفته لرزید. شد ها! دومش خوابیده! رفقاش هدیه شلوغه. کدومشونی، اختصاصی خودت. میتیک منشن'.split())
caps=[];line=0
for text,a,b in G:
    phr=[p.strip() for p in re.findall(r'[^،.؟!:…»]+[،.؟!:…»]*',text) if p.strip()]
    # merge phrases that were split mid (keep phrase list); allocate time by chars
    words=[(w,li) for li,p in enumerate(phr) for w in p.split()]
    L=[len(w)+1 for w,_ in words]; T=sum(L); t=a+0.02; span=(b-a-0.02)
    for (w,li),l in zip(words,L):
        d=span*l/T; caps.append({'w':w,'t0':round(t,3),'t1':round(t+d,3),'gold':w in gold or (w=='دو' and 'هفته' in text) ,'line':line+li}); t+=d
    line+=len(phr)
TL=[('street',0,6.7),('why',6.7,7.8),('enter',7.8,11.5),('card',11.5,15.1),('free',15.1,20.7),('walk',20.7,24.55),('notif',24.55,30.35),('stamp2',30.35,32.9),('other',32.9,42.7),('friends',42.7,49.3),('crowd',49.3,52.8),('which',52.8,55.8),('end',55.8,65.5)]
open('timeline.js','w').write('window.TL='+json.dumps([{'id':i,'t0':a,'t1':b} for i,a,b in TL])+';window.CAP='+json.dumps(caps,ensure_ascii=False)+';')
print(len(caps), [c['w'] for c in caps if c['gold']])
