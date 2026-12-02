import json,re
R=1.08
gold=set('سارا چهار هشت نیومد. روبه‌رو توئه! هیچی. یادت پیام ریشه‌ته! کارت مهر: مهر. پنجم، ماسک هدیه. قهر صداش چند'.split())
caps=[];line=0
for l in open('words_raw.txt'):
    w,a,b=l.split(); a=float(a)/R; b=float(b)/R
    caps.append({'w':w.strip('«»'),'t0':round(a,3),'t1':round(b,3),'gold':w.strip('«»') in gold or w in gold,'line':line})
    if re.search(r'[.،؟!:…»]$',w): line+=1
# extend t1 to next word start for smooth captions
for i in range(len(caps)-1):
    caps[i]['t1']=max(caps[i]['t1'],min(caps[i+1]['t0'],caps[i]['t1']+.3))
TLr=[('color',0,2.52),('door',2.52,6.8),('weeks',6.8,11.6),('empty',11.6,13.65),('street',13.65,16.62),('inside',16.62,18.0),('why',18.0,20.12),('calendars',20.12,24.6),('notif',24.6,32.84),('card',32.84,36.4),('gift',36.4,39.28),('truth',39.28,43.24),('ask',43.24,45)]
TL=[{'id':i,'t0':round(a/R,3),'t1':round(b/R,3)} for i,a,b in TLr]
open('timeline.js','w').write('window.TL='+json.dumps(TL)+';window.CAP='+json.dumps(caps,ensure_ascii=False)+';')
print(TL[-1], [c['w'] for c in caps if c['gold']])
