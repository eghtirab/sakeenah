'use strict';
/* سَكِينَة — web rebuild matched to original APK design (DESIGN_EXTRACT.md).
   Data embedded by build.py verbatim from original APK assets. */
const CONTENT=__CONTENT__, QURAN=__QURAN__, THEMES=__THEMES__.themes, LOGO='__LOGO__';
const $=s=>document.querySelector(s), el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[+d]);
const ICONS={
 home:'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
 menu:'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
 favorite:'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
 favoriteBorder:'M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.31C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zM12.1 18.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.42 5.42 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2.08 0 3.5 1.42 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z',
 addCircle:'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z',
 star:'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
 search:'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
 settings:'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.31c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z',
 back:'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
 check:'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
 checkCircle:'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
 info:'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
 dateRange:'M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7v-5z',
 edit:'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
 del:'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
 close:'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
 up:'M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z',
 down:'M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z'};
const icon=(n,cls)=>'<svg class="ic '+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICONS[n]+'"/></svg>';
const byId={}; CONTENT.forEach(i=>byId[i.id]=i);
const cats=new Map(); CONTENT.forEach(i=>{if(!cats.has(i.c))cats.set(i.c,{c:i.c,ct:i.ct,items:[]});cats.get(i.c).items.push(i)});
cats.forEach(c=>c.items.sort((a,b)=>a.o-b.o));
const hisnCats=[...cats.values()].filter(c=>c.c!==1000).sort((a,b)=>a.c-b.c);
const duaItems=cats.get(1000).items;
const prophetDuas=duaItems.filter(i=>/عليه السلام|عليهما السلام/.test(i.t||''));
const todayKey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function norm(s){return String(s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[﴿﴾()«».,،؛:!?؟\-–—*]/g,' ').replace(/\s+/g,' ').trim().toLowerCase()}
CONTENT.forEach(i=>i._n=norm((i.t||'')+' '+i.ct+' '+i.x));
QURAN.forEach(s=>{s._n=norm(s.name);s._an=s.a.map(norm)});

const DEF={onboarded:false,favs:[],collections:[],recents:[],sessions:{},lastReader:null,
 tasbeeh:{preset:'سبحان الله',counts:{},targets:{},today:{date:'',total:0}},
 daily:{},bookmark:null,favAyahs:[],searchHistory:[],
 settings:{appearance:'system',palette:'emerald',contrast:false,fontScale:1,reduceMotion:false,
  vibrate:true,silent:false,readerExtra:0,quranSize:26,
  reminders:{morning:{on:false,time:'06:00'},evening:{on:false,time:'17:00'},sleep:{on:false,time:'22:00'},prayer:{on:false,time:'13:00'}}}};
