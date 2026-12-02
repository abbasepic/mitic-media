// Mitic reel #1 — "دو آرایشگاه" — deterministic 2D scene renderer. render(t) draws frame at time t (s).
const W=1080,H=1920;
const C={night:'#0D0B08',raised:'#1C1811',ivory:'#F5EFE2',soft:'#ADA390',gold:'#F2B33D',glow:'#FFE1A0',deep:'#7F520C',ink:'#1A1205',
  wall1:'#2A2219',wall2:'#221C15',street:'#16120D',skin1:'#E0A878',skin2:'#C98B5E',skin3:'#B57A4E',
  shirtG:'#5C6B3A',shirtB:'#3B4A63',shirtR:'#8A3B2C',grey:'#7C7A75',denim:'#2E3A52',hair:'#2A1E14'};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const back=x=>{x=clamp(x);const c=1.6;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const lerp=(a,b,k)=>a+(b-a)*k;
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);

// ---------- characters ----------
function person(o){
  const s=o.s||1,f=o.flip?-1:1,skin=o.skin||C.skin1,ph=o.walk||0;
  const legA=Math.sin(ph)*14,legB=-legA,bob=o.walk!==undefined?Math.abs(Math.sin(ph))*-5:0;
  const arm=(side,rot,len=96)=>`<g transform="translate(${side*46} -200) rotate(${rot})"><rect x="-13" y="-6" width="26" height="${len}" rx="13" fill="${o.shirt||C.shirtG}"/><circle cx="0" cy="${len-2}" r="14" fill="${skin}"/></g>`;
  const pose=o.arm||'down';
  let la=8,ra=-8;
  if(pose==='wave'){ra=-150+Math.sin((o.t||0)*9)*12}
  if(pose==='up'){la=160;ra=-160}
  if(pose==='shrug'){la=55;ra=-55}
  if(pose==='phone'||pose==='cup'){ra=-120}
  if(pose==='shake'){ra=-75+Math.sin((o.t||0)*14)*6}
  if(pose==='cross'){la=-40;ra=40}
  const face=o.face||'smile';
  const mouth={smile:'M-14 -246 Q0 -232 14 -246',sad:'M-13 -238 Q0 -250 13 -238',neutral:'M-11 -242 L11 -242',shout:'',open:''}[face];
  const eyes=face==='shout'?`<path d="M-22 -272 L-10 -266 M22 -272 L10 -266" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`:
    `<ellipse cx="-15" cy="-268" rx="5.5" ry="${face==='sad'?5:7}" fill="${C.ink}"/><ellipse cx="15" cy="-268" rx="5.5" ry="${face==='sad'?5:7}" fill="${C.ink}"/>`+(face==='sad'?`<path d="M-24 -282 L-8 -278 M24 -282 L8 -278" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`:'');
  const mouthEl=face==='shout'||face==='open'?`<ellipse cx="0" cy="-242" rx="${face==='shout'?13:9}" ry="${face==='shout'?15:9}" fill="${C.ink}"/>`:`<path d="${mouth}" stroke="${C.ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const hair=o.bald?`<path d="M-44 -262 Q-46 -290 -36 -292 L-36 -262Z M44 -262 Q46 -290 36 -292 L36 -262Z" fill="${o.hairC||'#9A958C'}"/>`:
    `<path d="M-44 -262 Q-48 -312 0 -314 Q48 -312 44 -262 Q40 -290 0 -292 Q-40 -290 -44 -262Z" fill="${o.hairC||C.hair}"/>`;
  const beard=o.beard?`<path d="M-42 -258 Q-40 -214 0 -208 Q40 -214 42 -258 Q30 -232 0 -230 Q-30 -232 -42 -258Z" fill="${o.hairC||C.hair}"/>`:'';
  const must=o.mustache?`<path d="M-24 -250 Q-12 -262 0 -254 Q12 -262 24 -250 Q12 -244 0 -248 Q-12 -244 -24 -250Z" fill="${o.mC||'#3A2C20'}"/>`:'';
  const glasses=o.glasses?`<g fill="none" stroke="${C.ink}" stroke-width="4"><circle cx="-15" cy="-268" r="12"/><circle cx="15" cy="-268" r="12"/><path d="M-3 -268 L3 -268"/></g>`:'';
  const apron=o.apron?`<path d="M-40 -190 H40 V-96 Q0 -86 -40 -96Z" fill="${C.ink}"/><path d="M-12 -170 l24 24 M12 -170 l-24 24" stroke="${C.gold}" stroke-width="5"/>`:'';
  const cup=pose==='cup'?`<g transform="translate(${46+ -0} -200) rotate(-120) translate(0 96) rotate(120)"><path d="M-12 -30 L12 -30 L9 4 L-9 4Z" fill="${C.ivory}" opacity=".9"/><rect x="-12" y="-14" width="24" height="12" fill="${C.shirtR}"/></g>`:'';
  const phone=pose==='phone'?`<g transform="translate(46 -200) rotate(-120) translate(0 96) rotate(120)"><rect x="-16" y="-34" width="32" height="56" rx="6" fill="${C.ink}" stroke="${C.gold}" stroke-width="3"/><rect x="-11" y="-28" width="22" height="40" rx="3" fill="${C.gold}" opacity=".85"/></g>`:'';
  return `<g transform="translate(${o.x} ${o.y+bob}) scale(${s*f} ${s})">
   <ellipse cx="0" cy="4" rx="58" ry="10" fill="#000" opacity=".35"/>
   <g transform="rotate(${legA} -14 -110)"><rect x="-27" y="-112" width="26" height="110" rx="11" fill="${o.pants||C.denim}"/><ellipse cx="-10" cy="-2" rx="20" ry="9" fill="${C.ink}"/></g>
   <g transform="rotate(${legB} 14 -110)"><rect x="1" y="-112" width="26" height="110" rx="11" fill="${o.pants||C.denim}"/><ellipse cx="18" cy="-2" rx="20" ry="9" fill="${C.ink}"/></g>
   ${arm(-1,la)}
   <rect x="-50" y="-218" width="100" height="124" rx="34" fill="${o.shirt||C.shirtG}"/>
   ${apron}
   ${arm(1,ra)}${cup}${phone}
   <rect x="-12" y="-232" width="24" height="20" fill="${skin}"/>
   <circle cx="0" cy="-262" r="44" fill="${skin}"/>
   <circle cx="-44" cy="-262" r="9" fill="${skin}"/><circle cx="44" cy="-262" r="9" fill="${skin}"/>
   ${hair}${beard}${eyes}${glasses}${must}${mouthEl}
  </g>`;
}

// ---------- scenery ----------
function stars(t){let s='';for(let i=0;i<40;i++){const x=(i*277)%1080,y=(i*131)%560,o=.25+.35*Math.abs(Math.sin(t*1.3+i));s+=`<circle cx="${x}" cy="${y}" r="${1+(i%3)}" fill="${C.ivory}" opacity="${o.toFixed(2)}"/>`}return s}
function pole(x,y,t){const off=(t*60)%40;return `<g transform="translate(${x} ${y})"><rect x="-14" y="0" width="28" height="150" rx="14" fill="${C.ivory}"/><clipPath id="pc${x}"><rect x="-14" y="0" width="28" height="150" rx="14"/></clipPath><g clip-path="url(#pc${x})">${[...Array(9)].map((_,i)=>`<path d="M-20 ${i*40-off} L20 ${i*40-20-off} L20 ${i*40-6-off} L-20 ${i*40+14-off}Z" fill="${C.shirtR}"/>`).join('')}</g><circle cx="0" cy="-6" r="12" fill="${C.gold}"/></g>`}
function shop(x,y,w,name,lit,t){
  const h=520;
  const glow=lit?`<rect x="${x+30}" y="${y+170}" width="${w-60}" height="${h-170}" fill="url(#warm)"/>`:`<rect x="${x+30}" y="${y+170}" width="${w-60}" height="${h-170}" fill="#120F0B"/>`;
  return `<g>
   <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${lit?C.wall1:C.wall2}"/>
   <rect x="${x+20}" y="${y+30}" width="${w-40}" height="110" rx="10" fill="${lit?C.night:'#17130F'}" stroke="${lit?C.gold:'#4A3F33'}" stroke-width="5"/>
   <text x="${x+w/2}" y="${y+102}" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="50" fill="${lit?C.gold:'#6E6253'}" ${lit?'filter="url(#gl)"':''}>${name}</text>
   ${glow}
   <path d="M${x+30} ${y+170} H${x+w-30}" stroke="${lit?C.gold:'#3A3128'}" stroke-width="8"/>
   ${lit?`<rect x="${x+60}" y="${y+230}" width="70" height="110" rx="8" fill="${C.raised}" opacity=".7"/><circle cx="${x+w-110}" cy="${y+250}" r="34" fill="${C.glow}" opacity=".25"/>`:`<rect x="${x+60}" y="${y+260}" width="80" height="100" rx="8" fill="#1E1913"/>`}
  </g>`;
}
function street(t,camX=0,setLit=1){
  return `<rect width="${W}" height="${H}" fill="${C.night}"/><g transform="translate(540 1150) scale(1.04) translate(-540 -1150)"><rect width="${W}" height="${H}" fill="${C.night}"/>${stars(t)}
  <circle cx="860" cy="210" r="70" fill="${C.glow}" opacity=".9"/><circle cx="890" cy="195" r="62" fill="${C.night}"/>
  <g transform="translate(${-camX} 0)">
   ${shop(20,640,520,'آرایشگاه ستاره',true,t)}
   ${shop(560,640,500,'آرایشگاه اسطوره',false,t)}
   ${pole(510,840,t)}${pole(1048,840,0)}
  </g>
  <rect x="-200" y="1160" width="1480" height="900" fill="${C.street}"/>
  <path d="M-200 1160 H1280" stroke="#2A231A" stroke-width="6"/>
  ${[...Array(8)].map((_,i)=>`<rect x="${i*150-20}" y="1500" width="90" height="10" rx="5" fill="#2A231A"/>`).join('')}</g>`;
}
function phoneFrame(x,y,s,inner){return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-190" y="-380" width="380" height="760" rx="56" fill="#050403" stroke="#3A3128" stroke-width="10"/><rect x="-172" y="-360" width="344" height="720" rx="42" fill="${C.raised}"/><rect x="-50" y="-352" width="100" height="22" rx="11" fill="#050403"/><clipPath id="scr"><rect x="-172" y="-360" width="344" height="720" rx="42"/></clipPath><g clip-path="url(#scr)">${inner}</g></g>`}
function card(stamps,newK=1,label='آرایشگاه ستاره'){
  let dots='';
  for(let i=0;i<5;i++){const cx=120-i*60,filled=i<stamps,isNew=i===stamps-1,sc=isNew?back(newK):1;
    dots+=`<circle cx="${cx}" cy="40" r="24" fill="none" stroke="${C.soft}" stroke-width="3" opacity=".6"/>`+
      (filled?`<g transform="translate(${cx} 40) scale(${sc})"><circle r="24" fill="${C.gold}"/><path d="M-12 8 V-4 L-6 3 L0 -10 L6 3 L12 -4 V8Z" fill="${C.ink}"/></g>`:'');}
  return `<g><rect x="-150" y="-120" width="300" height="240" rx="22" fill="${C.night}" stroke="${C.gold}" stroke-width="3"/>
   <text x="125" y="-70" text-anchor="end" font-family="Estedad" font-weight="900" font-size="30" fill="${C.ivory}">${label}</text>
   <text x="125" y="-34" text-anchor="end" font-family="Vazirmatn" font-weight="500" font-size="20" fill="${C.soft}">کارت وفاداری · ${fa(stamps)} از ${fa(5)}</text>
   ${dots}
   <text x="0" y="104" text-anchor="middle" font-family="Vazirmatn" font-weight="700" font-size="20" fill="${C.gold}">مهر پنجم = واکس موی هدیه</text></g>`;
}
function qr(x,y,s){let r='';const seed=[1,0,1,1,0,1,0,0,1,1,1,0,1,0,1,1,0,1,0,0,1,1,0,1,1,0,0,1,0,1,1,0,1,0,1,1];for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(seed[i*6+j])r+=`<rect x="${j*14}" y="${i*14}" width="13" height="13" fill="${C.ink}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-12" y="-12" width="108" height="108" rx="8" fill="${C.ivory}"/>${r}<rect x="0" y="0" width="30" height="30" fill="none" stroke="${C.ink}" stroke-width="6"/><rect x="54" y="0" width="30" height="30" fill="none" stroke="${C.ink}" stroke-width="6"/><rect x="0" y="54" width="30" height="30" fill="none" stroke="${C.ink}" stroke-width="6"/></g>`}
function bubble(x,y,text,k,size=46,dark){const sc=back(k);if(k<=0)return'';const w=text.length*size*.52+70;
  return `<g transform="translate(${x} ${y}) scale(${sc})"><rect x="${-w/2}" y="-60" width="${w}" height="100" rx="30" fill="${dark?C.night:C.ivory}" stroke="${C.gold}" stroke-width="${dark?4:0}"/><path d="M-20 38 L0 70 L20 38Z" fill="${dark?C.night:C.ivory}"/><text x="0" y="8" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="${size}" fill="${dark?C.gold:C.ink}">${text}</text></g>`}
