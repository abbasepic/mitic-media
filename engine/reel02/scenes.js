// ---------- reel 02 helpers ----------
const ME=o=>person(Object.assign({shirt:C.ivory,pants:C.ink,skirt:C.ink,apron:true,scarf:C.deep,skin:C.skin1},o));
const SARA=o=>person(Object.assign({shirt:C.shirtR,pants:C.ink,skirt:'#3A2C20',scarf:C.shirtB,skin:C.skin2},o));
const OTHER=o=>person(Object.assign({shirt:C.shirtG,pants:C.ink,skirt:C.ink,apron:true,scarf:C.night,skin:C.skin3},o));
function salonIn(t,warm=1){return `<rect width="${W}" height="${H}" fill="${C.wall1}"/><rect x="0" y="0" width="${W}" height="1200" fill="url(#warm)" opacity="${.55*warm}"/>
   <rect x="300" y="240" width="480" height="560" rx="240" fill="${C.raised}" stroke="${C.gold}" stroke-width="8"/><rect x="330" y="270" width="420" height="500" rx="210" fill="#2B2418"/>
   ${[0,1,2,3,4,5].map(i=>`<circle cx="${300+i*96}" cy="${250+Math.abs(Math.sin(i))*0}" r="10" fill="${C.glow}" opacity="${.5+.5*Math.abs(Math.sin(t*3+i))}"/>`).join('')}
   <rect x="0" y="1240" width="${W}" height="${H-1240}" fill="#1A150F"/>${[...Array(9)].map((_,i)=>`<rect x="${i*130}" y="1240" width="65" height="680" fill="#211B14"/>`).join('')}`}