let S; try{S=Object.assign(structuredClone(DEF),JSON.parse(localStorage.getItem('sakeenah_v1')||'{}'))}catch(e){S=structuredClone(DEF)}
S.settings=Object.assign(structuredClone(DEF.settings),S.settings||{});
S.settings.reminders=Object.assign(structuredClone(DEF.settings.reminders),S.settings.reminders||{});
S.tasbeeh=Object.assign(structuredClone(DEF.tasbeeh),S.tasbeeh||{});
let saveT; function save(){clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem('sakeenah_v1',JSON.stringify(S))}catch(e){}},120)}
function applySettings(){const st=S.settings;let mode=st.appearance;
 if(mode==='system')mode=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
 document.documentElement.dataset.mode=mode;
 document.documentElement.classList.toggle('contrast',!!st.contrast);
 document.documentElement.classList.toggle('reduce-motion',!!st.reduceMotion);
 document.documentElement.style.setProperty('--fs',st.fontScale||1)}
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',applySettings);
function vibrate(ms=18){if(S.settings.vibrate&&!S.settings.silent&&navigator.vibrate)navigator.vibrate(ms)}
let toastT; function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2600)}
async function copyText(txt,msg='تم النسخ'){try{await navigator.clipboard.writeText(txt);toast(msg)}catch(e){const ta=el('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();toast(msg)}}
async function shareText(txt){if(navigator.share){try{await navigator.share({text:txt})}catch(e){}}else copyText(txt,'تم النسخ للمشاركة')}

/* ---------- navigation ---------- */
let stack=[],currentTab='home';
function render(view,tab){document.body.classList.remove('quiet');const app=$('#app');app.innerHTML='';app.appendChild(view);window.scrollTo(0,0);
 if(tab){currentTab=tab;document.querySelectorAll('#bottomnav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab))}}
function go(fn){stack.push(fn);fn()}
function back(){stack.pop();const prev=stack[stack.length-1];if(prev)prev();else showTab(currentTab)}
function showTab(tab){stack=[];({home:vHome,azkar:vAzkar,comfort:vComfort,tasbeeh:vTasbeeh,library:vLibrary}[tab]||vHome)()}
window.addEventListener('popstate',()=>{if(stack.length>1)back()});
function iconBtn(name,label,fn,cls){const b=el('button','iconbtn '+(cls||''),icon(name));b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;return b}
function topbar(title,opts={}){const bar=el('div','topbar');
 if(opts.back)bar.appendChild(iconBtn('back','رجوع',back,'back'));
 else bar.appendChild(el('div','spacer'));
 bar.appendChild(el('h1',null,esc(title)));
 (opts.actions||[]).forEach(a=>bar.appendChild(a));
 return bar}
function view(title,opts={}){const v=el('div','view');v.appendChild(topbar(title,opts));return v}
function card(html){return el('div','card',html)}
function sakCard(onclick){const b=el('button','card');b.onclick=onclick;return b}
function dispRow(title,preview,onclick){const b=el('button','row');const g=el('div','grow');
 g.appendChild(el('div','rt',esc(title)));
 if(preview)g.appendChild(el('div','rp',esc(preview)));
 b.appendChild(g);b.onclick=onclick;return b}
function catRow(title,count,onclick){const b=el('button','row cat');const g=el('div','grow');
 g.appendChild(el('div','rt',esc(title)));b.appendChild(g);
 if(count)b.appendChild(el('span','cnt',esc(count)));
 b.onclick=onclick;return b}
function itemRow(item,preview){return dispRow(item.t||item.ct,preview||item.x,()=>go(()=>vDetail(item.id)))}
function sectionTitle(t){return el('h2','sec',esc(t))}
function searchField(placeholder,support){const w=el('div','fieldwrap');
 const inp=el('input','field');inp.placeholder=placeholder;inp.type='search';w.appendChild(inp);
 if(support)w.appendChild(el('div','support',esc(support)));
 return{w,inp}}
function addRecent(id){S.recents=[id,...S.recents.filter(x=>x!==id)].slice(0,30);save()}
function isFav(id){return S.favs.includes(id)}
function toggleFav(id){S.favs=isFav(id)?S.favs.filter(x=>x!==id):[id,...S.favs];save();toast(isFav(id)?'أُضيف إلى المفضلة':'أُزيل من المفضلة')}
function favBtn(item,refresh){const b=iconBtn(isFav(item.id)?'favorite':'favoriteBorder','المفضلة',
 ()=>{toggleFav(item.id);refresh&&refresh()},isFav(item.id)?'fav-on':'');return b}
function dailyRec(){const k=todayKey();if(!S.daily[k])S.daily[k]={morning:false,evening:false,sleep:false,prayer:false,count:0};return S.daily[k]}
const SLOTS=[['morning','أذكار الصباح',1],['evening','أذكار المساء',1],['sleep','أذكار النوم',2],['prayer','أذكار بعد الصلاة',27]];

/* ---------- modal ---------- */
function modal(title,build){const m=el('div','modal');const sh=el('div','sheet');
 sh.appendChild(el('h3',null,esc(title)));
 const body=el('div');sh.appendChild(body);m.appendChild(sh);document.body.appendChild(m);
 const close=()=>m.remove();m.onclick=e=>{if(e.target===m)close()};build(body,close);return close}
function dlgActions(body,buttons){const r=el('div','dlg-actions');
 buttons.forEach(([label,fn])=>{const b=el('button','textbtn',esc(label));b.onclick=fn;r.appendChild(b)});
 body.appendChild(r)}
function confirmBox(title,text,okLabel,onOk){modal(title,(b,close)=>{
 b.appendChild(el('p','muted',esc(text)));
 dlgActions(b,[['إلغاء',close],[okLabel,()=>{close();onOk()}]])} )}
function promptBox(title,label,initial,onOk){modal(title,(b,close)=>{
 const inp=el('input','field');inp.placeholder=label;inp.value=initial||'';b.appendChild(inp);
 dlgActions(b,[['إلغاء',close],['حفظ',()=>{const v=inp.value.trim();if(v){close();onOk(v)}}]]);
 setTimeout(()=>inp.focus(),60)})}
function collectionDialog(itemId){modal('إضافة إلى مجموعة',(b,close)=>{
 if(!S.collections.length)b.appendChild(el('p','muted','لا مجموعات بعد، أنشئ أول مجموعة.'));
 S.collections.forEach(c=>{const has=c.items.includes(itemId);
  b.appendChild(dispRow(c.name,ar(c.items.length)+' عنصر'+(has?' — فيها ✓':''),()=>{
   if(has)c.items=c.items.filter(x=>x!==itemId);else c.items.push(itemId);
   save();close();toast(has?'أُزيل من المجموعة':'أُضيف إلى «'+c.name+'»')}))});
 const nb=el('button','btn full','مجموعة جديدة');nb.style.marginTop='8px';
 nb.onclick=()=>{close();promptBox('مجموعة جديدة','اسم المجموعة','',name=>{
  S.collections.push({id:'c'+Date.now(),name,items:[itemId]});save();toast('أُنشئت المجموعة وأُضيف الذكر')})};
 b.appendChild(nb)})}

/* ---------- share card (exact original layout) ---------- */
const CARD_STYLES=[['ليل','#0E1A22','#1D3342','#EDE6D6','#D9B96B'],
 ['عاج','#F7F2E8','#EADFC4','#1B2B2A','#9A7A2E'],
 ['زمردي','#174A47','#0E2E33','#F3EBD8','#E0C27A']];
function wrapText(ctx,text,maxW){const words=text.split(/\s+/);const lines=[];let line='';
 for(const w of words){const test=line?line+' '+w:w;
  if(ctx.measureText(test).width>maxW&&line){lines.push(line);line=w}else line=test}
 if(line)lines.push(line);return lines}
function shareCard(item){
 let styleIdx=document.documentElement.dataset.mode==='dark'?0:1;
 modal('بطاقة للمشاركة',(b,close)=>{
  const pills=el('div','pills');b.appendChild(pills);
  const im=el('img','shareimg');b.appendChild(im);
  const r=el('div','navrow');b.appendChild(r);
  const dl=el('a','btn outline','تنزيل');dl.download='sakeenah-card.png';
  const sh=el('button','btn','مشاركة');r.append(dl,sh);
  let blob=null;
  function drawPills(){pills.innerHTML='';CARD_STYLES.forEach(([name],i)=>{
   const p=el('button','pill'+(i===styleIdx?' on':''),esc(name));
   p.onclick=()=>{styleIdx=i;drawPills();draw()};pills.appendChild(p)})}
  function draw(){const[,g0,g1,fg,accent]=CARD_STYLES[styleIdx];
   const meas=document.createElement('canvas').getContext('2d');
   const fam=item.k==='dua'?"'Amiri Quran',serif":"'Amiri',serif";
   let size=64,lines;
   while(true){meas.font=size+'px '+fam;lines=wrapText(meas,item.x,860);
    if(lines.length*size*1.35<=1000||size<=30)break;size-=3}
   const textH=lines.length*size*1.35;
   const sub=item.r||item.ct||'';
   meas.font='bold 36px Amiri,serif';
   const subLines=sub?wrapText(meas,sub,860):[];
   const subH=subLines.length*36*1.35;
   const H=Math.max(1350,textH+290+subH+300);
   const cv=document.createElement('canvas');cv.width=1080;cv.height=H;
   const x=cv.getContext('2d');
   const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,g0);g.addColorStop(1,g1);
   x.fillStyle=g;x.fillRect(0,0,1080,H);
   x.strokeStyle=accent;x.globalAlpha=160/255;x.lineWidth=3;
   x.beginPath();x.roundRect(40,40,1000,H-80,40);x.stroke();
   x.globalAlpha=1;x.lineWidth=1.5;
   x.beginPath();x.roundRect(58,58,964,H-116,30);x.stroke();
   const img=new Image();
   img.onload=()=>{x.drawImage(img,480,100,120,120);finish()};
   img.onerror=finish;img.src=LOGO;
   function finish(){x.fillStyle=fg;x.textAlign='center';x.direction='rtl';
    x.font=size+'px '+fam;
    lines.forEach((l,i)=>x.fillText(l,540,270+size+i*size*1.35));
    x.fillStyle=accent;x.font='bold 36px Amiri,serif';
    subLines.forEach((l,i)=>x.fillText(l,540,270+textH+50+36+i*36*1.35));
    x.font='bold 34px Amiri,serif';
    x.fillText('سَكِينَة — رفيق قلبك في كل حين',540,H-110);
    cv.toBlob(bl=>{blob=bl;const url=URL.createObjectURL(bl);
     im.src=url;dl.href=url},'image/png')}}
  sh.onclick=async()=>{if(!blob)return;
   const f=new File([blob],'sakeenah-card.png',{type:'image/png'});
   if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){}}
   else toast('المشاركة المباشرة غير متاحة هنا، نزّل البطاقة')};
  drawPills();draw()})}

/* ---------- dates / greeting (UtilKt) ---------- */
const HIJRI_MONTHS=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
const GREG_MONTHS=['كانون الثاني','شباط','آذار','نيسان','أيار','حزيران','تموز','آب','أيلول','تشرين الأول','تشرين الثاني','كانون الأول'];
const WEEKDAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function gregText(d=new Date()){return WEEKDAYS[d.getDay()]+'، '+ar(d.getDate())+' '+GREG_MONTHS[d.getMonth()]+' '+ar(d.getFullYear())}
function hijriText(d=new Date()){try{
  const parts=new Intl.DateTimeFormat('en-u-ca-islamic',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(d);
  const get=t=>parseInt(parts.find(p=>p.type===t).value,10);
  return ar(get('day'))+' '+HIJRI_MONTHS[get('month')-1]+' '+ar(get('year'))+' هـ';
 }catch(e){return ''}}
function greeting(){const h=new Date().getHours();
 if(h>=4&&h<11)return'صباح الخير والطمأنينة';
 if(h>=11&&h<16)return'طاب يومك بذكر الله';
 if(h>=16&&h<19)return'مساء الخير والسكينة';
 return'ليلة هادئة بذكر الله'}

/* ---------- SkyHeader canvas ---------- */
function drawSky(cv){const dpr=Math.min(2,devicePixelRatio||1);
 const W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;
 cv.width=W*dpr;cv.height=H*dpr;
 const x=cv.getContext('2d');x.scale(dpr,dpr);
 const h=new Date().getHours();
 const band=(h>=5&&h<11)?0:(h>=11&&h<16)?1:(h>=16&&h<19)?2:3;
 const grads=[['#3F6E8C','#E8A367'],['#2F7F86','#8FC6C0'],['#4B3F72','#E0804F'],['#0B1624','#1F3A4D']];
 const g=x.createLinearGradient(0,0,0,H);
 g.addColorStop(0,grads[band][0]);g.addColorStop(1,grads[band][1]);
 x.fillStyle=g;x.fillRect(0,0,W,H);
 if(band===3){
  const stars=[[.10,.15],[.25,.30],[.40,.12],[.55,.38],[.65,.18],[.90,.55],[.15,.60],[.50,.70],[.33,.50]];
  x.fillStyle='rgba(255,255,255,.85)';
  stars.forEach(([sx,sy],i)=>{x.beginPath();x.arc(sx*W,sy*H,2.5+(i%3),0,7);x.fill()});
  const r=.12*H,cx=.80*W,cy=.30*H;
  x.fillStyle='#F1E7C8';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
  x.fillStyle='#14283A';x.beginPath();x.arc(cx+.5*r,cy-.15*r,.9*r,0,7);x.fill();
 }else if(band===1){
  const cx=.80*W,cy=.28*H;
  const rg=x.createRadialGradient(cx,cy,0,cx,cy,.50*H);
  rg.addColorStop(0,'rgba(255,255,255,.33)');rg.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=rg;x.fillRect(0,0,W,H);
  x.fillStyle='#FFF3CC';x.beginPath();x.arc(cx,cy,.10*H,0,7);x.fill();
 }else{
  const cx=(band===0?.78:.25)*W,cy=.82*H;
  const rg=x.createRadialGradient(cx,cy,0,cx,cy,.55*H);
  rg.addColorStop(0,'rgba(255,228,168,.40)');rg.addColorStop(1,'rgba(255,228,168,0)');
  x.fillStyle=rg;x.fillRect(0,0,W,H);
  x.fillStyle='#FFE2A0';x.beginPath();x.arc(cx,cy,.13*H,0,7);x.fill();
 }
 x.fillStyle='rgba(0,0,0,.20)';x.beginPath();
 x.moveTo(0,H);x.lineTo(0,.88*H);
 x.bezierCurveTo(.25*W,.78*H,.50*W,.95*H,.75*W,.84*H);
 x.bezierCurveTo(.88*W,.80*H,.95*W,.86*H,W,.83*H);
 x.lineTo(W,H);x.closePath();x.fill()}

/* ---------- home ---------- */
function slotCard(key,label,cat){const d=dailyRec();
 const b=sakCard(()=>go(()=>vReader(cat)));b.classList.add('slot');
 b.appendChild(el('span','t',esc(label)));
 if(d[key]){const s=el('span',null,icon('checkCircle'));s.title='تم';b.appendChild(s)}
 return b}
function vHome(){const v=el('div','view');
 const sky=el('div','sky');const cv=document.createElement('canvas');sky.appendChild(cv);
 const inner=el('div','inner');
 const top=el('div','top');
 top.appendChild(el('div','brand','سَكِينَة'));
 top.appendChild(iconBtn('search','بحث',()=>go(vSearch)));
 top.appendChild(iconBtn('settings','الإعدادات',()=>go(vSettings)));
 inner.appendChild(top);
 inner.appendChild(el('div','greet',esc(greeting())));
 inner.appendChild(el('div','date',esc(gregText())));
 inner.appendChild(el('div','date hijri',esc(hijriText())));
 sky.appendChild(inner);v.appendChild(sky);
 const d=dailyRec();const done=SLOTS.filter(s=>d[s[0]]).length;
 const wc=sakCard(()=>go(vWird));wc.style.marginTop='16px';
 const wh=el('div','wirdhead');wh.appendChild(el('h3',null,'وردك اليوم'));
 wh.appendChild(el('span','count',ar(done)+' من '+ar(4)));wc.appendChild(wh);
 const pr=el('div','progress tall');pr.style.marginTop='10px';
 const pi=el('i');pi.style.width=(done/4*100)+'%';pr.appendChild(pi);wc.appendChild(pr);
 wc.appendChild(el('p','wirdmsg',done===4?'ما شاء الله، أتممت أذكار اليوم.':'خطوة هادئة كل مرة، وما تيسّر منها فهو خير.'));
 v.appendChild(wc);
 const slots=el('div','slots');
 SLOTS.forEach(([k,label,cat])=>slots.appendChild(slotCard(k,label,cat)));
 v.appendChild(slots);
 if(S.lastReader&&cats.has(S.lastReader.cat)){const lr=S.lastReader;
  const c=sakCard(()=>go(()=>vReader(lr.cat)));
  c.appendChild(el('div','contlabel','تابع ما بدأت'));
  c.appendChild(el('div','conttitle',esc(lr.title)));
  v.appendChild(c)}
 if(S.bookmark){const s=QURAN[S.bookmark.surah-1];
  const c=sakCard(()=>go(()=>vSurah(s.n,S.bookmark.ayah)));
  c.appendChild(el('div','contlabel','تابع القراءة'));
  c.appendChild(el('div','conttitle','سورة '+esc(s.name)+' — الآية '+ar(S.bookmark.ayah)));
  v.appendChild(c)}
 const doy=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/864e5);
 const dhikr=CONTENT.filter(i=>i.k==='hisn')[doy%267], dua=duaItems[doy%duaItems.length];
 v.appendChild(sectionTitle('ذكر اليوم'));
 const dc=sakCard(()=>go(()=>vReader(dhikr.c)));
 dc.appendChild(el('div','dailytext',esc(dhikr.x)));
 dc.appendChild(el('div','dailyref',esc(dhikr.ct)));v.appendChild(dc);
 v.appendChild(sectionTitle('دعاء اليوم من القرآن'));
 const uc=sakCard(()=>go(()=>vDetail(dua.id)));
 uc.appendChild(el('div','dailydua',esc(dua.x)));
 uc.appendChild(el('div','dailyref',esc((dua.t?dua.t+' • ':'')+(dua.r||''))));v.appendChild(uc);
 const duaT=duaItems[(doy+7)%duaItems.length];
 if(duaT.tf){v.appendChild(sectionTitle('تأمّل اليوم'));
  const tc=sakCard(()=>go(()=>vDetail(duaT.id)));
  tc.appendChild(el('div','tafsirtext',esc(duaT.tf)));
  tc.appendChild(el('div','tafsirref','التفسير الميسر • '+esc(duaT.r||'')));v.appendChild(tc)}
 v.appendChild(sectionTitle('اختصارات'));
 const sc=el('div','shortcuts');
 [['المسبحة',()=>showTab('tasbeeh')],['المفضلة',()=>{libFilter='favs';showTab('library')}],
  ['المصحف',()=>go(vQuran)]].forEach(([label,fn])=>{
   const b=sakCard(fn);b.textContent=label;sc.appendChild(b)});
 v.appendChild(sc);
 v.appendChild(sectionTitle('ماذا يشغل قلبك؟'));
 const chipIds=['hamm','karb','dayn','sabr','maghfira','rizq','dhuriya','najat'];
 const chips=el('div','themechips');
 THEMES.filter(t=>chipIds.includes(t.id)).forEach(t=>{
  const cell=el('div','cell');const p=el('button','pill',esc(t.title));
  p.onclick=()=>go(()=>vTheme(t.id));cell.appendChild(p);chips.appendChild(cell)});
 v.appendChild(chips);
 const all=el('div','allthemes');
 const ab=el('button','textbtn','كل المواضيع');ab.onclick=()=>showTab('comfort');
 all.appendChild(ab);v.appendChild(all);
 render(v,'home');
 requestAnimationFrame(()=>drawSky(cv))}
function themeCard(t){const b=sakCard(()=>go(()=>vTheme(t.id)));b.classList.add('themerow');
 b.appendChild(el('div','tt',esc(t.title)));
 const parts=[];
 if(t.duas.length)parts.push(ar(t.duas.length)+' أدعية من القرآن');
 if(t.cats.length)parts.push(ar(t.cats.length)+' أبواب من حصن المسلم');
 if(parts.length)b.appendChild(el('div','ts',esc(parts.join(' • '))));
 return b}
function vWird(){const v=view('وردي اليومي',{back:true});
 const d=dailyRec();const done=SLOTS.filter(s=>d[s[0]]).length;
 const c=card();const wh=el('div','wirdhead');wh.appendChild(el('h3',null,'وردك اليوم'));
 wh.appendChild(el('span','count',ar(done)+' من '+ar(4)));c.appendChild(wh);
 SLOTS.forEach(([k,label,cat])=>{const r=el('div','setrow');
  r.appendChild(el('span','lab',esc(label)));
  const b=el('button','textbtn gold',d[k]?'إعادة':'ابدأ');
  b.onclick=()=>go(()=>vReader(cat));r.appendChild(b);c.appendChild(r)});
 v.appendChild(c);
 v.appendChild(sectionTitle('آخر سبعة أيام'));
 const hc=card();
 for(let i=6;i>=0;i--){const dt=new Date();dt.setDate(dt.getDate()-i);
  const r=S.daily[todayKey(dt)]||{};
  const n=SLOTS.filter(s=>r[s[0]]).length;
  const line=el('div','histline');
  line.appendChild(el('span','day',i===0?'اليوم':WEEKDAYS[dt.getDay()]));
  const dots=el('span','dots');
  SLOTS.forEach(s=>dots.appendChild(el('i','dot'+(r[s[0]]?' on':''))));
  line.appendChild(dots);
  line.appendChild(el('span','n',ar(n)+' من '+ar(4)));
  hc.appendChild(line)}
 v.appendChild(hc);
 v.appendChild(el('p','setnote','هذا سجلّ لتنظيمك الشخصي، وليس حكماً على عبادتك. تقبّل الله منك.'));
 render(v)}

/* ---------- azkar ---------- */
function vAzkar(){const v=view('الأذكار',{actions:[iconBtn('search','بحث',()=>go(vSearch))]});
 v.appendChild(el('h2','sec19','الأذكار اليومية'));
 SLOTS.forEach(([k,label,cat])=>{const b=slotCard(k,label,cat);
  b.style.marginBottom='8px';v.appendChild(b)});
 const{w,inp}=searchField('ابحث في أبواب الأذكار');v.appendChild(w);
 const list=el('div');v.appendChild(list);
 function draw(q){list.innerHTML='';const nq=norm(q);
  hisnCats.filter(c=>!nq||norm(c.ct).includes(nq)).forEach(c=>{
   list.appendChild(catRow(c.ct,ar(c.items.length),()=>go(()=>vReader(c.c))))});
  if(!nq||norm('أدعية من القرآن').includes(nq))
   list.appendChild(catRow('أدعية من القرآن',ar(duaItems.length),()=>go(()=>vReader(1000))));
  if(!list.children.length)list.appendChild(el('div','empty','لا باب بهذا الاسم، جرّب كلمة أخرى'))}
 draw('');inp.oninput=()=>draw(inp.value);
 render(v,'azkar')}

/* ---------- comfort / themes ---------- */
function vComfort(){const v=view('طمأنينة',{actions:[iconBtn('search','بحث',()=>go(vSearch))]});
 v.appendChild(el('p','intro','أدعية وأذكار مرتبة حسب ما في قلبك. اختر ما يناسبك.'));
 const p1=sakCard(()=>go(()=>vItemList('أدعية الأنبياء',prophetDuas)));p1.classList.add('themerow');
 p1.appendChild(el('div','tt','أدعية الأنبياء'));
 p1.appendChild(el('div','ts',ar(prophetDuas.length)+' أدعية من القرآن'));v.appendChild(p1);
 const p2=sakCard(()=>go(()=>vReader(1000)));p2.classList.add('themerow');
 p2.appendChild(el('div','tt','كل أدعية القرآن'));
 p2.appendChild(el('div','ts',ar(duaItems.length)+' أدعية من القرآن'));v.appendChild(p2);
 THEMES.forEach(t=>v.appendChild(themeCard(t)));
 render(v,'comfort')}
function vTheme(id){const t=THEMES.find(x=>x.id===id);const v=view(t.title,{back:true});
 if(t.duas.length){v.appendChild(el('h2','sec19','من القرآن الكريم'));
  t.duas.forEach(did=>{const item=byId[did];if(!item)return;
   const b=sakCard(()=>go(()=>vDetail(item.id)));
   const tt=el('div',null,esc(item.t||item.ct));
   tt.style.cssText='font-size:calc(18px*var(--fs));font-weight:bold';b.appendChild(tt);
   const tx=el('div',null,esc(item.x));
   tx.style.cssText="font-family:'Amiri Quran',serif;font-size:calc(18px*var(--fs));color:var(--sub);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden";
   b.appendChild(tx);
   if(item.r){const rf=el('div',null,esc(item.r));
    rf.style.cssText='font-size:calc(14px*var(--fs));color:var(--gold)';b.appendChild(rf)}
   v.appendChild(b)})}
 if(t.cats.length){v.appendChild(el('h2','sec19','من حصن المسلم'));
  t.cats.forEach(c=>{if(cats.has(c))
   v.appendChild(catRow(cats.get(c).ct,ar(cats.get(c).items.length),()=>go(()=>vReader(c))))})}
 render(v)}

/* ---------- library ---------- */
let libFilter='favs';
function vLibrary(){const v=view('مكتبتي',{actions:[iconBtn('settings','الإعدادات',()=>go(vSettings))]});
 const pills=el('div','pills');
 [['favs','المفضلة'],['cols','مجموعاتي'],['recent','الأخيرة']].forEach(([key,label])=>{
  const p=el('button','pill'+(libFilter===key?' on':''),label);
  p.onclick=()=>{libFilter=key;vLibrary()};pills.appendChild(p)});
 v.appendChild(pills);
 const{w,inp}=searchField('ابحث في المحفوظات');v.appendChild(w);
 const body=el('div');v.appendChild(body);
 function draw(q){body.innerHTML='';const nq=norm(q);
  const match=i=>i&&(!nq||i._n.includes(nq));
  if(libFilter==='favs'){
   const favs=S.favs.map(id=>byId[id]).filter(match);
   if(favs.length)favs.forEach(i=>body.appendChild(itemRow(i)));
   else body.appendChild(el('div','empty','لم تضف شيئاً إلى المفضلة بعد.\nاضغط على القلب في أي ذكر أو دعاء أو آية.'));
  }else if(libFilter==='cols'){
   body.appendChild(el('p','intro','أنشئ مجموعات لتنظيم ما تحب، مثل: أدعيتي في الصباح.'));
   S.collections.filter(c=>!nq||norm(c.name).includes(nq)).forEach(c=>{
    const b=sakCard(()=>go(()=>vCollection(c.id)));
    const nm=el('div',null,esc(c.name));
    nm.style.cssText='font-size:calc(19px*var(--fs));font-weight:bold';b.appendChild(nm);
    const ct=el('div',null,ar(c.items.length)+' عنصر');
    ct.style.cssText='font-size:calc(14px*var(--fs));color:var(--sub)';b.appendChild(ct);
    body.appendChild(b)});
   const nb=el('button','btn full','مجموعة جديدة');
   nb.onclick=()=>promptBox('مجموعة جديدة','اسم المجموعة','',name=>{
    S.collections.push({id:'c'+Date.now(),name,items:[]});save();draw(inp.value)});
   body.appendChild(nb);
  }else{
   const rec=S.recents.map(id=>byId[id]).filter(match);
   if(rec.length)rec.slice(0,30).forEach(i=>body.appendChild(itemRow(i)));
   else body.appendChild(el('div','empty','ما اطّلعت عليه سيظهر هنا.'));
  }}
 draw('');inp.oninput=()=>draw(inp.value);
 render(v,'library')}
function vCollection(id){const c=S.collections.find(x=>x.id===id);if(!c)return showTab('library');
 const v=view(c.name,{back:true,actions:[
  iconBtn('edit','تعديل',()=>promptBox('إعادة تسمية','اسم المجموعة',c.name,n=>{c.name=n;save();vCollection(id)})),
  iconBtn('del','حذف',()=>confirmBox('حذف المجموعة','سيُحذف «'+c.name+'» نهائياً، والأذكار نفسها تبقى في التطبيق.','حذف',
   ()=>{S.collections=S.collections.filter(x=>x.id!==id);save();back()}))]});
 if(c.items.length){const rd=el('button','btn full','قراءة المجموعة');
  rd.style.marginBottom='12px';
  rd.onclick=()=>go(()=>vReaderList(c.name,c.items.map(i=>byId[i]).filter(Boolean),'col:'+id));
  v.appendChild(rd)}
 if(!c.items.length)v.appendChild(el('div','empty','المجموعة فارغة. أضف إليها من زر "إلى مجموعة" في صفحة أي ذكر أو دعاء.'));
 c.items.forEach((iid,idx)=>{const item=byId[iid];if(!item)return;
  const r=dispRow(item.t||item.ct,item.x,()=>go(()=>vDetail(iid)));
  const mk=(name,label,fn)=>{const b=iconBtn(name,label,e=>{e.stopPropagation();fn()},'mini');return b};
  r.append(
   mk('up','تقديم',()=>{if(idx>0){[c.items[idx-1],c.items[idx]]=[c.items[idx],c.items[idx-1]];save();vCollection(id)}}),
   mk('down','تأخير',()=>{if(idx<c.items.length-1){[c.items[idx+1],c.items[idx]]=[c.items[idx],c.items[idx+1]];save();vCollection(id)}}),
   mk('close','إزالة',()=>{c.items.splice(idx,1);save();vCollection(id)}));
  v.appendChild(r)});
 render(v)}

/* ---------- tasbeeh ---------- */
const PHRASES=['سبحان الله','الحمد لله','لا إله إلا الله','الله أكبر','سبحان الله وبحمده','سبحان الله العظيم','لا حول ولا قوة إلا بالله','أستغفر الله','اللهم صلِّ وسلِّم على نبينا محمد'];
const PRESCRIBED={'سبحان الله':33,'الحمد لله':33,'الله أكبر':33,'سبحان الله وبحمده':100};
function switchRow(label,value,onToggle){const r=el('div','switchrow');
 r.appendChild(el('span','lab',esc(label)));
 const sw=el('button','switch'+(value?' on':''));sw.appendChild(el('i'));
 sw.setAttribute('aria-label',label);sw.onclick=()=>onToggle(!value);r.appendChild(sw);return r}
function vTasbeeh(){const T=S.tasbeeh;
 if(T.today.date!==todayKey()){T.today={date:todayKey(),total:0};save()}
 const v=view('المسبحة');
 const pills=el('div','pills');
 PHRASES.forEach(p=>{const b=el('button','pill'+(T.preset===p?' on':''),esc(p));
  b.onclick=()=>{T.preset=p;save();vTasbeeh()};pills.appendChild(b)});
 v.appendChild(pills);
 const count=T.counts[T.preset]||0;
 const prescribed=PRESCRIBED[T.preset]||0;
 const target=T.targets[T.preset]??prescribed;
 const modes=el('div','pills');
 const m1=el('button','pill'+(prescribed&&target===prescribed?' on':''),'عدد مشروع');
 m1.onclick=()=>{if(prescribed){T.targets[T.preset]=prescribed;save();vTasbeeh()}
  else toast('لا عدد مشروع محدد لهذه العبارة في حصن المسلم')};
 const m2=el('button','pill'+(target&&target!==prescribed?' on':''),'هدف شخصي');
 m2.onclick=()=>modal('هدف شخصي',(b,close)=>{
  b.appendChild(el('p','muted','اكتب العدد الذي تريده. اتركه 0 للعدّ الحر.'));
  const inp=el('input','field');inp.type='number';inp.min='0';inp.value=target||0;
  inp.style.marginTop='12px';b.appendChild(inp);
  dlgActions(b,[['إلغاء',close],['حفظ',()=>{
   T.targets[T.preset]=Math.max(0,parseInt(inp.value)||0);save();close();vTasbeeh()}]])});
 const m3=el('button','pill'+(!target?' on':''),'عدّ حر');
 m3.onclick=()=>{T.targets[T.preset]=0;save();vTasbeeh()};
 modes.append(m1,m2,m3);v.appendChild(modes);
 const info=prescribed&&target===prescribed?'عدد مشروع من حصن المسلم: '+ar(prescribed)
  :target?'هدفك الشخصي: '+ar(target)+' (ليس عدداً مشروعاً)':'عدّ حر دون هدف';
 v.appendChild(el('div','tasbeeh-info',esc(info)));
 const done=target>0&&count>=target;
 const wrap=el('div','tasbeeh-wrap');
 const ring=el('button','tasbeeh-ring'+(done?' done':''));
 const C=2*Math.PI*122,frac=target?Math.min(1,count/target):0;
 ring.innerHTML='<svg viewBox="0 0 260 260">'
  +'<circle cx="130" cy="130" r="122" fill="'+(done?'rgba(154,122,46,.35)':'rgba(31,95,91,.10)')+'"/>'
  +'<circle class="track" cx="130" cy="130" r="122"/>'
  +'<circle class="arc" cx="130" cy="130" r="122" stroke-dasharray="'+C+'" stroke-dashoffset="'+(C*(1-frac))+'"/></svg>'
  +'<span class="tasbeeh-center"><span class="tasbeeh-phrase">'+esc(T.preset)+'</span>'
  +'<span class="tasbeeh-count">'+ar(count)+'</span>'
  +'<span class="tasbeeh-sub">'+(done?'اكتمل، تقبّل الله':target?ar(count)+' من '+ar(target):'اضغط للعد')+'</span></span>';
 ring.onclick=()=>{T.counts[T.preset]=(T.counts[T.preset]||0)+1;T.today.total++;save();vibrate(14);
  if(target&&T.counts[T.preset]===target)vibrate([60,40,60]);
  vTasbeeh()};
 wrap.appendChild(ring);v.appendChild(wrap);
 const c=card();
 c.appendChild(switchRow('اهتزاز عند العدّ',S.settings.vibrate,val=>{S.settings.vibrate=val;save();vTasbeeh()}));
 c.appendChild(switchRow('وضع الصمت (بلا اهتزاز)',S.settings.silent,val=>{S.settings.silent=val;save();vTasbeeh()}));
 const kv=el('div','kv');kv.innerHTML='<span>مجموع اليوم</span><b>'+ar(T.today.total)+'</b>';
 c.appendChild(kv);v.appendChild(c);
 const acts=el('div','actions');
 const hist=el('button','textbtn','سجل الأيام');hist.onclick=()=>go(vWird);
 const rs=el('button','textbtn gold','تصفير');
 rs.onclick=()=>confirmBox('تصفير العدّاد','هل تريد إعادة العدّاد إلى الصفر؟ لن يُحذف سجل اليوم.','تصفير',
  ()=>{T.counts[T.preset]=0;save();vTasbeeh()});
 acts.append(hist,rs);v.appendChild(acts);
 render(v,'tasbeeh')}

/* ---------- reader / detail ---------- */
function sourceLine(item){return item.k==='dua'?(item.s||'القرآن الكريم'):'المصدر: حصن المسلم للقحطاني'}
function markDaily(cat){const h=new Date().getHours(),d=dailyRec();
 if(cat===1){if(h<15)d.morning=true;else d.evening=true}
 else if(cat===2)d.sleep=true;else if(cat===27)d.prayer=true;
 d.count++;save()}
function textActions(item,extra){const a=el('div','actions');
 const mk=(label,fn)=>{const b=el('button','textbtn',esc(label));b.onclick=fn;a.appendChild(b);return b};
 mk('نسخ',()=>copyText(item.x+(item.r?'\n('+item.r+')':'')));
 mk('مشاركة',()=>shareText(item.x+'\n— من تطبيق سَكِينَة'));
 mk('بطاقة',()=>shareCard(item));
 (extra||[]).forEach(([label,fn])=>mk(label,fn));
 mk('إلى مجموعة',()=>collectionDialog(item.id));
 return a}
function vReader(cat){const c=cats.get(cat);if(!c)return;
 vReaderList(c.ct,c.items,'cat:'+cat,cat)}
function vReaderList(title,items,sessionKey,cat){if(!items.length)return;
 let sess=S.sessions[sessionKey]||{idx:0,counts:{}};S.sessions[sessionKey]=sess;
 if(sess.idx>=items.length)sess.idx=0;
 let quiet=false;
 function persist(){save();if(cat!=null){S.lastReader={cat,idx:sess.idx,title};save()}}
 function draw(){const item=items[sess.idx];const count=sess.counts[item.id]||0;
  const remaining=Math.max(0,item.n-count);
  const allDone=items.every(i=>(sess.counts[i.id]||0)>=i.n);
  const v=el('div','view');
  if(quiet){const qb=el('div','quietbar');
   const end=el('button','textbtn','إنهاء القراءة الهادئة');
   end.onclick=()=>{quiet=false;draw()};qb.appendChild(end);v.appendChild(qb);
  }else{
   v.appendChild(topbar(title,{back:true,actions:[favBtn(item,draw),
    iconBtn('info','قراءة هادئة',()=>{quiet=true;draw()})]}));
   const pr=el('div','progressrow');
   const bar=el('div','progress');const pi=el('i');
   pi.style.width=((sess.idx+1)/items.length*100)+'%';bar.appendChild(pi);
   pr.appendChild(bar);
   pr.appendChild(el('span','pos',ar(sess.idx+1)+' / '+ar(items.length)));
   v.appendChild(pr);
  }
  const page=el('div','readerpage');
  page.style.setProperty('--extra',(S.settings.readerExtra||0)+'px');
  page.appendChild(el('div','dhikr'+(item.k==='dua'?' quran':''),esc(item.x)));
  if(item.n>1)page.appendChild(el('div','countline','العدد المشروع في الكتاب: '+ar(item.n)));
  if(item.r)page.appendChild(el('div','sourceline',esc(item.r)));
  if(!quiet)page.appendChild(el('div','sourceline',esc(sourceLine(item))));
  const wrap=el('div','counterwrap');
  const btn=el('button','counter'+(remaining===0?' complete':''),
   remaining===0?icon('check'):ar(remaining));
  btn.setAttribute('aria-label','اضغط للعد');
  btn.onclick=()=>{if((sess.counts[item.id]||0)<item.n){
    sess.counts[item.id]=(sess.counts[item.id]||0)+1;vibrate();
    if(sess.counts[item.id]>=item.n){vibrate([50,40,50]);
     if(items.every(i=>(sess.counts[i.id]||0)>=i.n)){persist();return completion()}}
    persist();draw()}};
  wrap.appendChild(btn);
  wrap.appendChild(el('div','counterlabel',item.n>1?'اضغط للعد (المتبقي)':'اضغط عند الانتهاء'));
  page.appendChild(wrap);
  const sp=el('div');sp.style.height='80px';page.appendChild(sp);
  v.appendChild(page);
  if(allDone)v.appendChild(el('div','done-note','أتممت هذا الباب، تقبّل الله منك.'));
  if(!quiet)v.appendChild(textActions(item,[
   ['أ−',()=>{S.settings.readerExtra=Math.max(-6,(S.settings.readerExtra||0)-2);save();draw()}],
   ['أ+',()=>{S.settings.readerExtra=Math.min(14,(S.settings.readerExtra||0)+2);save();draw()}]]));
  const nav=el('div','navrow reader-nav');
  const prev=el('button','btn outline','السابق');prev.disabled=sess.idx===0;
  prev.onclick=()=>{sess.idx--;persist();draw()};
  const next=el('button','btn','التالي');next.disabled=sess.idx>=items.length-1;
  next.onclick=()=>{sess.idx++;persist();draw()};
  nav.append(prev,next);v.appendChild(nav);
  addRecent(item.id);persist();render(v);
  document.body.classList.toggle('quiet',quiet)}
 function completion(){if(cat!=null)markDaily(cat);
  const v=view(title,{back:true});
  v.appendChild(el('div','done-note','أتممت هذا الباب، تقبّل الله منك.'));
  const r=el('div','navrow');r.style.marginTop='16px';
  const again=el('button','btn outline','إعادة الباب');
  again.onclick=()=>{sess.counts={};sess.idx=0;save();draw()};
  const home=el('button','btn','العودة إلى الرئيسية');
  home.onclick=()=>showTab('home');
  r.append(again,home);v.appendChild(r);render(v)}
 draw()}
function vItemList(title,items){const v=view(title,{back:true});
 const rd=el('button','btn full','قراءة متصلة');rd.style.marginBottom='12px';
 rd.onclick=()=>go(()=>vReaderList(title,items,'list:'+title));v.appendChild(rd);
 items.forEach(i=>v.appendChild(itemRow(i,i.r||i.x)));render(v)}
function vDetail(id){const item=byId[id];if(!item)return;addRecent(id);
 function draw(){const v=view(item.t||item.ct,{back:true,actions:[favBtn(item,draw)]});
  const d=el('div','detail');
  d.appendChild(el('div','dhikr'+(item.k==='dua'?' quran':''),esc(item.x)));
  if(item.r)d.appendChild(el('div','ref',esc(item.r)));
  if(item.n>1)d.appendChild(el('div','countline','العدد المشروع في الكتاب: '+ar(item.n)));
  const src=el('div','sourceline',esc(sourceLine(item)));src.style.marginTop='10px';
  d.appendChild(src);
  if(item.tf){const tf=card();tf.classList.add('tafsircard');
   tf.appendChild(el('h4',null,'التفسير الميسر'));
   tf.appendChild(el('p',null,esc(item.tf)));d.appendChild(tf)}
  const op=el('button','textbtn opencat','افتح الباب كاملاً: '+esc(item.ct));
  op.onclick=()=>go(()=>vReader(item.c));d.appendChild(op);
  v.appendChild(d);
  v.appendChild(textActions(item));
  render(v)}
 draw()}

/* ---------- quran ---------- */
function vQuran(){const v=view('المصحف الشريف',{back:true});
 if(S.bookmark){const s=QURAN[S.bookmark.surah-1];
  const c=sakCard(()=>go(()=>vSurah(s.n,S.bookmark.ayah)));
  c.appendChild(el('div','contlabel','تابع القراءة'));
  c.appendChild(el('div','conttitle','سورة '+esc(s.name)+' — الآية '+ar(S.bookmark.ayah)));
  v.appendChild(c)}
 const{w,inp}=searchField('ابحث عن سورة');v.appendChild(w);
 const list=el('div');v.appendChild(list);
 function draw(q){list.innerHTML='';const nq=norm(q);
  QURAN.filter(s=>!nq||s._n.includes(nq)||String(s.n)===q.trim()).forEach(s=>{
   const b=el('button','surahrow');
   b.appendChild(el('span','num',ar(s.n)));
   b.appendChild(el('span','name','سورة '+esc(s.name)));
   b.appendChild(el('span','cnt',ar(s.a.length)+' آية'));
   b.onclick=()=>go(()=>vSurah(s.n));list.appendChild(b)});
  if(!list.children.length)list.appendChild(el('div','empty','لا سورة بهذا الاسم'))}
 draw('');inp.oninput=()=>draw(inp.value);render(v)}
function vSurah(n,gotoAyah){const s=QURAN[n-1];
 const v=view('سورة '+s.name,{back:true,actions:[
  iconBtn('menu','تصغير الخط',()=>{S.settings.quranSize=Math.max(20,(S.settings.quranSize||26)-2);save();vSurah(n,gotoAyah)}),
  iconBtn('addCircle','تكبير الخط',()=>{S.settings.quranSize=Math.min(40,(S.settings.quranSize||26)+2);save();vSurah(n,gotoAyah)})]});
 v.style.setProperty('--qsize',(S.settings.quranSize||26)+'px');
 if(n!==9&&n!==1)v.appendChild(el('div','basmala','بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'));
 s.a.forEach((a,i)=>{const ay=i+1;const key=n+':'+ay;
  const d=el('div','ayah'+(S.favAyahs.includes(key)?' fav':'')
   +((S.bookmark&&S.bookmark.surah===n&&S.bookmark.ayah===ay)?' marked':''));
  d.id='ayah-'+ay;d.innerHTML=esc(a)+' <span class="num">﴿'+ar(ay)+'﴾</span>';
  d.onclick=()=>modal('سورة '+s.name+'، الآية '+ar(ay),(b,close)=>{
   const p=el('p',null,esc(a));
   p.style.cssText="font-family:'Amiri Quran',serif;font-size:calc(24px*var(--fs));line-height:1.9";
   b.appendChild(p);
   const acts=el('div','actions');
   const mk=(label,fn)=>{const btn=el('button','textbtn',esc(label));btn.onclick=fn;acts.appendChild(btn)};
   mk(S.favAyahs.includes(key)?'إزالة من المفضلة':'مفضلة',()=>{
    S.favAyahs=S.favAyahs.includes(key)?S.favAyahs.filter(x=>x!==key):[...S.favAyahs,key];
    save();close();vSurah(n,ay)});
   mk('نسخ',()=>copyText(a+' (سورة '+s.name+'، الآية '+ay+')'));
   mk('مشاركة',()=>shareText(a+'\n(سورة '+s.name+'، الآية '+ay+') — من تطبيق سَكِينَة'));
   mk('إشارة توقف',()=>{S.bookmark={surah:n,ayah:ay};save();close();toast('حُفظ موضع التوقف');vSurah(n,ay)});
   b.appendChild(acts)});
  v.appendChild(d)});
 const nav=el('div','navrow');nav.style.marginTop='12px';
 const prev=el('button','btn outline','السورة السابقة');prev.disabled=n<=1;
 prev.onclick=()=>vSurah(n-1);
 const next=el('button','btn','السورة التالية');next.disabled=n>=114;
 next.onclick=()=>vSurah(n+1);
 nav.append(prev,next);v.appendChild(nav);render(v);
 if(gotoAyah)setTimeout(()=>{const t=document.getElementById('ayah-'+gotoAyah);
  if(t)t.scrollIntoView({block:'center'})},80)}

/* ---------- search ---------- */
function vSearch(){const v=view('بحث',{back:true});
 const{w,inp}=searchField('ابحث في الأذكار والأدعية والقرآن','يعمل البحث دون إنترنت ويتجاوز التشكيل والهمزات.');
 v.appendChild(w);
 const body=el('div');v.appendChild(body);
 function draw(q){body.innerHTML='';const nq=norm(q);
  if(!nq){
   if(S.searchHistory.length){
    body.appendChild(el('div','histhead','عمليات بحث سابقة'));
    S.searchHistory.forEach(h=>{const r=el('div','histrow');
     const b=el('button','textbtn',esc(h));
     b.onclick=()=>{inp.value=h;draw(h)};r.appendChild(b);body.appendChild(r)});
    const clr=el('button','textbtn gold','مسح السجل');
    clr.onclick=()=>{S.searchHistory=[];save();draw('')};body.appendChild(clr)}
   return}
  const items=CONTENT.filter(i=>i._n.includes(nq)).slice(0,40);
  const surahs=QURAN.filter(s=>s._n.includes(nq));
  const ayahs=[];for(const s of QURAN){for(let i=0;i<s.a.length;i++){
   if(s._an[i].includes(nq)){ayahs.push([s,i]);if(ayahs.length>=25)break}}if(ayahs.length>=25)break}
  items.forEach(i=>body.appendChild(itemRow(i)));
  surahs.forEach(s=>{const b=el('button','surahrow');
   b.appendChild(el('span','num',ar(s.n)));
   b.appendChild(el('span','name','سورة '+esc(s.name)));
   b.appendChild(el('span','cnt',ar(s.a.length)+' آية'));
   b.onclick=()=>go(()=>vSurah(s.n));body.appendChild(b)});
  ayahs.forEach(([s,i])=>body.appendChild(
   dispRow('سورة '+s.name+'، الآية '+ar(i+1),s.a[i],()=>go(()=>vSurah(s.n,i+1)))));
  if(!items.length&&!surahs.length&&!ayahs.length)
   body.appendChild(el('div','empty','لا نتائج لـ "'+esc(q)+'"'))}
 draw('');
 let deb;inp.oninput=()=>{clearTimeout(deb);deb=setTimeout(()=>{draw(inp.value);
  const q=inp.value.trim();
  if(q.length>1){S.searchHistory=[q,...S.searchHistory.filter(x=>x!==q)].slice(0,10);save()}},220)};
 render(v);setTimeout(()=>inp.focus(),80)}

/* ---------- settings ---------- */
const REM_LABELS={morning:'أذكار الصباح',evening:'أذكار المساء',sleep:'أذكار النوم',prayer:'الأذكار بعد الصلاة'};
function vSettings(){const st=S.settings;const v=view('الإعدادات',{back:true});
 v.appendChild(sectionTitle('المظهر'));
 const pills=el('div','pills');
 [['system','حسب الجهاز'],['light','فاتح'],['dark','داكن']].forEach(([val,label])=>{
  const p=el('button','pill'+(st.appearance===val?' on':''),label);
  p.onclick=()=>{st.appearance=val;save();applySettings();vSettings()};pills.appendChild(p)});
 v.appendChild(pills);
 const fsRow=el('div','setrow');fsRow.appendChild(el('span','lab','حجم الخط'));v.appendChild(fsRow);
 const range=el('input');range.type='range';range.min='0.85';range.max='1.4';range.step='0.05';
 range.value=st.fontScale;
 range.oninput=()=>{st.fontScale=parseFloat(range.value);save();applySettings()};
 v.appendChild(range);
 v.appendChild(switchRow('تباين عالٍ',st.contrast,val=>{st.contrast=val;save();applySettings();vSettings()}));
 v.appendChild(switchRow('تقليل الحركة',st.reduceMotion,val=>{st.reduceMotion=val;save();applySettings();vSettings()}));
 v.appendChild(switchRow('اهتزاز عند العدّ',st.vibrate,val=>{st.vibrate=val;save();vSettings()}));
 v.appendChild(switchRow('وضع الصمت (بلا اهتزاز)',st.silent,val=>{st.silent=val;save();vSettings()}));
 v.appendChild(sectionTitle('التذكيرات (محلية على جهازك)'));
 Object.keys(REM_LABELS).forEach(k=>{const r=st.reminders[k];
  const row=el('div','setrow');
  row.appendChild(el('span','lab',esc(REM_LABELS[k])));
  const ti=el('input');ti.type='time';ti.value=r.time;
  ti.onchange=()=>{r.time=ti.value;save();toast('حُفظ وقت التذكير')};
  row.appendChild(ti);
  const tog=el('button','textbtn gold',r.on?'مفعّل':'متوقف');
  tog.onclick=()=>{r.on=!r.on;save();
   if(r.on&&'Notification'in window&&Notification.permission==='default')Notification.requestPermission();
   vSettings()};
  row.appendChild(tog);v.appendChild(row)});
 v.appendChild(el('p','setnote','إن لم يصل التذكير في وقته تماماً فقد يكون السبب توفير البطارية في جهازك.'));
 v.appendChild(el('p','setnote','في نسخة الويب تعمل التذكيرات أثناء فتح التطبيق.'));
 v.appendChild(sectionTitle('بياناتي'));
 v.appendChild(el('p','setdesc','صدّر مفضلتك ومجموعاتك وإعداداتك وسجلّك في ملف واحد، واستعده متى شئت. بياناتك تبقى على جهازك.'));
 const acts=el('div','navrow');
 const ex=el('button','btn outline','نسخ احتياطي');
 ex.onclick=()=>{const blob=new Blob([JSON.stringify({app:'sakeenah',version:1,data:S},null,1)],{type:'application/json'});
  const a=el('a');a.href=URL.createObjectURL(blob);a.download='sakeenah-backup-'+todayKey()+'.json';a.click();
  toast('تم حفظ النسخة الاحتياطية')};
 const im=el('button','btn outline','استعادة');
 im.onclick=()=>{const f=el('input');f.type='file';f.accept='application/json,.json';
  f.onchange=()=>{const file=f.files[0];if(!file)return;file.text().then(txt=>{
   try{const parsed=JSON.parse(txt);const data=parsed.data||parsed;
    if(!data||typeof data!=='object'||!('settings'in data))throw 0;
    S=Object.assign(structuredClone(DEF),data);
    S.settings=Object.assign(structuredClone(DEF.settings),S.settings||{});
    save();applySettings();toast('تمت الاستعادة');showTab('home')}
   catch(e){toast('الملف غير صالح، لم يتغير شيء')}})};
  f.click()};
 acts.append(ex,im);v.appendChild(acts);
 const wipe=el('button','btn outline full','مسح بياناتي');
 wipe.style.cssText='margin-top:10px;color:var(--gold);font-size:calc(16px*var(--fs))';
 wipe.onclick=()=>confirmBox('مسح بياناتي','سيُمسح كل شيء: المفضلة والمجموعات والسجل والإعدادات، ولا يمكن التراجع.','مسح كل شيء',()=>{
  localStorage.removeItem('sakeenah_v1');S=structuredClone(DEF);S.onboarded=true;save();applySettings();toast('مُسحت بياناتك');showTab('home')});
 v.appendChild(wipe);
 v.appendChild(sectionTitle('عن التطبيق'));
 const about=el('button','textbtn','عن سَكِينَة والمصادر');
 about.style.cssText='width:100%;justify-content:flex-start;min-height:52px;font-size:calc(17px*var(--fs))';
 about.onclick=()=>go(()=>vInfo('about'));v.appendChild(about);
 const priv=el('button','textbtn','سياسة الخصوصية');
 priv.style.cssText='width:100%;justify-content:flex-start;min-height:52px;font-size:calc(17px*var(--fs))';
 priv.onclick=()=>go(()=>vInfo('privacy'));v.appendChild(priv);
 v.appendChild(el('p','muted center','الإصدار '+ar('1.0.0')));
 render(v)}
function vInfo(kind){const pages={
 about:['عن سَكِينَة والمصادر',[
  ['سَكِينَة','رفيق قلبك في كل حين. أذكار الصباح والمساء والنوم وبعد الصلاة من حصن المسلم، أدعية من القرآن مرتبة حسب ما في قلبك، المصحف كاملاً، ومسبحة ترافقك — كل ذلك يعمل دون إنترنت وداخل جهازك.'],
  ['المصادر','الأذكار: حصن المسلم لسعيد بن علي بن وهف القحطاني (عبر مشروع Adhkar-json). القرآن الكريم: نص مصحف المدينة بالرسم العثماني (مشروع Tanzil، عبر alquran.cloud)، رواية حفص. تفسير الأدعية: التفسير الميسر، مجمع الملك فهد لطباعة المصحف الشريف. الخط: أميري.']]],
 privacy:['سياسة الخصوصية',[
  ['خصوصيتك','لا حسابات، لا تتبّع، لا إعلانات. لا يجمع التطبيق أي بيانات ولا يرسل شيئاً إلى أي خادم. مفضلتك ومجموعاتك وسجلّك وإعداداتك محفوظة على جهازك فقط، وأنت وحدك من يصدّرها أو يمسحها.']]]};
 const[title,sections]=pages[kind];const v=view(title,{back:true});
 const tp=el('div','textpage');
 sections.forEach(([h,p])=>{tp.appendChild(el('h4',null,esc(h)));tp.appendChild(el('p',null,esc(p)))});
 v.appendChild(tp);render(v)}

/* ---------- splash + onboarding ---------- */
function splash(done){
 if(location.hash.includes('nosplash'))return done();
 const s=el('div','splash');
 s.innerHTML='<div class="glow"></div><div class="col"><img alt="شعار سَكِينَة">'
  +'<div class="name">سَكِينَة</div><div class="tag">رفيق قلبك في كل حين</div></div>';
 s.querySelector('img').src=LOGO;
 document.body.appendChild(s);
 const wait=S.settings.reduceMotion?350:1400;
 setTimeout(()=>{s.classList.add('gone');done();setTimeout(()=>s.remove(),400)},wait)}
function onboarding(){const slides=[
 ['home','ذكر يومي بهدوء','أذكار الصباح والمساء والنوم وبعد الصلاة، بنصوص من حصن المسلم وعدّاد يرافقك.'],
 ['star','أدعية من القرآن','أدعية الأنبياء وأدعية القرآن بنصّها كما في المصحف، مع التفسير الميسر.'],
 ['favorite','طمأنينة للقلب','مواضيع مرتبة حسب ما تشعر به: الهم، الكرب، الدَّين، الصبر، المغفرة.'],
 ['search','القرآن والبحث دون إنترنت','المصحف كاملاً وبحث عربي محلي، كل ذلك داخل جوالك.'],
 ['dateRange','وردك الشخصي','مسبحة رقمية، مفضلة ومجموعات، وتذكيرات اختيارية. بياناتك تبقى على جهازك.']];
 let i=0;const o=el('div','onboard');const box=el('div','box');
 const skipRow=el('div','skiprow');
 const skip=el('button','skip','تخطّي');skipRow.appendChild(skip);box.appendChild(skipRow);
 const page=el('div','page');box.appendChild(page);
 const dots=el('div','dots');
 slides.forEach(()=>dots.appendChild(el('i')));box.appendChild(dots);
 const next=el('button','btn full','التالي');box.appendChild(next);
 function draw(){const[ic,title,body]=slides[i];
  page.innerHTML='<div class="circle">'+icon(ic)+'</div><h2>'+esc(title)+'</h2><p>'+esc(body)+'</p>';
  [...dots.children].forEach((d,j)=>d.classList.toggle('on',j===i));
  next.textContent=i===slides.length-1?'ابدأ':'التالي'}
 function finish(){S.onboarded=true;save();o.remove();showTab('home')}
 skip.onclick=finish;
 next.onclick=()=>{if(i<slides.length-1){i++;draw()}else finish()};
 o.appendChild(box);document.body.appendChild(o);draw()}

/* ---------- reminders while open ---------- */
const firedReminders={};
setInterval(()=>{const now=new Date();
 const hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
 Object.entries(S.settings.reminders).forEach(([k,r])=>{const key=todayKey()+k;
  if(r.on&&r.time===hm&&!firedReminders[key]){firedReminders[key]=1;
   const msg=REM_LABELS[k]+' — حان وقت وردك';toast(msg);vibrate([80,50,80]);
   if('Notification'in window&&Notification.permission==='granted')new Notification('سَكِينَة',{body:msg})}})},30000);

/* ---------- init ---------- */
document.querySelectorAll('#bottomnav button').forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
applySettings();
splash(()=>{if(!S.onboarded)onboarding();else showTab('home')});
