// Mitic reel #2 — "سارا" — deterministic 2D scene renderer. render(t) draws frame at time t (s).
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
  const scarf=o.scarf?`<path fill-rule="evenodd" d="M-60 -192 Q-70 -334 0 -326 Q70 -334 60 -192 Q30 -176 0 -180 Q-30 -176 -60 -192Z M0 -300 Q38 -300 38 -258 Q38 -216 0 -216 Q-38 -216 -38 -258 Q-38 -300 0 -300Z" fill="${o.scarf}"/><path d="M-36 -276 Q-8 -306 36 -280 Q6 -290 -36 -276Z" fill="${o.hairC||C.hair}"/>`:'';
  const cap=o.cap?`<path d="M-47 -262 Q-52 -326 0 -326 Q52 -326 47 -262 Q0 -280 -47 -262Z" fill="#EDE6D6" opacity=".95"/><path d="M-40 -290 Q0 -300 40 -290" stroke="#CFC6B2" stroke-width="3" fill="none"/>`:'';
  const skirt=o.skirt?`<path d="M-50 -130 L50 -130 L62 -14 L-62 -14Z" fill="${o.skirt}"/>`:'';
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
   ${skirt}${arm(-1,la)}
   <rect x="-50" y="-218" width="100" height="124" rx="34" fill="${o.shirt||C.shirtG}"/>
   ${apron}
   ${arm(1,ra)}${cup}${phone}
   <rect x="-12" y="-232" width="24" height="20" fill="${skin}"/>
   <circle cx="0" cy="-262" r="44" fill="${skin}"/>
   <circle cx="-44" cy="-262" r="9" fill="${skin}"/><circle cx="44" cy="-262" r="9" fill="${skin}"/>
   ${o.scarf||o.cap?'':hair}${beard}${scarf}${cap}${eyes}${glasses}${must}${mouthEl}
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