function bowl(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 -20 Q-70 50 0 50 Q70 50 70 -20Z" fill="${C.ink}" stroke="${C.gold}" stroke-width="5"/><ellipse cx="0" cy="-20" rx="70" ry="16" fill="#6B3A1E"/><g transform="rotate(-35)"><rect x="-8" y="-150" width="16" height="130" rx="6" fill="${C.ivory}"/><rect x="-14" y="-40" width="28" height="30" rx="4" fill="#6B3A1E"/></g></g>`}
function salonFront(x,y,w,name,lit,t,inside=''){const h=560;
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${lit?C.wall1:C.wall2}"/>
   <rect x="${x+20}" y="${y+30}" width="${w-40}" height="110" rx="10" fill="${lit?C.night:'#17130F'}" stroke="${lit?C.gold:'#4A3F33'}" stroke-width="5"/>
   <text x="${x+w/2}" y="${y+102}" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="50" fill="${lit?C.gold:'#6E6253'}" ${lit?'filter="url(#gl)"':''}>${name}</text>
   <rect x="${x+30}" y="${y+170}" width="${w-60}" height="${h-170}" fill="${lit?'url(#warm)':'#120F0B'}"/>
   ${inside}<rect x="${x+30}" y="${y+170}" width="${w-60}" height="${h-170}" fill="none" stroke="${lit?C.gold:'#3A3128'}" stroke-width="8"/>
   <path d="M${x+30+(w-60)/2} ${y+170} V${y+h}" stroke="${lit?C.gold:'#3A3128'}" stroke-width="5" opacity=".6"/></g>`}
function road(t){return `<rect width="${W}" height="${H}" fill="${C.night}"/>${stars(t)}<circle cx="860" cy="210" r="70" fill="${C.glow}" opacity=".9"/><circle cx="890" cy="195" r="62" fill="${C.night}"/>`}
function ground(){return `<rect x="-200" y="1200" width="1480" height="900" fill="${C.street}"/><path d="M-200 1200 H1280" stroke="#2A231A" stroke-width="6"/>${[...Array(8)].map((_,i)=>`<rect x="${i*150-20}" y="1520" width="90" height="10" rx="5" fill="#2A231A"/>`).join('')}`}
function calendar(x,y,s,week,mark,k=1){ // 4x2 week grid, week n highlighted
  let cells='';for(let i=0;i<8;i++){const r=Math.floor(i/4),c=i%4,cx=165-c*110,cy=-30+r*120,n=i+1,on=n<=week;
    cells+=`<rect x="${cx-48}" y="${cy-48}" width="96" height="96" rx="16" fill="${on?C.raised:'#141009'}" stroke="${on?C.soft:'#2A231A'}" stroke-width="3"/><text x="${cx}" y="${cy+18}" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="48" fill="${n===mark?C.gold:(on?C.ivory:'#4A3F33')}">${fa(n)}</text>`+
    (n===mark?`<circle cx="${cx}" cy="${cy}" r="${58*back(k)}" fill="none" stroke="${C.gold}" stroke-width="8"/>`:'');}
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-240" y="-170" width="480" height="340" rx="30" fill="${C.night}" stroke="${C.gold}" stroke-width="4"/><text x="0" y="-108" text-anchor="middle" font-family="Estedad" font-weight="800" font-size="34" fill="${C.soft}">هفته</text>${cells}</g>`}
function card2(stamps,newK=1){
  let dots='';
  for(let i=0;i<5;i++){const cx=120-i*60,filled=i<stamps,isNew=i===stamps-1,sc=isNew?back(newK):1;
    dots+=`<circle cx="${cx}" cy="40" r="24" fill="none" stroke="${C.soft}" stroke-width="3" opacity=".6"/>`+
      (filled?`<g transform="translate(${cx} 40) scale(${sc})"><circle r="24" fill="${C.gold}"/><path d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4Z" fill="${C.ink}"/></g>`:'');}
  return `<g><rect x="-150" y="-120" width="300" height="240" rx="22" fill="${C.night}" stroke="${C.gold}" stroke-width="3"/>
   <text x="125" y="-70" text-anchor="end" font-family="Estedad" font-weight="900" font-size="30" fill="${C.ivory}">آرایشگاه یاس</text>
   <text x="125" y="-34" text-anchor="end" font-family="Vazirmatn" font-weight="500" font-size="20" fill="${C.soft}">کارت مهر: ${fa(stamps)} از ${fa(5)}</text>
   ${dots}<text x="0" y="104" text-anchor="middle" font-family="Vazirmatn" font-weight="700" font-size="20" fill="${C.gold}">مهر پنجم = ماسک موی هدیه</text></g>`}
function mask(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="80" rx="130" ry="24" fill="#000" opacity=".35"/><rect x="-120" y="-30" width="240" height="110" rx="24" fill="${C.ivory}" stroke="${C.gold}" stroke-width="6"/><rect x="-128" y="-70" width="256" height="48" rx="18" fill="${C.gold}"/><text x="0" y="38" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="42" fill="${C.ink}">ماسک مو</text><path d="M60 -110 l8 18 18 8 -18 8 -8 18 -8 -18 -18 -8 18 -8Z" fill="${C.glow}"/></g>`}

// ---------- scenes ----------
const SC={};
SC.color=(lt,d,t)=>{ // painting roots: Sara in chair with cap, me with brush
  const z=lerp(1.12,1,ease(lt/.5)), br=Math.sin(t*10)*14;
  return `<g transform="translate(540 1300) scale(${z}) translate(-540 -1300)">${salonIn(t)}${chair(540,1300)}
   ${SARA({x:540,y:1290,s:1.25,cap:true,scarf:null,face:'smile'})}
   ${ME({x:250,y:1600,s:1.35,arm:'wave',t,face:'smile'})}
   ${bowl(850,1420+br*0,1.3)}<g transform="translate(${470+br} 900)"><rect x="-6" y="-60" width="12" height="90" rx="5" fill="${C.ivory}" transform="rotate(30)"/></g></g>
   <text x="540" y="420" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="${84*back(clamp((lt-.3)/.4))}" fill="${C.gold}" filter="url(#gl)">رنگ ریشه ✓</text>`;
};
SC.door=(lt,d,t)=>{ // Sara at the door waving, bubble
  const k=clamp((lt-.9)/.4);
  return `${salonIn(t)}<rect x="660" y="560" width="320" height="700" rx="14" fill="#120F0B" stroke="${C.gold}" stroke-width="8"/><circle cx="700" cy="920" r="10" fill="${C.gold}"/>
   ${SARA({x:820,y:1560,s:1.5,arm:'wave',t,face:'smile',flip:true})}
   ${ME({x:300,y:1580,s:1.4,arm:lt>1?'wave':'down',t:t+1,face:'smile'})}
   ${bubble(560,560,'۴ هفته دیگه!',k,70,true)}`;
};
SC.weeks=(lt,d,t)=>{ // calendar ticks 4 -> 5 -> 8, empty chair under
  const w=lt<1.9?4:lt<3.4?5:8, mk=lt<1.9?lt/.3:lt<3.4?(lt-1.9)/.3:(lt-3.4)/.3;
  const shake=lt>3.4&&lt<3.8?Math.sin(lt*80)*10:0;
  return `<rect width="${W}" height="${H}" fill="${C.night}"/><circle cx="540" cy="800" r="560" fill="url(#halo)"/>
   ${calendar(540+shake,760,1.7,w,w,clamp(mk))}
   <text x="540" y="1380" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="${120*back(clamp(mk))}" fill="${w===8?C.shirtR:C.gold}" filter="url(#gl)">${fa(w)} هفته</text>`;
};
SC.empty=(lt,d,t)=>{ // empty chair, me sad by phone
  const z=lerp(1,1.1,ease(lt/d));
  return `<g transform="translate(540 1300) scale(${z}) translate(-540 -1300)">${salonIn(t,.4)}${chair(540,1300)}
   <g transform="translate(540 240)"><circle r="70" fill="#E8DFCB" stroke="#4A3F33" stroke-width="8"/><path d="M0 0 V-46 M0 0 L${32*Math.cos(t*4)} ${32*Math.sin(t*4)}" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/></g>
   ${ME({x:840,y:1600,s:1.35,arm:'shrug',face:'sad',flip:true})}</g>
   <rect width="${W}" height="${H}" fill="${C.night}" opacity=".25"/>`;
};
SC.street=(lt,d,t)=>{ // walking past the Yas salon at night
  const x=lerp(1150,600,ease(clamp(lt/(d*.7))));
  const inside=`${chair(330,1300)}${SARA({x:330,y:1290,s:.9,cap:true,scarf:null,face:'smile'})}${OTHER({x:180,y:1330,s:.95,arm:'wave',t,flip:false})}`;
  return `${road(t)}${salonFront(40,640,620,'آرایشگاه یاس',true,t,inside)}${salonFront(700,640,360,'',false,t)}${ground()}
   ${ME({x,y:1560,s:1.3,walk:t*10,flip:true,face:'neutral',apron:false,shirt:C.grey})}`;
};
SC.inside=(lt,d,t)=>{ // zoom into window: Sara inside, me shocked
  const k=ease(lt/.25);
  const inside=`${chair(330,1300)}${SARA({x:330,y:1290,s:.9,cap:true,scarf:null,face:'smile'})}${OTHER({x:180,y:1330,s:.95,arm:'wave',t})}`;
  return `<g transform="translate(330 1100) scale(${lerp(1,2.1,k)}) translate(-330 -1100)">${road(t)}${salonFront(40,640,620,'آرایشگاه یاس',true,t,inside)}${ground()}</g>
   <g transform="translate(860 1830) scale(${1.7*back(clamp((lt-.15)/.3))})">${ME({x:0,y:0,s:1,face:'shout',arm:'up',apron:false,shirt:C.grey,flip:true})}</g>
   <text x="860" y="1180" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="${200*back(clamp((lt-.1)/.3))}" fill="${C.gold}" filter="url(#gl)">!</text>`;
};
SC.why=(lt,d,t)=>{
  const k=ease(lt/.3), nk=clamp((lt-1.1)/.3);
  return `<rect width="${W}" height="${H}" fill="${C.night}"/><circle cx="540" cy="900" r="520" fill="url(#halo)"/>
   <text x="540" y="900" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="${300*back(clamp(lt/.35))}" fill="${C.gold}" filter="url(#gl)" opacity="${1-nk}">؟</text>
   ${nk>0?`<text x="540" y="880" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="${170*back(nk)}" fill="${C.ivory}">هیچی.</text>`:''}`;
};
SC.calendars=(lt,d,t)=>{ // their calendar: week 4 circled; mine: nothing
  const k1=clamp((lt-.2)/.35), k2=clamp((lt-2.75)/.35);
  return `<rect width="${W}" height="${H}" fill="${C.night}"/>
   <g opacity="${lt<2.75?1:.45}">${calendar(540,600,1.35,4,4,k1)}<text x="540" y="320" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="58" fill="${C.gold}">آرایشگاه یاس</text></g>
   <g opacity="${k2}"><g transform="translate(${Math.sin(lt*30)*(lt<3.2?6:0)} 0)">${calendar(540,1260,1.35,4,0,0)}</g><text x="540" y="1600" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="58" fill="${C.soft}">تو</text>
   <text x="317" y="1265" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="${150*back(clamp((lt-3.0)/.3))}" fill="${C.shirtR}" opacity=".9">✕</text></g>`;
};
SC.notif=(lt,d,t)=>{ // lock screen message
  const k=ease(lt/.3), nk=back(clamp((lt-2.9)/.3)), shake=lt>2.9&&lt<3.6?Math.sin(lt*70)*8:0;
  const inner=`<rect x="-172" y="-360" width="344" height="720" fill="#1B2030"/><circle cx="-60" cy="200" r="220" fill="${C.deep}" opacity=".35"/>
   <text x="0" y="-210" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="104" fill="${C.ivory}">${fa('11:20')}</text>
   <text x="0" y="-160" text-anchor="middle" font-family="Vazirmatn" font-size="20" fill="${C.soft}">سه‌شنبه · هفته‌ی چهارم</text>
   <g transform="translate(0 -30) scale(${nk})"><rect x="-160" y="-60" width="320" height="150" rx="26" fill="${C.ivory}" opacity=".96"/>
    <rect x="96" y="-44" width="44" height="44" rx="10" fill="${C.night}"/><path d="M108 -10 Q118 -40 128 -10 M112 -22 H124" stroke="${C.gold}" stroke-width="4" fill="none"/>
    <text x="84" y="-14" text-anchor="end" font-family="Estedad" font-weight="900" font-size="24" fill="${C.ink}">آرایشگاه یاس</text>
    <text x="140" y="26" text-anchor="end" font-family="Vazirmatn" font-weight="700" font-size="21" fill="${C.ink}">سارا جان، وقت رنگ ریشه‌ته!</text>
    <text x="140" y="60" text-anchor="end" font-family="Vazirmatn" font-weight="500" font-size="19" fill="#4A4036">پنجشنبه ساعت ۵ خالیه 💇‍♀️</text></g>`;
  return `<rect width="${W}" height="${H}" fill="${C.night}"/><circle cx="540" cy="900" r="560" fill="url(#halo)"/>${phoneFrame(540+shake,lerp(1500,920,k),1.4,inner)}
   ${lt>5.6?SARA({x:540,y:1900,s:1.1*back(clamp((lt-5.6)/.3)),face:'smile',arm:'phone'}):''}`;
};
SC.card=(lt,d,t)=>{ // stamp card fills
  const n=Math.min(4,1+Math.floor(Math.max(0,lt-1.3)/.45)), nk=clamp(((lt-1.3)%.45)/.3);
  return `<rect width="${W}" height="${H}" fill="${C.night}"/><circle cx="540" cy="880" r="560" fill="url(#halo)"/>
   <g transform="translate(540 ${lerp(1300,860,ease(lt/.3))}) scale(2.6)">${card2(lt<1.3?1:n,lt<1.3?back(clamp(lt/.3)):nk)}</g>
   <text x="540" y="1450" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="72" fill="${C.gold}" opacity="${clamp((lt-1.4)/.3)}">هر بار رنگ = یه مهر</text>`;
};
SC.gift=(lt,d,t)=>{ // 5th stamp -> hair mask
  const sk=clamp(lt/.3), rev=clamp((lt-.9)/.35);
  return `<rect width="${W}" height="${H}" fill="${C.night}"/><circle cx="540" cy="880" r="${560+80*rev}" fill="url(#halo)"/>
   <g transform="translate(540 ${lerp(860,540,ease(rev))}) scale(${lerp(2.6,1.7,ease(rev))})">${card2(5,sk)}</g>
   ${rev>0?`<g transform="translate(540 1110) scale(${back(rev)})">${mask(0,0,1.6)}</g><text x="540" y="1460" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="80" fill="${C.gold}" filter="url(#gl)" opacity="${rev}">هدیه‌ی مهر پنجم</text>`:''}`;
};
SC.truth=(lt,d,t)=>{ // Sara not angry (heart); silent phone of mine
  const ph2=lt>d*.42;
  if(!ph2) return `${salonIn(t,.6)}${SARA({x:540,y:1600,s:1.6,face:'smile',arm:'wave',t})}${bubble(540,560,'قهر نبودم!',clamp((lt-.15)/.35),70,false)}`;
  const l=lt-d*.42;
  return `<rect width="${W}" height="${H}" fill="${C.night}"/>${phoneFrame(540,lerp(1500,900,ease(l/.3)),1.4,`<rect x="-172" y="-360" width="344" height="720" fill="#14161E"/><text x="0" y="-20" text-anchor="middle" font-family="Vazirmatn" font-weight="700" font-size="26" fill="${C.soft}">پیامی ارسال نشده</text><text x="0" y="40" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="60" fill="#4A3F33">۰</text>`)}`;
};
SC.ask=(lt,d,t)=>{ // me alone, many empty chairs, question
  return `${salonIn(t,.4)}${[180,540,900].map(x=>chair(x,1250)).join('')}<rect width="${W}" height="${H}" fill="${C.night}" opacity=".35"/>
   ${ME({x:540,y:1600,s:1.5,arm:'shrug',face:'sad'})}
   <text x="540" y="440" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="${104*back(clamp((lt-1.6)/.3))}" fill="${C.gold}" filter="url(#gl)">چند تا سارا؟</text>`;
};

