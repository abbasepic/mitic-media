{
const PHONE='09127530984', WA='989127530984';
const SB='https://xuudcaqfphbudlmhibhn.supabase.co/rest/v1/leads', KEY='sb_publishable_-DXrwmsHpd8FAW-Pr3YiLw_eGNG2AIG';
window.fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
window.en=s=>String(s).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
window.esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.MITIC={PHONE,WA};

window.LOGO=`<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#4B2BD6"/><path d="M28.5 13.2A11 11 0 1 0 31 20" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round"/><path d="M24.6 9.6l5.2 3.4-4.6 4.2" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="20" r="4.6" fill="#F5A400"/></svg>`;
const here=location.pathname.split('/').pop()||'index.html';
const cur=h=>h===here?' aria-current="page"':'';
const top=document.getElementById('top');
if(top)top.outerHTML=`<div class="offer">لیست انتظار میتیک باز شد · کسایی که زودتر ثبت‌نام کنن، اول راه‌اندازی میشن · <a href="index.html#waitlist">ثبت‌نام ←</a></div>
<header class="top"><div class="wrap"><a class="logo" href="index.html" aria-label="میتیک، صفحه‌ی اصلی">${LOGO}میتیک</a>
<nav class="nav" aria-label="منوی اصلی"><a href="index.html#how"${cur('#')}>چطور کار می‌کنه</a><a href="index.html#waitlist">لیست انتظار</a><a href="design.html"${cur('design.html')}>طراحی کارت</a><a href="partners.html"${cur('partners.html')}>همکاری</a></nav>
<a class="btn" href="index.html#waitlist">ثبت‌نام زودهنگام</a></div></header>`;
const foot=document.getElementById('foot');
if(foot)foot.outerHTML=`<footer><div class="wrap">
<div class="row" style="justify-content:space-between"><a class="logo" href="index.html">${LOGO}میتیک</a><a href="tel:${PHONE}" class="n">${fa(PHONE)}</a></div>
<nav class="links" aria-label="پیوندهای پایین صفحه"><a href="index.html#how">چطور کار می‌کنه</a><a href="index.html#waitlist">لیست انتظار</a><a href="design.html">طراحی کارت</a><a href="partners.html">همکاری</a><a href="barber.html">آرایشگاه</a><a href="design.html?type=beauty">ناخن و زیبایی</a><a href="design.html?type=cafe">کافه</a><a href="terms.html">قوانین و حریم خصوصی</a><a href="https://instagram.com/mitic.ai">اینستاگرام</a></nav>
<p class="small" style="color:var(--mute)">میتیک · تهران · ۱۴۰۵. اسم کسب‌وکارهای داخل نمونه‌ها فرضی هستن.</p>
</div></footer>`;

window.qrSvg=(seed=7,fg='#15131f')=>{let s=seed%2147483646+1;const r=()=>(s=s*16807%2147483647)/2147483647,N=21;let d='';const fin=(x,y)=>x<7&&y<7||x>=N-7&&y<7||x<7&&y>=N-7;
for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(!fin(x,y)&&r()<.47)d+=`M${x} ${y}h1v1h-1z`}
const f=(x,y)=>`<path d="M${x} ${y}h7v7h-7zM${x+1} ${y+1}v5h5v-5z" fill-rule="evenodd"/><rect x="${x+2}" y="${y+2}" width="3" height="3"/>`;
return `<svg viewBox="0 0 21 21" fill="${fg}" aria-hidden="true"><path d="${d}"/>${f(0,0)}${f(N-7,0)}${f(0,N-7)}</svg>`};

window.cardHtml=o=>{const n=o.stamps||10,on=Math.min(o.on??3,n);const ini=(o.name||'کسب‌وکار شما').trim().slice(0,1);
return `<div class="scard" style="--card:${o.color||'#3b2bd9'}"><div class="hd"><span class="lg" style="color:${o.color||'#3b2bd9'}">${esc(ini)}</span><div><div class="nm">${esc(o.name||'کسب‌وکار شما')}</div><div class="kd">${esc(o.kind||'کارت مهر')}</div></div></div>
<div class="stamps" style="grid-template-columns:repeat(${n>8?5:n>6?4:3},1fr)">${Array.from({length:n},(_,i)=>i===n-1?`<span class="st gift">هدیه</span>`:`<span class="st ${i<on?'on':''}"></span>`).join('')}</div>
<div class="ft"><div>جایزه<b>${esc(o.reward||'یه هدیه‌ی ویژه')}</b></div><div style="text-align:left">${fa(on)} از ${fa(n)}<b>${esc(o.customer||'سارا')}</b></div></div></div>`};

window.submitLead=async data=>{
  try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),12000);
    const r=await fetch(SB,{method:'POST',signal:ctl.signal,headers:{apikey:KEY,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(data)});
    clearTimeout(t);return r.ok}catch(e){return false}
};
window.waLink=text=>`https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
}