function chair(x,y){return `<g transform="translate(${x} ${y})"><rect x="-60" y="-170" width="120" height="110" rx="20" fill="#3A332B"/><rect x="-70" y="-70" width="140" height="40" rx="12" fill="#3A332B"/><rect x="-8" y="-30" width="16" height="30" fill="#55504A"/><ellipse cx="0" cy="2" rx="60" ry="10" fill="#55504A"/></g>`}

function jar(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="70" rx="120" ry="26" fill="#000" opacity=".35"/><rect x="-110" y="-40" width="220" height="110" rx="20" fill="${C.ink}" stroke="${C.gold}" stroke-width="6"/><rect x="-120" y="-78" width="240" height="50" rx="16" fill="${C.gold}"/><text x="0" y="28" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="44" fill="${C.gold}">واکس مو</text></g>`}
// ---------- scenes ----------
// each scene: (lt, d, t) lt=local time, d=duration
const SC={};
SC.street=(lt,d,t)=>{ // two shops, queue at Setareh, empty Ostoureh
  const z=lerp(1,1.08,ease(lt/d));
  const q=[...Array(6)].map((_,i)=>person({x:430-i*78,y:1330+(i%2)*16,s:.95,shirt:[C.shirtB,C.shirtR,C.shirtG,C.grey,C.shirtB,C.shirtR][i],skin:[C.skin1,C.skin2,C.skin3][i%3],beard:i%2==0,walk:t*5+i,face:'neutral'})).join('');
  const owner=person({x:820,y:1340,s:1,shirt:C.grey,pants:'#4A4540',bald:true,mustache:true,arm:lt>d*.55?'shrug':'down',face:'sad',skin:C.skin2});
  return `<g transform="translate(540 1200) scale(${z}) translate(-540 -1200)">${street(t)}${q}${owner}</g>`;
};
SC.why=(lt,d,t)=>{
  const k=ease(lt/.3);
  return `${street(t,0)}<rect width="${W}" height="${H}" fill="${C.night}" opacity=".55"/>
  <g transform="translate(540 1500) scale(${lerp(.85,1.9,k)}) translate(-540 -1500)">${person({x:540,y:1500,s:.9,shirt:C.grey,pants:'#4A4540',bald:true,mustache:true,arm:'shrug',face:'sad',skin:C.skin2})}</g>
  <text x="540" y="560" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="${260*back(clamp((lt-.2)/.5))}" fill="${C.gold}" filter="url(#gl)">؟</text>`;
};
SC.enter=(lt,d,t)=>{ // Ali enters Setareh, handshake with barber
  const walkIn=clamp(lt/(d*.32));
  const ax=lerp(-120,420,ease(walkIn));
  return `<rect width="${W}" height="${H}" fill="${C.wall1}"/><rect x="0" y="0" width="${W}" height="1200" fill="url(#warm)" opacity=".55"/>
   <rect x="80" y="260" width="380" height="460" rx="20" fill="${C.raised}" stroke="${C.gold}" stroke-width="6"/><rect x="620" y="260" width="380" height="460" rx="20" fill="${C.raised}" stroke="${C.gold}" stroke-width="6"/>
   <circle cx="270" cy="200" r="24" fill="${C.glow}"/><circle cx="810" cy="200" r="24" fill="${C.glow}"/>
   ${chair(270,1240)}${chair(810,1240)}
   <rect x="0" y="1240" width="${W}" height="${H-1240}" fill="#1A150F"/>${[...Array(9)].map((_,i)=>`<rect x="${i*130}" y="1240" width="65" height="680" fill="#211B14"/>`).join('')}
   ${person({x:720,y:1560,s:1.5,shirt:C.ivory,pants:C.ink,apron:true,beard:true,glasses:true,skin:C.skin2,arm:walkIn>=1?'shake':'wave',face:'smile',t,flip:true})}
   ${person({x:ax,y:1580,s:1.45,shirt:C.shirtG,beard:true,skin:C.skin1,walk:walkIn<1?t*10:undefined,arm:walkIn>=1?'shake':'down',face:'smile',t})}`;
};
SC.card=(lt,d,t)=>{ // phone with QR -> card stamp 1
  const k=ease(lt/.35), showCard=lt>d*.3, ck=clamp((lt-d*.3)/.3), st=lt>d*.5?1:0, sk=clamp((lt-d*.5)/.25);
  const inner=showCard?`<g transform="translate(0 -40) scale(1)">${card(st||0,sk)}</g><text x="0" y="200" text-anchor="middle" font-family="Vazirmatn" font-weight="700" font-size="26" fill="${C.ivory}">به گوشی اضافه شد ✓</text>`:
    `${qr(-42*2.2/2- -0,-60,2.2)}<text x="0" y="230" text-anchor="middle" font-family="Vazirmatn" font-weight="700" font-size="26" fill="${C.soft}">اسکن کن</text><rect x="-130" y="${-80+((lt*260)%300)}" width="260" height="6" fill="${C.gold}" opacity=".85"/>`;
  return `<rect width="${W}" height="${H}" fill="${C.night}"/><circle cx="540" cy="900" r="520" fill="url(#halo)"/>
   ${phoneFrame(540,lerp(1400,960,k),1.35,`<rect x="-172" y="-360" width="344" height="720" fill="${C.raised}"/>${inner}`)}
   ${lt>d*.5?`<text x="540" y="1640" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="70" fill="${C.gold}" opacity="${sk}">هر اصلاح = یه مهر</text>`:''}`;
};
SC.free=(lt,d,t)=>{ // card fills 1->5 quickly, then gift (wax) reveal
  const step=.22,n=1+Math.min(4,Math.floor(lt/step)),nk=clamp((lt%step)/step*1.6), rev=clamp((lt-1.05)/.35);
  return `<rect width="${W}" height="${H}" fill="${C.night}"/><circle cx="540" cy="880" r="${560+80*rev}" fill="url(#halo)"/>
   <g transform="translate(540 ${lerp(880,560,ease(rev))}) scale(${lerp(2.4,1.7,ease(rev))})">${card(n,nk)}</g>
   ${rev>0?`<g transform="translate(540 1130) scale(${back(rev)})">${jar(0,0,1.6)}</g><text x="540" y="1460" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="80" fill="${C.gold}" filter="url(#gl)" opacity="${rev}">جایزه‌ی مهر پنجم</text>`:''}`;
};
SC.walk=(lt,d,t)=>{ // two weeks later, Ali walking with tea
  const x=lerp(1150,560,ease(clamp(lt/(d*.5))));
  return `${street(t,0)}
   ${person({x,y:1480,s:1.3,shirt:C.shirtG,beard:true,skin:C.skin1,walk:t*10,arm:'cup',flip:true,face:'smile'})}
   <g transform="translate(540 330)"><rect x="-210" y="-70" width="420" height="120" rx="60" fill="${C.gold}"/><text x="0" y="16" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="64" fill="${C.ink}">۲ هفته بعد</text></g>`;
};
SC.notif=(lt,d,t)=>{ // lock screen notification
  const k=ease(lt/.3), nk=back(clamp((lt-.35)/.3)), shake=lt>.3&&lt<1.0?Math.sin(lt*70)*8:0;
  const inner=`<rect x="-172" y="-360" width="344" height="720" fill="#1B2030"/><circle cx="-60" cy="200" r="220" fill="${C.deep}" opacity=".35"/>
   <text x="0" y="-210" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="104" fill="${C.ivory}">${fa('9:30')}</text>
   <text x="0" y="-160" text-anchor="middle" font-family="Vazirmatn" font-size="20" fill="${C.soft}">پنجشنبه ۲۰ آذر</text>
   <g transform="translate(0 -40) scale(${nk})"><rect x="-160" y="-60" width="320" height="140" rx="26" fill="${C.ivory}" opacity=".96"/>
    <rect x="96" y="-44" width="44" height="44" rx="10" fill="${C.night}"/><path d="M106 -14 V-26 L112 -20 L118 -32 L124 -20 L130 -26 V-14Z" fill="${C.gold}"/>
    <text x="84" y="-14" text-anchor="end" font-family="Estedad" font-weight="900" font-size="24" fill="${C.ink}">آرایشگاه ستاره</text>
    <text x="140" y="26" text-anchor="end" font-family="Vazirmatn" font-weight="700" font-size="21" fill="${C.ink}">علی جان، دو هفته شد ها!</text>
    <text x="140" y="56" text-anchor="end" font-family="Vazirmatn" font-weight="500" font-size="19" fill="#4A4036">بیا موهاتو مرتب کنیم ✂️</text></g>`;
  return `<rect width="${W}" height="${H}" fill="${C.night}"/><circle cx="540" cy="900" r="560" fill="url(#halo)"/>${phoneFrame(540+shake,lerp(1500,950,k),1.4,inner)}`;
};
SC.stamp2=(lt,d,t)=>{
  const k=clamp((lt-.3)/.3);
  return `${SC.enter(d,d,t)}<rect width="${W}" height="${H}" fill="${C.night}" opacity="${.6*ease(lt/.4)}"/><g transform="translate(540 800) scale(${2.2*back(clamp(lt/.3))})">${card(2,k)}</g>`;
};
SC.other=(lt,d,t)=>{ // grumpy barber, empty shop, "اسمت چی بود؟" then "بازار خوابیده!"
  const ph2=lt>d*.65;
  return `<rect width="${W}" height="${H}" fill="${C.wall2}"/>
   <rect x="120" y="300" width="340" height="420" rx="16" fill="#17130F" stroke="#4A3F33" stroke-width="6"/><rect x="620" y="300" width="340" height="420" rx="16" fill="#17130F" stroke="#4A3F33" stroke-width="6"/>
   <g transform="translate(540 240)"><circle r="70" fill="#E8DFCB" stroke="#4A3F33" stroke-width="8"/><path d="M0 0 V-46 M0 0 L32 18" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/></g>
   ${chair(290,1240)}${chair(790,1240)}
   <rect x="0" y="1240" width="${W}" height="${H-1240}" fill="#141009"/>
   ${person({x:540,y:1560,s:1.25,shirt:C.grey,pants:'#4A4540',bald:true,mustache:true,skin:C.skin2,arm:ph2?'up':'down',face:ph2?'shout':'neutral'})}
   ${ph2?bubble(540,690,'بازار خوابیده!',clamp((lt-d*.65)/.4),64,true):bubble(540,690,'اسمت چی بود؟',clamp((lt-.2)/.4),58,false)}`;
};
SC.friends=(lt,d,t)=>{ // teahouse, Ali shows 5/5
  const k=ease(clamp((lt-.15)/.35));
  return `<rect width="${W}" height="${H}" fill="${C.raised}"/><rect x="0" y="0" width="${W}" height="1100" fill="url(#warm)" opacity=".35"/>
   ${[0,1,2].map(i=>`<circle cx="${200+i*340}" cy="180" r="22" fill="${C.glow}" opacity=".9"/><path d="M${200+i*340} 0 V158" stroke="#4A3F33" stroke-width="4"/>`).join('')}
   ${person({x:250,y:1560,s:1.05,shirt:C.shirtB,skin:C.skin3,beard:true,face:'open'})}
   ${person({x:830,y:1560,s:1.05,shirt:C.shirtR,skin:C.skin2,mustache:true,face:'open',flip:true})}
   ${person({x:540,y:1600,s:1.1,shirt:C.shirtG,beard:true,skin:C.skin1,arm:'phone',face:'smile'})}
   <rect x="160" y="1500" width="760" height="40" rx="18" fill="#3A2C20"/><rect x="520" y="1540" width="40" height="300" fill="#2A2018"/>
   ${[330,750].map(x=>`<g transform="translate(${x} 1470)"><path d="M-16 -50 L16 -50 L12 0 L-12 0Z" fill="#C0501F" opacity=".85" stroke="${C.ivory}" stroke-width="3"/></g>`).join('')}
   <g transform="translate(540 ${lerp(1200,640,k)}) scale(${1.8*k})">${card(5,1)}</g>${jar(540,1440,.55*k)}`;
};
SC.crowd=(lt,d,t)=>{ // big queue in front of Setareh
  const q=[...Array(12)].map((_,i)=>person({x:480-(i%6)*80+(i>5?40:0),y:1300+(i>5?130:0),s:.88,shirt:[C.shirtB,C.shirtR,C.shirtG,C.grey][i%4],skin:[C.skin1,C.skin2,C.skin3][i%3],beard:i%3==0,mustache:i%4==1,walk:t*5+i,face:'smile'})).join('');
  return `${street(t)}${q}${person({x:300,y:1140,s:1,shirt:C.ivory,pants:C.ink,apron:true,beard:true,glasses:true,skin:C.skin2,arm:'cross',face:'smile'})}
   ${person({x:840,y:1340,s:1,shirt:C.grey,pants:'#4A4540',bald:true,mustache:true,arm:'shrug',face:'sad',skin:C.skin2})}`;
};
SC.which=(lt,d,t)=>{ // both barbers side by side, question
  return `${street(t)}<rect width="${W}" height="${H}" fill="${C.night}" opacity=".35"/>
   ${person({x:310,y:1540,s:1.45,shirt:C.ivory,pants:C.ink,apron:true,beard:true,glasses:true,skin:C.skin2,arm:'cross',face:'smile'})}
   ${person({x:780,y:1540,s:1.45,shirt:C.grey,pants:'#4A4540',bald:true,mustache:true,arm:'shrug',face:'sad',skin:C.skin2,flip:true})}
   <text x="540" y="420" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="${92*back(clamp(lt/.3))}" fill="${C.gold}" filter="url(#gl)">تو کدومشونی؟</text>`;
};
SC.end=(lt,d,t)=>{ // Mitic end card
  const k=back(clamp(lt/.4)), k2=ease(clamp((lt-.3)/.35)), k3=ease(clamp((lt-.6)/.4));
  const RING='M230.88 95.14A108 108 0 1 1 160.86 25.12L146.26 70.85A60 60 0 1 0 185.15 109.74Z';
  return `<rect width="${W}" height="${H}" fill="${C.night}"/><circle cx="540" cy="760" r="520" fill="url(#halo)"/>
   <g transform="translate(540 700) scale(${1.5*k}) translate(-128 -128)" filter="url(#gl)"><path d="${RING}" fill="${C.gold}"/><circle cx="187.4" cy="68.6" r="26" fill="${C.glow}"/></g>
   <text x="540" y="1020" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="120" fill="${C.ivory}" opacity="${k2}">میتیک</text>
   <g opacity="${k3}">
    <text x="540" y="1170" text-anchor="middle" font-family="Estedad" font-weight="800" font-size="60" fill="${C.ivory}">کارت وفاداری اختصاصی</text>
    <text x="540" y="1250" text-anchor="middle" font-family="Estedad" font-weight="800" font-size="52" fill="${C.gold}">با اسم و برند آرایشگاه خودت</text>
    <rect x="190" y="1340" width="700" height="120" rx="60" fill="${C.gold}"/>
    <text x="540" y="1418" text-anchor="middle" font-family="Estedad" font-weight="900" font-size="48" fill="${C.ink}">یه آرایشگر رو منشن کن</text>
    <text x="540" y="1540" text-anchor="middle" font-family="Vazirmatn" font-weight="500" font-size="34" fill="${C.soft}" style="direction:ltr">remotaa.ir  ·  @mitic.ai</text>
   </g>`;
};

// ---------- timeline & captions (filled by build) ----------
window.TL=window.TL||[]; // [{id,t0,t1}]
window.CAP=window.CAP||[]; // [{w,t0,t1,gold,line}]
function captions(t){
  const cur=CAP.find(c=>t>=c.t0&&t<c.t1+0.25);
  if(!cur) return '';
  const line=CAP.filter(c=>c.line===cur.line);
  // chunk of up to 3 words around current
  const idx=line.indexOf(cur), st=Math.floor(idx/3)*3, chunk=line.slice(st,st+3);
  const words=chunk.map(c=>{const on=t>=c.t0; const col=c.gold?C.gold:C.ivory; return `<tspan fill="${col}" opacity="${on?1:.35}">${c.w}</tspan>`}).join(' ');
  const pop=back(clamp((t-chunk[0].t0)/.12));
  return `<g transform="translate(540 1730) scale(${pop}) translate(-540 -1730)"><text x="540" y="1760" text-anchor="middle" direction="rtl" font-family="Estedad" font-weight="900" font-size="78" stroke="${C.night}" stroke-width="16" paint-order="stroke" stroke-linejoin="round">${words}</text></g>`;
}
function render(t){
  const sc=TL.find(s=>t>=s.t0&&t<s.t1)||TL[TL.length-1];
  const lt=t-sc.t0,d=sc.t1-sc.t0;
  let body=SC[sc.id](lt,d,t);
  body=body.split('text-anchor="end"').join('text-anchor="start" direction="rtl"').split('text-anchor="middle" font').join('text-anchor="middle" direction="rtl" font');
  const fin=clamp(lt/.12), wx=(1-ease(clamp(lt/.22)))*180, pz=1+.05*clamp(lt/Math.max(d,1));
  const defs=`<defs><radialGradient id="warm" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#6B4A1A"/><stop offset=".6" stop-color="#2E2213"/><stop offset="1" stop-color="#1A140D"/></radialGradient>
   <radialGradient id="halo"><stop offset="0" stop-color="${C.gold}" stop-opacity=".22"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient>
   <filter id="gl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  document.getElementById('stage').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}<g opacity="${fin}" transform="translate(${wx} 0) translate(540 960) scale(${pz}) translate(-540 -960)">${body}</g>${captions(t)}
   </svg>`;
}
window.render=render;
