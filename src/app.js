'use strict';
/* سَكِينَة — إعادة التصميم حسب REDESIGN_SPEC.md (تعليمات إبراهيم 2026-12-11).
   المحتوى مضمّن حرفياً من أصول الـ APK الأصلي عبر build.py، والحفظ localStorage
   بمفتاح sakeenah_v1 متوافق مع النسخ السابقة. */
const CONTENT=__CONTENT__, QURAN=__QURAN__, THEMES=__THEMES__.themes, LOGO='__LOGO__';
const $=s=>document.querySelector(s), el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[+d]);

/* مجموعة واحدة من الأيقونات الخطية */
const ICONS={
 home:'<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle class="fill" cx="4.5" cy="6" r="1.3"/><circle class="fill" cx="4.5" cy="12" r="1.3"/><circle class="fill" cx="4.5" cy="18" r="1.3"/>',
 heart:'<path class="heartfill" d="M12 20.5C7 16.5 3.5 13.2 3.5 9.3 3.5 6.4 5.7 4.5 8.2 4.5c1.6 0 3 .8 3.8 2 .8-1.2 2.2-2 3.8-2 2.5 0 4.7 1.9 4.7 4.8 0 3.9-3.5 7.2-8.5 11.2z"/>',
 beads:'<circle cx="12" cy="10.5" r="7" stroke-width="3" stroke-dasharray="0.1 4.35"/><path d="M12 17.5v2.2"/><circle class="fill" cx="12" cy="21.3" r="1.4"/>',
 star:'<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
 settings:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
 back:'<path d="M4 12h15M13.5 5.5 20 12l-6.5 6.5"/>',
 check:'<path d="m4.5 12.5 5 5L19.5 7"/>',
 checkCircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle class="fill" cx="12" cy="8" r="1.2"/>',
 calendar:'<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
 edit:'<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="m13.5 7.5 3 3"/>',
 del:'<path d="M4.5 6.5h15M9.5 6V4h5v2M6.5 6.5l1 13.5h9l1-13.5M10 10.5v6M14 10.5v6"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',
 up:'<path d="m5 15 7-7 7 7"/>',
 down:'<path d="m5 9 7 7 7-7"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M18.8 5.2l-1.7 1.7M6.9 17.1l-1.7 1.7"/>',
 sunrise:'<path d="M6 18a6 6 0 0 1 12 0"/><path d="M12 5V2.8M5.6 8.6 4 7M18.4 8.6 20 7M3 21h18M7 21h10"/>',
 moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
 sleep:'<path d="M19.5 15A8 8 0 1 1 9 4.5a6.5 6.5 0 0 0 10.5 10.5z"/><path d="m18.5 3 .6 1.6L20.7 5.2l-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z"/>',
 prayer:'<path d="M5 21v-5.5a7 7 0 0 1 14 0V21"/><path d="M3 21h18"/><path d="M12 8.5V5"/><path d="M14.2 3.2a2.4 2.4 0 1 1-3-2.9 2 2 0 1 0 3 2.9z"/>',
 copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
 share:'<path d="M12 15V4M7.5 8 12 3.5 16.5 8"/><path d="M5 13v7h14v-7"/>',
 card:'<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="9" cy="9" r="1.8"/><path d="m4 17 5-4 3.5 3L16 13l4 3.5"/>',
 folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8A2 2 0 0 1 21 9.5v8A2 2 0 0 1 19 19.5H5a2 2 0 0 1-2-2z"/>',
 bookmark:'<path d="M6.5 3.5h11V21L12 16.5 6.5 21z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 minus:'<path d="M5 12h14"/>',
 eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
 book:'<path d="M12 6c-1.8-1.6-4.2-2.2-7-2.2v15c2.8 0 5.2.6 7 2.2 1.8-1.6 4.2-2.2 7-2.2v-15c-2.8 0-5.2.6-7 2.2z"/><path d="M12 6v15"/>',
 sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="m19 15.5.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
 leaf:'<path d="M5 19C5 10 11 4.5 20 4c.5 9-5 15-14 15"/><path d="M5 19c2-5 6-9 10.5-11.5"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
 anchor:'<circle cx="12" cy="5" r="2.2"/><path d="M12 7.2V21M5 13.5c0 4.5 3.2 7.5 7 7.5s7-3 7-7.5M5 13.5 3.2 11M5 13.5l2.8-1.6M19 13.5l1.8-2.5M19 13.5l-2.8-1.6"/>',
 undo:'<path d="M8.5 5.5 4 10l4.5 4.5"/><path d="M4 10h9a6 6 0 0 1 0 12h-3"/>',
 index:'<path d="M8 5h13M8 12h13M8 19h13"/><path d="M3.5 5h.01M3.5 12h.01M3.5 19h.01" stroke-width="2.6"/>'};
const icon=(n,cls)=>'<svg class="ic '+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true">'+ICONS[n]+'</svg>';
const ORNAMENT='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12"/><rect x="6" y="6" width="12" height="12" transform="rotate(45 12 12)"/><circle cx="12" cy="12" r="1.6"/></svg>';
const ornament=()=>el('div','ornament',ORNAMENT);
const watermark=()=>el('div','watermark',
 '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="22" y="22" width="56" height="56"/><rect x="22" y="22" width="56" height="56" transform="rotate(45 50 50)"/><circle cx="50" cy="50" r="16"/><circle cx="50" cy="50" r="4"/></svg>');

/* مشهد طبيعي مرسوم: هلال فوق ماء وانعكاس ذهبي خافت وقوس رفيع */
function sceneSVG(full){
 const uid='g'+Math.random().toString(36).slice(2,8);
 const H=full?900:300, mx=full?88:62, my=full?168:56, mr=full?40:25;
 const stars=(full?[[210,90,2],[300,150,1.6],[370,80,2.2],[160,230,1.5],[340,260,1.7],[250,320,1.3],[90,360,1.4]]
  :[[150,40,1.8],[230,70,1.4],[320,36,2],[390,80,1.5],[190,120,1.2]])
  .map(([x,y,r])=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#F3EBD8" opacity=".7"/>').join('');
 const reflY=full?660:196;
 const refl=[0,1,2,3].map(i=>'<rect x="'+(mx-16-i*5)+'" y="'+(reflY+i*22)+'" width="'+(32+i*10)+'" height="3" rx="1.5" fill="#E9C684" opacity="'+(0.5-i*0.1)+'"/>').join('');
 const waveY=full?640:210;
 const waves=[0,1,2].map(i=>'<path d="M0 '+(waveY+i*40)+' Q 110 '+(waveY-12+i*40)+' 215 '+(waveY+i*40)+' T 432 '+(waveY+i*40)+'" fill="none" stroke="#E9C684" stroke-width="1.1" opacity="'+(0.16-i*0.04)+'"/>').join('');
 const crescent='<path d="M '+(mx+mr)+' '+(my-mr*0.25)+' A '+mr+' '+mr+' 0 1 0 '+(mx+mr)+' '+(my+mr*0.95)
  +' A '+(mr*0.8)+' '+(mr*0.8)+' 0 1 1 '+(mx+mr)+' '+(my-mr*0.25)+' Z" fill="#F1E7C8"/>';
 return '<svg class="scene-bg" viewBox="0 0 432 '+H+'" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
 +'<defs><linearGradient id="'+uid+'" x1="0" y1="0" x2="0" y2="1">'
 +'<stop offset="0" stop-color="#0B1E24"/><stop offset=".55" stop-color="#10272C"/><stop offset="1" stop-color="#17424A"/></linearGradient></defs>'
 +'<rect width="432" height="'+H+'" fill="url(#'+uid+')"/>'+stars+crescent
 +'<path d="M26 '+H+' V'+(full?210:120)+' a190 190 0 0 1 380 0 V'+H+'" fill="none" stroke="#E9C684" stroke-width="1.3" opacity=".45"/>'
 +waves+refl
 +'<path d="M0 '+H+' L0 '+(H-52)+' Q120 '+(H-84)+' 240 '+(H-56)+' T432 '+(H-66)+' V'+H+'Z" fill="#0A1B20" opacity=".5"/></svg>'}

const byId={}; CONTENT.forEach(i=>byId[i.id]=i);
const cats=new Map(); CONTENT.forEach(i=>{if(!cats.has(i.c))cats.set(i.c,{c:i.c,ct:i.ct,items:[]});cats.get(i.c).items.push(i)});
cats.forEach(c=>c.items.sort((a,b)=>a.o-b.o));
const hisnCats=[...cats.values()].filter(c=>c.c!==1000).sort((a,b)=>a.c-b.c);
const duaItems=cats.get(1000).items;
const prophetDuas=duaItems.filter(i=>/عليه السلام|عليهما السلام/.test(i.t||''));
const todayKey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function norm(s){return String(s||'').replace(/[ً-ٰٟـ]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[﴿﴾()«».,،؛:!?؟\-–—*]/g,' ').replace(/\s+/g,' ').trim().toLowerCase()}
CONTENT.forEach(i=>i._n=norm((i.t||'')+' '+i.ct+' '+i.x));
QURAN.forEach(s=>{s._n=norm(s.name);s._an=s.a.map(norm)});
THEMES.forEach(t=>t._n=norm(t.title));

const DEF={onboarded:false,favs:[],collections:[],recents:[],sessions:{},lastReader:null,
 tasbeeh:{preset:'سبحان الله',counts:{},targets:{},today:{date:'',total:0},history:{}},
 daily:{},bookmark:null,favAyahs:[],searchHistory:[],
 settings:{appearance:'system',palette:'emerald',contrast:false,fontScale:1,reduceMotion:false,
  vibrate:true,silent:false,readerExtra:0,quranSize:26,
  reminders:{morning:{on:false,time:'06:00'},evening:{on:false,time:'17:00'},sleep:{on:false,time:'22:00'},prayer:{on:false,time:'13:00'}}}};
let S; try{S=Object.assign(structuredClone(DEF),JSON.parse(localStorage.getItem('sakeenah_v1')||'{}'))}catch(e){S=structuredClone(DEF)}
S.settings=Object.assign(structuredClone(DEF.settings),S.settings||{});
S.settings.reminders=Object.assign(structuredClone(DEF.settings.reminders),S.settings.reminders||{});
S.tasbeeh=Object.assign(structuredClone(DEF.tasbeeh),S.tasbeeh||{});
S.tasbeeh.history=S.tasbeeh.history||{};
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

/* ---------- تنقّل ---------- */
let stack=[],currentTab='home';
function render(view,tab){document.body.classList.remove('quiet');const app=$('#app');app.innerHTML='';app.appendChild(view);window.scrollTo(0,0);
 if(tab){currentTab=tab;document.querySelectorAll('#bottomnav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab))}}
function go(fn){stack.push(fn);fn()}
function back(){stack.pop();const prev=stack[stack.length-1];if(prev)prev();else showTab(currentTab)}
function showTab(tab){stack=[];({home:vHome,azkar:vAzkar,comfort:vComfort,tasbeeh:vTasbeeh,library:vLibrary}[tab]||vHome)()}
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
function indexRow(title,preview,onclick,tagText,countText){const b=el('button','irow');const g=el('div','grow');
 g.appendChild(el('div','rt',esc(title)));
 if(preview)g.appendChild(el('div','rp',esc(preview)));
 b.appendChild(g);
 if(tagText)b.appendChild(el('span','tag',esc(tagText)));
 if(countText)b.appendChild(el('span','cnt',esc(countText)));
 b.onclick=onclick;return b}
function itemTag(item){return item.k==='dua'?'دعاء قرآني':'ذكر'}
function itemRow(item,preview){return indexRow(item.t||item.ct,preview||item.x,()=>go(()=>vDetail(item.id)),itemTag(item))}
function sectionTitle(t,sub){const h=el('h2','sec',esc(t));if(sub)h.appendChild(el('span','sub',esc(sub)));return h}
function searchField(placeholder,support){const w=el('div','fieldwrap');
 w.appendChild(el('span','fic',icon('search')));
 const inp=el('input','field');inp.placeholder=placeholder;inp.type='search';w.appendChild(inp);
 if(support)w.appendChild(el('div','support',esc(support)));
 return{w,inp}}
function emptyState(iconName,title,text){const e=el('div','empty',icon(iconName));
 e.appendChild(el('div','et',esc(title)));
 if(text)e.appendChild(el('p',null,esc(text)));return e}
function addRecent(id){S.recents=[id,...S.recents.filter(x=>x!==id)].slice(0,30);save()}
function isFav(id){return S.favs.includes(id)}
function toggleFav(id){S.favs=isFav(id)?S.favs.filter(x=>x!==id):[id,...S.favs];save();toast(isFav(id)?'أُضيف إلى المفضلة':'أُزيل من المفضلة')}
function favBtn(item,refresh){return iconBtn('heart','المفضلة',
 ()=>{toggleFav(item.id);refresh&&refresh()},isFav(item.id)?'fav-on':'')}
function dailyRec(){const k=todayKey();if(!S.daily[k])S.daily[k]={morning:false,evening:false,sleep:false,prayer:false,count:0};return S.daily[k]}
const SLOTS=[['morning','أذكار الصباح',1,'sunrise'],['evening','أذكار المساء',1,'moon'],
 ['sleep','أذكار النوم',2,'sleep'],['prayer','أذكار بعد الصلاة',27,'prayer']];

/* ---------- نوافذ منبثقة ---------- */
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
 const inp=el('input','field');inp.style.padding='14px 20px';inp.placeholder=label;inp.value=initial||'';b.appendChild(inp);
 dlgActions(b,[['إلغاء',close],['حفظ',()=>{const v=inp.value.trim();if(v){close();onOk(v)}}]]);
 setTimeout(()=>inp.focus(),60)})}
function collectionDialog(itemId){modal('إضافة إلى مجموعة',(b,close)=>{
 if(!S.collections.length)b.appendChild(el('p','muted','لا مجموعات بعد، أنشئ أول مجموعة.'));
 const idx=el('div','index');b.appendChild(idx);
 S.collections.forEach(c=>{const has=c.items.includes(itemId);
  idx.appendChild(indexRow(c.name,ar(c.items.length)+' عنصر'+(has?' — فيها ✓':''),()=>{
   if(has)c.items=c.items.filter(x=>x!==itemId);else c.items.push(itemId);
   save();close();toast(has?'أُزيل من المجموعة':'أُضيف إلى «'+c.name+'»')}))});
 const nb=el('button','btn full','مجموعة جديدة');
 nb.onclick=()=>{close();promptBox('مجموعة جديدة','اسم المجموعة','',name=>{
  S.collections.push({id:'c'+Date.now(),name,items:[itemId]});save();toast('أُنشئت المجموعة وأُضيف الذكر')})};
 b.appendChild(nb)})}

/* ---------- بطاقة المشاركة: ليل / عاج / زمردي ---------- */
const CARD_STYLES=[['ليل','#10272C','#17424A','#F3EBD8','#E9C684'],
 ['عاج','#F8F3E8','#EFE3C8','#182F2E','#8A632D'],
 ['زمردي','#24574E','#173B34','#F8F3E8','#E9C684']];
function wrapText(ctx,text,maxW){const words=text.split(/\s+/);const lines=[];let line='';
 for(const w of words){const test=line?line+' '+w:w;
  if(ctx.measureText(test).width>maxW&&line){lines.push(line);line=w}else line=test}
 if(line)lines.push(line);return lines}
function shareCard(item){
 let styleIdx=2;
 modal('بطاقة للمشاركة',(b,close)=>{
  const pills=el('div','pills');pills.style.justifyContent='center';b.appendChild(pills);
  const im=el('img','shareimg');im.alt='معاينة بطاقة المشاركة';b.appendChild(im);
  const r=el('div','share-actions');b.appendChild(r);
  const dl=el('a','btn outline','تنزيل البطاقة');dl.download='sakeenah-card.png';
  const sh=el('button','btn','مشاركة');r.append(dl,sh);
  let blob=null;
  function drawPills(){pills.innerHTML='';CARD_STYLES.forEach(([name],i)=>{
   const p=el('button','pill'+(i===styleIdx?' on':''),esc(name));
   p.onclick=()=>{styleIdx=i;drawPills();draw()};pills.appendChild(p)})}
  function draw(){const[,g0,g1,fg,accent]=CARD_STYLES[styleIdx];
   const meas=document.createElement('canvas').getContext('2d');
   const fam=item.k==='dua'?"'Amiri Quran',serif":"'Noto Naskh Arabic',serif";
   let size=62,lines;
   while(true){meas.font=size+'px '+fam;lines=wrapText(meas,item.x,830);
    if(lines.length*size*1.55<=980||size<=30)break;size-=3}
   const textH=lines.length*size*1.55;
   const sub=item.r||item.ct||'';
   meas.font='700 34px "Noto Sans Arabic",sans-serif';
   const subLines=sub?wrapText(meas,sub,830):[];
   const subH=subLines.length*34*1.5;
   const H=Math.max(1350,textH+330+subH+320);
   const cv=document.createElement('canvas');cv.width=1080;cv.height=H;
   const x=cv.getContext('2d');
   const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,g0);g.addColorStop(1,g1);
   x.fillStyle=g;x.fillRect(0,0,1080,H);
   x.strokeStyle=accent;x.globalAlpha=.85;x.lineWidth=3;
   x.beginPath();x.roundRect(42,42,996,H-84,36);x.stroke();
   x.globalAlpha=.5;x.lineWidth=1.4;
   x.beginPath();x.roundRect(60,60,960,H-120,28);x.stroke();x.globalAlpha=1;
   x.strokeStyle=accent;x.lineWidth=2.2;x.save();x.translate(540,150);
   x.strokeRect(-26,-26,52,52);x.rotate(Math.PI/4);x.strokeRect(-26,-26,52,52);x.restore();
   x.fillStyle=accent;x.beginPath();x.arc(540,150,5,0,7);x.fill();
   x.strokeStyle=accent;x.globalAlpha=.55;x.lineWidth=1.6;
   x.beginPath();x.moveTo(300,150);x.lineTo(478,150);x.moveTo(602,150);x.lineTo(780,150);x.stroke();
   x.globalAlpha=1;
   const img=new Image();
   img.onload=()=>{x.save();x.beginPath();x.roundRect(492,196,96,96,22);x.clip();
    x.drawImage(img,492,196,96,96);x.restore();finish()};
   img.onerror=finish;img.src=LOGO;
   function finish(){x.fillStyle=fg;x.textAlign='center';x.direction='rtl';
    x.font=size+'px '+fam;
    lines.forEach((l,i)=>x.fillText(l,540,380+size+i*size*1.55));
    x.fillStyle=accent;x.font='700 34px "Noto Sans Arabic",sans-serif';
    subLines.forEach((l,i)=>x.fillText(l,540,380+textH+66+34+i*34*1.5));
    x.strokeStyle=accent;x.globalAlpha=.55;x.lineWidth=1.6;
    x.beginPath();x.moveTo(390,H-168);x.lineTo(690,H-168);x.stroke();x.globalAlpha=1;
    x.font='700 46px "Noto Naskh Arabic",serif';
    x.fillText('سَكِينَة',540,H-104);
    x.font='400 28px "Noto Sans Arabic",sans-serif';
    x.fillText('رفيق قلبك في كل حين',540,H-58);
    cv.toBlob(bl=>{blob=bl;const url=URL.createObjectURL(bl);
     im.src=url;dl.href=url},'image/png')}}
  sh.onclick=async()=>{if(!blob)return;
   const f=new File([blob],'sakeenah-card.png',{type:'image/png'});
   if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){}}
   else toast('المشاركة المباشرة غير متاحة هنا، نزّل البطاقة')};
  drawPills();draw()})}

/* ---------- تواريخ / تحية ---------- */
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

/* ---------- 02 الرئيسية ---------- */
function windowBtn(key,label,cat,ic){const d=dailyRec();
 const b=el('button','window',icon(ic)+'<span class="wt">'+esc(label.replace('أذكار ',''))+'</span>');
 b.setAttribute('aria-label',label);
 if(d[key])b.appendChild(el('span','done',icon('checkCircle')));
 b.onclick=()=>go(()=>vReader(cat));return b}
function vHome(){const v=el('div','view');
 const head=el('div','homehead');
 head.appendChild(el('div','brand','سَكِينَة<small>رفيق قلبك في كل حين</small>'));
 head.appendChild(iconBtn('search','بحث',()=>go(vSearch)));
 head.appendChild(iconBtn('settings','الإعدادات',()=>go(vSettings)));
 v.appendChild(head);
 v.appendChild(el('div','greet',esc(greeting())));
 v.appendChild(el('div','dates',esc(gregText())+' &nbsp;·&nbsp; <span class="hijri">'+esc(hijriText())+'</span>'));
 const d=dailyRec();const done=SLOTS.filter(s=>d[s[0]]).length;
 const nextSlot=SLOTS.find(s=>!d[s[0]]);
 const wc=el('div','scene scene-card wird-scene');wc.innerHTML=sceneSVG();
 const win=el('div','scene-in');
 win.appendChild(el('div','wtitle','وردك اليوم'));
 win.appendChild(el('div','wcount',ar(done)+' من '+ar(4)));
 const pr=el('div','progress tall');const pi=el('i');pi.style.width=(done/4*100)+'%';
 pr.appendChild(pi);win.appendChild(pr);
 win.appendChild(el('p','wmsg',done===4?'ما شاء الله، أتممت أذكار اليوم.':'خطوة هادئة كل مرة، وما تيسّر منها فهو خير.'));
 const cta=el('button','btn goldbtn',done===4?'وردي اليومي':(done===0?'ابدأ الورد':'تابع الورد'));
 cta.onclick=()=>done===4?go(vWird):go(()=>vReader(nextSlot[2]));
 win.appendChild(cta);
 const wl=el('button','textbtn','عرض وردي اليومي');wl.style.color='#E9C684';wl.style.display='flex';wl.style.margin='6px auto 0';
 wl.onclick=()=>go(vWird);win.appendChild(wl);
 wc.appendChild(win);v.appendChild(wc);
 const wins=el('div','windows');
 SLOTS.forEach(([k,label,cat,ic])=>wins.appendChild(windowBtn(k,label,cat,ic)));
 v.appendChild(wins);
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
 v.appendChild(sectionTitle('دعاء اليوم من القرآن'));
 const uc=sakCard(()=>go(()=>vDetail(dua.id)));
 uc.appendChild(el('div','dailydua',esc(dua.x)));
 uc.appendChild(el('div','dailyref',esc((dua.t?dua.t+' • ':'')+(dua.r||''))));v.appendChild(uc);
 v.appendChild(sectionTitle('ذكر اليوم'));
 const dc=sakCard(()=>go(()=>vReader(dhikr.c)));
 dc.appendChild(el('div','dailytext',esc(dhikr.x)));
 dc.appendChild(el('div','dailyref',esc(dhikr.ct)));v.appendChild(dc);
 const duaT=duaItems[(doy+7)%duaItems.length];
 if(duaT.tf){v.appendChild(sectionTitle('تأمّل اليوم'));
  const tc=sakCard(()=>go(()=>vDetail(duaT.id)));
  tc.appendChild(el('div','tafsirtext',esc(duaT.tf)));
  tc.appendChild(el('div','dailyref','التفسير الميسر • '+esc(duaT.r||'')));v.appendChild(tc)}
 v.appendChild(sectionTitle('اختصارات'));
 const sc=el('div','shortcuts');
 [['beads','المسبحة',()=>showTab('tasbeeh')],
  ['heart','المفضلة',()=>{libFilter='favs';showTab('library')}],
  ['book','المصحف',()=>go(vQuran)]].forEach(([ic,label,fn])=>{
   const b=el('button','paper',icon(ic)+'<span>'+esc(label)+'</span>');b.onclick=fn;sc.appendChild(b)});
 v.appendChild(sc);
 v.appendChild(sectionTitle('ماذا يشغل قلبك؟'));
 const chipIds=['hamm','karb','dayn','sabr','maghfira','rizq','dhuriya','najat'];
 const chips=el('div','themechips');
 THEMES.filter(t=>chipIds.includes(t.id)).forEach(t=>{
  const p=el('button','pill',esc(t.title));
  p.onclick=()=>go(()=>vTheme(t.id));chips.appendChild(p)});
 v.appendChild(chips);
 const all=el('div','allthemes');
 const ab=el('button','textbtn','كل المواضيع');ab.onclick=()=>showTab('comfort');
 all.appendChild(ab);v.appendChild(all);
 render(v,'home')}

/* ---------- 15 وردي اليومي ---------- */
function vWird(){const v=view('وردي اليومي',{back:true});
 const d=dailyRec();const done=SLOTS.filter(s=>d[s[0]]).length;
 const c=card();
 const wh=el('div','wirdhead');wh.appendChild(el('h3',null,'تقدّم اليوم'));
 wh.appendChild(el('span','count',ar(done)+' من '+ar(4)));c.appendChild(wh);
 const pr=el('div','progress tall onpaper');pr.style.margin='10px 0 6px';
 const pi=el('i');pi.style.width=(done/4*100)+'%';pr.appendChild(pi);c.appendChild(pr);
 SLOTS.forEach(([k,label,cat,ic])=>{const r=el('div','station');
  r.appendChild(el('span','sic',icon(ic)));
  r.appendChild(el('span','lab',esc(label)));
  if(d[k]){r.appendChild(el('span','state',icon('check')+'تمّ'));
   const again=el('button','textbtn','إعادة');again.onclick=()=>go(()=>vReader(cat));r.appendChild(again)}
  else{const b=el('button','btn','ابدأ');b.style.minHeight='48px';b.style.padding='0 26px';
   b.onclick=()=>go(()=>vReader(cat));r.appendChild(b)}
  c.appendChild(r)});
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

/* ---------- 03 الأذكار ---------- */
function vAzkar(){const v=view('الأذكار',{actions:[iconBtn('search','بحث',()=>go(vSearch))]});
 const{w,inp}=searchField('ابحث في أبواب الأذكار');v.appendChild(w);
 v.appendChild(sectionTitle('الأذكار اليومية'));
 const wins=el('div','windows');
 SLOTS.forEach(([k,label,cat,ic])=>wins.appendChild(windowBtn(k,label,cat,ic)));
 v.appendChild(wins);
 v.appendChild(sectionTitle('فهرس الأبواب','من حصن المسلم'));
 const list=el('div');v.appendChild(list);
 function draw(q){list.innerHTML='';const nq=norm(q);
  const idx=el('div','index');
  hisnCats.filter(c=>!nq||norm(c.ct).includes(nq)).forEach(c=>{
   idx.appendChild(indexRow(c.ct,null,()=>go(()=>vReader(c.c)),null,ar(c.items.length)+' ذكر'))});
  if(!nq||norm('أدعية من القرآن').includes(nq))
   idx.appendChild(indexRow('أدعية من القرآن',null,()=>go(()=>vReader(1000)),null,ar(duaItems.length)+' دعاء'));
  if(!nq||norm('أدعية الأنبياء').includes(nq))
   idx.appendChild(indexRow('أدعية الأنبياء عليهم السلام',null,()=>go(()=>vItemList('أدعية الأنبياء',prophetDuas)),null,ar(prophetDuas.length)+' دعاء'));
  if(idx.children.length)list.appendChild(idx);
  else list.appendChild(emptyState('search','لا باب بهذا الاسم','جرّب كلمة أخرى من اسم الباب.'))}
 draw('');inp.oninput=()=>draw(inp.value);
 render(v,'azkar')}

/* ---------- 04 طمأنينة / 14 موضوع ---------- */
const THEME_ICONS={sabr:'anchor',rahma:'heart',maghfira:'sparkle',hidaya:'compass',
 hamm:'moon',karb:'sunrise',dayn:'leaf',rizq:'sun',dhuriya:'home',thabat:'compass',
 nasr:'star',najat:'leaf',qalb:'heart',dunya:'moon',ghadab:'eye',marad:'sparkle'};
const THEME_TINTS=['#EAF0E6','#F3EBD8','#E6EFEA','#F5E9E2','#E9EDF2','#F1EAD9'];
function themeCounts(t){const parts=[];
 if(t.duas.length)parts.push(ar(t.duas.length)+' أدعية من القرآن');
 if(t.cats.length)parts.push(ar(t.cats.length)+' أبواب من حصن المسلم');
 return parts.join(' • ')}
function vComfort(){const v=el('div','view');
 const head=el('div','scene comfort-head');head.innerHTML=sceneSVG();
 const hin=el('div','scene-in');
 hin.appendChild(el('h2',null,'ماذا يشغل قلبك؟'));
 hin.appendChild(el('p',null,'أدعية وأذكار مرتبة حسب ما في قلبك. اختر ما يناسبك.'));
 head.appendChild(hin);v.appendChild(head);
 const doy=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/864e5);
 const featured=THEMES[doy%THEMES.length];
 const fb=el('button','scene featured');fb.innerHTML=sceneSVG();
 const fin=el('div','scene-in');
 fin.innerHTML=icon(THEME_ICONS[featured.id]||'heart','tic')
  +'<div class="ft">'+esc(featured.title)+'</div>'
  +'<div class="fs">'+esc(themeCounts(featured))+'</div>';
 fb.appendChild(fin);fb.onclick=()=>go(()=>vTheme(featured.id));v.appendChild(fb);
 const grid=el('div','themegrid');
 THEMES.filter(t=>t.id!==featured.id).forEach((t,i)=>{
  const b=el('button','themecell');
  if(document.documentElement.dataset.mode!=='dark')b.style.background=THEME_TINTS[i%THEME_TINTS.length];
  else b.style.background='var(--paper)';
  b.innerHTML=icon(THEME_ICONS[t.id]||'heart','tic')
   +'<div class="tt">'+esc(t.title)+'</div><div class="ts">'+esc(themeCounts(t))+'</div>';
  b.onclick=()=>go(()=>vTheme(t.id));grid.appendChild(b)});
 v.appendChild(grid);
 v.appendChild(sectionTitle('من القرآن الكريم'));
 const idx=el('div','index');
 idx.appendChild(indexRow('أدعية الأنبياء عليهم السلام',null,
  ()=>go(()=>vItemList('أدعية الأنبياء',prophetDuas)),'دعاء قرآني',ar(prophetDuas.length)));
 idx.appendChild(indexRow('كل أدعية القرآن',null,()=>go(()=>vReader(1000)),'دعاء قرآني',ar(duaItems.length)));
 v.appendChild(idx);
 render(v,'comfort')}
function vTheme(id){const t=THEMES.find(x=>x.id===id);const v=el('div','view');
 const head=el('div','scene theme-hero');head.innerHTML=sceneSVG();
 const hin=el('div','scene-in');
 const backBtn=iconBtn('back','رجوع',back);backBtn.style.color='#F3EBD8';
 backBtn.style.position='absolute';backBtn.style.top='6px';backBtn.style.insetInlineStart='6px';
 hin.appendChild(backBtn);
 hin.insertAdjacentHTML('beforeend',icon(THEME_ICONS[t.id]||'heart','tic')
  +'<h2>'+esc(t.title)+'</h2>');
 head.appendChild(hin);v.appendChild(head);
 if(t.duas.length){v.appendChild(sectionTitle('من القرآن الكريم'));
  t.duas.forEach(did=>{const item=byId[did];if(!item)return;
   const b=sakCard(()=>go(()=>vDetail(item.id)));b.classList.add('duacard');
   b.appendChild(el('div','dt',esc(item.t||item.ct)));
   b.appendChild(el('div','dx',esc(item.x)));
   if(item.r)b.appendChild(el('div','dr',esc(item.r)));
   v.appendChild(b)})}
 if(t.cats.length){v.appendChild(sectionTitle('من حصن المسلم'));
  const idx=el('div','index');
  t.cats.forEach(c=>{if(cats.has(c))
   idx.appendChild(indexRow(cats.get(c).ct,null,()=>go(()=>vReader(c)),'باب',ar(cats.get(c).items.length)+' ذكر'))});
  v.appendChild(idx)}
 render(v)}

/* ---------- 06-08 مكتبتي ---------- */
let libFilter='favs';
const LIB_COVERS={favs:['ivory','المفضّلة','ما حفظته بقلبك من الأذكار والأدعية'],
 cols:['rose','مجموعاتي','مجموعات تنظم بها ما تحب، مثل: أدعيتي في الصباح'],
 recent:['green','الأخيرة','سجلّ قراءتك، الأحدث أولاً']};
function vLibrary(){const v=view('مكتبتي',{actions:[iconBtn('settings','الإعدادات',()=>go(vSettings))]});
 const[cls,title,sub]=LIB_COVERS[libFilter];
 const cover=el('div','cover '+cls);cover.appendChild(watermark());
 cover.appendChild(el('h2',null,esc(title)));
 cover.appendChild(el('p',null,esc(sub)));v.appendChild(cover);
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
   if(favs.length){const idx=el('div','index');
    favs.forEach(i=>idx.appendChild(itemRow(i)));body.appendChild(idx)}
   else body.appendChild(emptyState('heart','لم تضف شيئاً إلى المفضلة بعد',
    'اضغط على القلب في أي ذكر أو دعاء أو آية.'));
  }else if(libFilter==='cols'){
   const nb=el('button','btn full',icon('plus')+'مجموعة جديدة');nb.style.marginBottom='14px';
   nb.onclick=()=>promptBox('مجموعة جديدة','اسم المجموعة','',name=>{
    S.collections.push({id:'c'+Date.now(),name,items:[]});save();draw(inp.value)});
   body.appendChild(nb);
   const cols=S.collections.filter(c=>!nq||norm(c.name).includes(nq));
   if(cols.length){const idx=el('div','index');
    cols.forEach(c=>idx.appendChild(indexRow(c.name,null,()=>go(()=>vCollection(c.id)),
     'مجموعة',ar(c.items.length)+' عنصر')));
    body.appendChild(idx)}
   else body.appendChild(emptyState('folder','لا مجموعات بعد',
    'أنشئ مجموعتك الأولى لتنظيم ما تحب.'));
  }else{
   const rec=S.recents.map(id=>byId[id]).filter(match);
   if(rec.length){const idx=el('div','index');
    rec.slice(0,30).forEach(i=>idx.appendChild(itemRow(i)));body.appendChild(idx)}
   else body.appendChild(emptyState('clock','لا سجلّ قراءة بعد','ما اطّلعت عليه سيظهر هنا.'));
  }}
 draw('');inp.oninput=()=>draw(inp.value);
 render(v,'library')}
function vCollection(id){const c=S.collections.find(x=>x.id===id);if(!c)return showTab('library');
 const v=view(c.name,{back:true,actions:[
  iconBtn('edit','إعادة تسمية',()=>promptBox('إعادة تسمية','اسم المجموعة',c.name,n=>{c.name=n;save();vCollection(id)})),
  iconBtn('del','حذف المجموعة',()=>confirmBox('حذف المجموعة','سيُحذف «'+c.name+'» نهائياً، والأذكار نفسها تبقى في التطبيق.','حذف',
   ()=>{S.collections=S.collections.filter(x=>x.id!==id);save();back()}))]});
 if(c.items.length){const rd=el('button','btn full','قراءة المجموعة');rd.style.marginBottom='14px';
  rd.onclick=()=>go(()=>vReaderList(c.name,c.items.map(i=>byId[i]).filter(Boolean),'col:'+id));
  v.appendChild(rd)}
 if(!c.items.length)v.appendChild(emptyState('folder','المجموعة فارغة',
  'أضف إليها من زر «إلى مجموعة» في صفحة أي ذكر أو دعاء.'));
 else{const idx=el('div','index');
  c.items.forEach((iid,idx2)=>{const item=byId[iid];if(!item)return;
   const r=itemRow(item);
   const mk=(name,label,fn)=>iconBtn(name,label,e=>{e.stopPropagation();fn()},'mini');
   r.append(
    mk('up','تقديم',()=>{if(idx2>0){[c.items[idx2-1],c.items[idx2]]=[c.items[idx2],c.items[idx2-1]];save();vCollection(id)}}),
    mk('down','تأخير',()=>{if(idx2<c.items.length-1){[c.items[idx2+1],c.items[idx2]]=[c.items[idx2],c.items[idx2+1]];save();vCollection(id)}}),
    mk('close','إزالة من المجموعة',()=>{c.items.splice(idx2,1);save();vCollection(id)}));
   idx.appendChild(r)});
  v.appendChild(idx)}
 render(v)}

/* ---------- 05 المسبحة / 16 سجلّها ---------- */
const PHRASES=['سبحان الله','الحمد لله','لا إله إلا الله','الله أكبر','سبحان الله وبحمده','سبحان الله العظيم','لا حول ولا قوة إلا بالله','أستغفر الله','اللهم صلِّ وسلِّم على نبينا محمد'];
const PRESCRIBED={'سبحان الله':33,'الحمد لله':33,'الله أكبر':33,'سبحان الله وبحمده':100};
function switchRow(label,value,onToggle,sub){const r=el('div','switchrow');
 const lab=el('span','lab',esc(label));if(sub)lab.appendChild(el('small',null,esc(sub)));
 r.appendChild(lab);
 const sw=el('button','switch'+(value?' on':''),'<i></i>');
 sw.setAttribute('aria-label',label);sw.setAttribute('aria-checked',value?'true':'false');
 sw.onclick=()=>onToggle(!value);r.appendChild(sw);return r}
function tasbeehToday(){const T=S.tasbeeh;
 if(T.today.date!==todayKey()){T.today={date:todayKey(),total:0};save()}
 return T}
function vTasbeeh(){const T=tasbeehToday();
 const v=el('div','view');const wrap=el('div','tasbeeh-view');v.appendChild(wrap);
 wrap.appendChild(topbar('المسبحة',{actions:[iconBtn('calendar','سجل المسبحة',()=>go(vTasbeehLog))]}));
 const prow=el('div','phrase-row');
 PHRASES.forEach(p=>{const b=el('button','pill'+(T.preset===p?' on':''),esc(p));
  b.onclick=()=>{T.preset=p;save();vTasbeeh()};prow.appendChild(b)});
 wrap.appendChild(prow);
 const count=T.counts[T.preset]||0;
 const prescribed=PRESCRIBED[T.preset]||0;
 const target=T.targets[T.preset]??prescribed;
 const modes=el('div','modes');
 const m1=el('button',prescribed&&target===prescribed?'on':'','عدد مشروع');
 m1.onclick=()=>{if(prescribed){T.targets[T.preset]=prescribed;save();vTasbeeh()}
  else toast('لا عدد مشروع محدد لهذه العبارة في حصن المسلم')};
 const m2=el('button',target&&target!==prescribed?'on':'','هدف شخصي');
 m2.onclick=()=>modal('هدف شخصي',(b,close)=>{
  b.appendChild(el('p','muted','اكتب العدد الذي تريده. اتركه 0 للعدّ الحر.'));
  const inp=el('input','field');inp.style.padding='14px 20px';inp.type='number';inp.min='0';inp.value=target||0;
  inp.style.marginTop='12px';b.appendChild(inp);
  dlgActions(b,[['إلغاء',close],['حفظ',()=>{
   T.targets[T.preset]=Math.max(0,parseInt(inp.value)||0);save();close();vTasbeeh()}]])});
 const m3=el('button',!target?'on':'','عدّ حر');
 m3.onclick=()=>{T.targets[T.preset]=0;save();vTasbeeh()};
 modes.append(m1,m2,m3);wrap.appendChild(modes);
 const info=prescribed&&target===prescribed?'عدد مشروع من حصن المسلم: '+ar(prescribed)
  :target?'هدفك الشخصي: '+ar(target)+' (ليس عدداً مشروعاً)':'عدّ حر دون هدف';
 wrap.appendChild(el('div','tasbeeh-info',esc(info)));
 const done=target>0&&count>=target;
 const beadN=target>0&&target<=100?target:33;
 const lit=target>0?Math.round(Math.min(1,count/target)*beadN):(count%beadN);
 const bw=el('div','bead-wrap');
 const ring=el('button','bead-ring');
 ring.setAttribute('aria-label','اضغط للعد: '+T.preset);
 let beads='';
 for(let i=0;i<beadN;i++){const a=(i/beadN)*Math.PI*2-Math.PI/2;
  const cx=160+Math.cos(a)*138,cy=160+Math.sin(a)*138;
  beads+='<circle class="bead'+(i<lit?' lit':'')+'" cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="'+(beadN>60?5.5:8)+'"/>'}
 ring.innerHTML='<svg class="ring" viewBox="0 0 320 320" aria-hidden="true">'
  +'<circle cx="160" cy="160" r="138" fill="none" stroke="rgba(233,198,132,.22)" stroke-width="1.4"/>'
  +beads+'</svg>'
  +'<span class="bead-center"><span class="bead-phrase">'+esc(T.preset)+'</span>'
  +'<span class="bead-count">'+ar(count)+'</span>'
  +'<span class="bead-target">'+(done?'اكتمل، تقبّل الله':target?'الهدف '+ar(target):'عدّ حر')+'</span></span>';
 ring.onclick=()=>{T.counts[T.preset]=(T.counts[T.preset]||0)+1;T.today.total++;
  T.history[todayKey()]=(T.history[todayKey()]||0)+1;save();vibrate(14);
  if(target&&T.counts[T.preset]===target)vibrate([60,40,60]);
  vTasbeeh()};
 bw.appendChild(ring);wrap.appendChild(bw);
 wrap.appendChild(el('div','bead-hint','اضغط الحلقة للعدّ'));
 const panel=el('div','tasbeeh-panel');
 panel.appendChild(switchRow('اهتزاز عند العدّ',S.settings.vibrate,val=>{S.settings.vibrate=val;save();vTasbeeh()}));
 panel.appendChild(switchRow('وضع الصمت (بلا اهتزاز)',S.settings.silent,val=>{S.settings.silent=val;save();vTasbeeh()}));
 const kv=el('div','kv');kv.innerHTML='<span>مجموع اليوم</span><b>'+ar(T.today.total)+'</b>';
 panel.appendChild(kv);wrap.appendChild(panel);
 const acts=el('div','actions');
 const hist=el('button','textbtn',icon('calendar')+'سجل الأيام');hist.onclick=()=>go(vTasbeehLog);
 const rs=el('button','textbtn gold',icon('undo')+'تصفير');
 rs.onclick=()=>confirmBox('تصفير العدّاد','هل تريد إعادة العدّاد إلى الصفر؟ لن يُحذف سجل اليوم.','تصفير',
  ()=>{T.counts[T.preset]=0;save();vTasbeeh()});
 acts.append(hist,rs);wrap.appendChild(acts);
 render(v,'tasbeeh')}
function vTasbeehLog(){const T=tasbeehToday();
 const v=view('سجلّ المسبحة',{back:true});
 const days=[];for(let i=6;i>=0;i--){const dt=new Date();dt.setDate(dt.getDate()-i);
  days.push([dt,T.history[todayKey(dt)]||(i===0?T.today.total:0)])}
 const week=days.reduce((a,d)=>a+d[1],0);
 const all=Object.values(T.history).reduce((a,n)=>a+n,0);
 const sum=el('div','logsum');
 [['مجموع اليوم',T.today.total],['آخر سبعة أيام',week],['المجموع الكلي',Math.max(all,T.today.total)]]
 .forEach(([k,val])=>{const p=el('div','paper');
  p.appendChild(el('div','v',ar(val)));p.appendChild(el('div','k',esc(k)));sum.appendChild(p)});
 v.appendChild(sum);
 v.appendChild(sectionTitle('الأيام'));
 const idx=el('div','index');
 [...days].reverse().forEach(([dt,n],i)=>{
  idx.appendChild(indexRow(i===0?'اليوم':WEEKDAYS[dt.getDay()],
   gregText(dt).split('، ')[1],null,null,ar(n)))});
 v.appendChild(idx);
 v.appendChild(el('p','setnote','مجموع اليوم يُحسب من عدّك اليوم، وسجلّ الأيام يحفظ مجموع كل يوم على حدة.'));
 render(v)}

/* ---------- 13 قراءة الأذكار / 17 ذكر قصير / 19 هادئة ---------- */
function sourceLine(item){return item.k==='dua'?(item.s||'القرآن الكريم'):'المصدر: حصن المسلم للقحطاني'}
function markDaily(cat){const h=new Date().getHours(),d=dailyRec();
 if(cat===1){if(h<15)d.morning=true;else d.evening=true}
 else if(cat===2)d.sleep=true;else if(cat===27)d.prayer=true;
 d.count++;save()}
function toolBtn(iconName,label,fn,on){const b=el('button','toolbtn'+(on?' on':''),icon(iconName)+'<span>'+esc(label)+'</span>');
 b.onclick=fn;return b}
function textTools(item,refresh,extra){const a=el('div','actions');
 a.appendChild(toolBtn('copy','نسخ',()=>copyText(item.x+(item.r?'\n('+item.r+')':''))));
 a.appendChild(toolBtn('heart','مفضلة',()=>{toggleFav(item.id);refresh&&refresh()},isFav(item.id)));
 a.appendChild(toolBtn('card','بطاقة',()=>shareCard(item)));
 a.appendChild(toolBtn('share','مشاركة',()=>shareText(item.x+'\n— من تطبيق سَكِينَة')));
 a.appendChild(toolBtn('folder','مجموعة',()=>collectionDialog(item.id)));
 (extra||[]).forEach(([ic,label,fn])=>a.appendChild(toolBtn(ic,label,fn)));
 return a}
function metaLine(item,quiet){const parts=[];
 if(item.n>1)parts.push('<span class="cnt">العدد الوارد: '+ar(item.n)+' مرات</span>');
 else parts.push('<span class="cnt">يُقرأ مرة واحدة</span>');
 if(item.r)parts.push(esc(item.r));
 if(!quiet)parts.push(esc(sourceLine(item)));
 return el('div','meta-line',parts.join(' &nbsp;·&nbsp; '))}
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
  const host=quiet?el('div','quiet-view'):v;
  if(quiet){const qb=el('div','quietbar');
   const end=el('button','textbtn',icon('close')+'إنهاء القراءة الهادئة');
   end.onclick=()=>{quiet=false;draw()};qb.appendChild(end);host.appendChild(qb);
  }else{
   host.appendChild(topbar(title,{back:true,actions:[
    iconBtn('index','فهرس الباب',()=>modal('فهرس الباب',(b,close)=>{
     const idx=el('div','index');b.appendChild(idx);
     items.forEach((it,i)=>idx.appendChild(indexRow(
      (it.t||it.ct)+' — '+ar(i+1),null,()=>{sess.idx=i;persist();close();draw()},
      (sess.counts[it.id]||0)>=it.n?'تمّ':null,ar(it.n)+' مرة')))})),
    iconBtn('eye','قراءة هادئة',()=>{quiet=true;draw()})]}));
  }
  const pr=el('div','progressrow');
  const bar=el('div','progress'+(quiet?'':' onpaper'));const pi=el('i');
  pi.style.width=((sess.idx+1)/items.length*100)+'%';bar.appendChild(pi);
  pr.appendChild(bar);
  pr.appendChild(el('span','pos',ar(sess.idx+1)+' من '+ar(items.length)));
  host.appendChild(pr);
  const page=el('div',quiet?'':'readerpage');
  page.style.setProperty('--extra',(S.settings.readerExtra||0)+'px');
  if(!quiet)page.appendChild(el('div','pagemark',ORNAMENT));
  page.appendChild(el('div','dhikr'+(item.k==='dua'?' quran':''),esc(item.x)));
  page.appendChild(metaLine(item,quiet));
  const wrap=el('div','counterwrap');
  const btn=el('button','counter'+(remaining===0?' complete':''),
   remaining===0?icon('check'):ar(remaining)+(item.n>1?'<small>المتبقي</small>':'<small>اضغط عند الانتهاء</small>'));
  btn.setAttribute('aria-label','اضغط للعد، المتبقي '+remaining);
  btn.onclick=()=>{if((sess.counts[item.id]||0)<item.n){
    sess.counts[item.id]=(sess.counts[item.id]||0)+1;vibrate();
    if(sess.counts[item.id]>=item.n){vibrate([50,40,50]);
     if(items.every(i=>(sess.counts[i.id]||0)>=i.n)){persist();return completion()}}
    persist();draw()}};
  wrap.appendChild(btn);
  wrap.appendChild(el('div','counterlabel',remaining===0?'اكتمل هذا الذكر':item.n>1?'اضغط للعدّ':'اضغط عند الانتهاء'));
  page.appendChild(wrap);
  host.appendChild(page);
  if(allDone)host.appendChild(el('div','done-note','أتممت هذا الباب، تقبّل الله منك.'));
  if(!quiet)host.appendChild(textTools(item,draw,[
   ['undo','تراجع',()=>{if((sess.counts[item.id]||0)>0){sess.counts[item.id]--;persist();draw()}}],
   ['minus','تصغير',()=>{S.settings.readerExtra=Math.max(-6,(S.settings.readerExtra||0)-2);save();draw()}],
   ['plus','تكبير',()=>{S.settings.readerExtra=Math.min(14,(S.settings.readerExtra||0)+2);save();draw()}]]));
  const nav=el('div','navrow reader-nav');
  const prev=el('button','btn outline','السابق');prev.disabled=sess.idx===0;
  prev.onclick=()=>{sess.idx--;persist();draw()};
  const next=el('button','btn','التالي');next.disabled=sess.idx>=items.length-1;
  next.onclick=()=>{sess.idx++;persist();draw()};
  nav.append(prev,next);host.appendChild(nav);
  if(quiet)v.appendChild(host);
  addRecent(item.id);persist();render(v);
  document.body.classList.toggle('quiet',quiet)}
 function completion(){if(cat!=null)markDaily(cat);
  const v=view(title,{back:true});
  v.appendChild(ornament());
  v.appendChild(el('div','done-note','أتممت هذا الباب، تقبّل الله منك.'));
  const r=el('div','navrow');r.style.marginTop='16px';
  const again=el('button','btn outline','إعادة الباب');
  again.onclick=()=>{sess.counts={};sess.idx=0;save();draw()};
  const home=el('button','btn','العودة إلى الرئيسية');
  home.onclick=()=>showTab('home');
  r.append(again,home);v.appendChild(r);render(v)}
 draw()}
function vItemList(title,items){const v=view(title,{back:true});
 const rd=el('button','btn full','قراءة متصلة');rd.style.marginBottom='14px';
 rd.onclick=()=>go(()=>vReaderList(title,items,'list:'+title));v.appendChild(rd);
 const idx=el('div','index');
 items.forEach(i=>idx.appendChild(itemRow(i,i.r||i.x)));v.appendChild(idx);render(v)}
function vDetail(id){const item=byId[id];if(!item)return;addRecent(id);
 let count=0;
 function draw(){const remaining=Math.max(0,item.n-count);
  const v=view(item.t||item.ct,{back:true});
  const d=el('div','detail');
  const page=el('div','readerpage');
  page.appendChild(el('div','pagemark',ORNAMENT));
  page.appendChild(el('div','dhikr'+(item.k==='dua'?' quran':''),esc(item.x)));
  page.appendChild(metaLine(item,false));
  const wrap=el('div','counterwrap');
  const btn=el('button','counter'+(remaining===0?' complete':''),
   remaining===0?icon('check'):ar(remaining)+(item.n>1?'<small>المتبقي</small>':'<small>اضغط عند الانتهاء</small>'));
  btn.setAttribute('aria-label','اضغط للعد، المتبقي '+remaining);
  btn.onclick=()=>{if(count<item.n){count++;vibrate();
   if(count>=item.n)vibrate([50,40,50]);draw()}};
  wrap.appendChild(btn);
  wrap.appendChild(el('div','counterlabel',remaining===0?'اكتمل، تقبّل الله':'اضغط للعدّ'));
  page.appendChild(wrap);d.appendChild(page);
  if(item.tf){const tf=card();tf.classList.add('tafsircard');
   tf.appendChild(el('h4',null,'التفسير الميسر'));
   tf.appendChild(el('p',null,esc(item.tf)));d.appendChild(tf)}
  const op=el('button','textbtn opencat','افتح الباب كاملاً: '+esc(item.ct));
  op.onclick=()=>go(()=>vReader(item.c));d.appendChild(op);
  v.appendChild(d);
  const catItems=cats.get(item.c)?cats.get(item.c).items:[];
  const pos=catItems.findIndex(i=>i.id===item.id);
  const extra=[];
  if(count>0)extra.push(['undo','تراجع',()=>{count--;draw()}]);
  if(pos>=0&&pos<catItems.length-1)
   extra.push(['back','التالي',()=>go(()=>vDetail(catItems[pos+1].id))]);
  v.appendChild(textTools(item,draw,extra));
  render(v)}
 draw()}

/* ---------- 11 فهرس المصحف / 12 قراءة السورة ---------- */
function vQuran(){const v=view('المصحف',{back:true});
 const cover=el('div','cover ivory quran-cover');cover.appendChild(watermark());
 cover.insertAdjacentHTML('beforeend',
  '<div class="seal"><svg viewBox="0 0 100 100" aria-hidden="true"><rect x="24" y="24" width="52" height="52"/><rect x="24" y="24" width="52" height="52" transform="rotate(45 50 50)"/><circle cx="50" cy="50" r="13"/></svg></div>'
  +'<h2>المصحف الشريف</h2><p>رواية حفص عن عاصم · الرسم العثماني</p>');
 v.appendChild(cover);
 if(S.bookmark){const s=QURAN[S.bookmark.surah-1];
  const c=sakCard(()=>go(()=>vSurah(s.n,S.bookmark.ayah)));
  c.appendChild(el('div','contlabel','تابع القراءة'));
  c.appendChild(el('div','conttitle','سورة '+esc(s.name)+' — الآية '+ar(S.bookmark.ayah)));
  v.appendChild(c)}
 const{w,inp}=searchField('ابحث عن سورة');v.appendChild(w);
 const list=el('div');v.appendChild(list);
 function draw(q){list.innerHTML='';const nq=norm(q);
  const idx=el('div','index');
  QURAN.filter(s=>!nq||s._n.includes(nq)||String(s.n)===q.trim()).forEach(s=>{
   const b=el('button','surahrow');
   b.appendChild(el('span','num',ar(s.n)));
   b.appendChild(el('span','name','سورة '+esc(s.name)));
   b.appendChild(el('span','cnt',ar(s.a.length)+' آية'));
   b.onclick=()=>go(()=>vSurah(s.n));idx.appendChild(b)});
  if(idx.children.length)list.appendChild(idx);
  else list.appendChild(emptyState('book','لا سورة بهذا الاسم','جرّب اسماً آخر أو رقم السورة.'))}
 draw('');inp.oninput=()=>draw(inp.value);render(v)}
function vSurah(n,gotoAyah){const s=QURAN[n-1];
 const v=view('سورة '+s.name,{back:true});
 v.style.setProperty('--qsize',(S.settings.quranSize||26)+'px');
 const tools=el('div','surah-tools');
 tools.appendChild(el('span','grow','اضغط أي آية للإشارة أو المفضلة أو النسخ'));
 tools.appendChild(iconBtn('minus','تصغير الخط',()=>{S.settings.quranSize=Math.max(20,(S.settings.quranSize||26)-2);save();vSurah(n,gotoAyah)}));
 tools.appendChild(iconBtn('plus','تكبير الخط',()=>{S.settings.quranSize=Math.min(40,(S.settings.quranSize||26)+2);save();vSurah(n,gotoAyah)}));
 v.appendChild(tools);
 const mushaf=el('div','mushaf');const inner=el('div','mushaf-inner');
 inner.appendChild(el('div','surah-name','سورة '+esc(s.name)));
 if(n!==9&&n!==1)inner.appendChild(el('div','basmala','بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'));
 s.a.forEach((a,i)=>{const ay=i+1;const key=n+':'+ay;
  const d=el('div','ayah'+(S.favAyahs.includes(key)?' fav':'')
   +((S.bookmark&&S.bookmark.surah===n&&S.bookmark.ayah===ay)?' marked':''));
  d.id='ayah-'+ay;d.innerHTML=esc(a)+' <span class="num">﴿'+ar(ay)+'﴾</span>';
  d.onclick=()=>modal('سورة '+s.name+'، الآية '+ar(ay),(b,close)=>{
   const p=el('p',null,esc(a));
   p.style.cssText="font-family:var(--font-quran);font-size:calc(24px*var(--fs));line-height:2.05";
   b.appendChild(p);
   const acts=el('div','actions');
   acts.appendChild(toolBtn('heart',S.favAyahs.includes(key)?'إزالة':'مفضلة',()=>{
    S.favAyahs=S.favAyahs.includes(key)?S.favAyahs.filter(x=>x!==key):[...S.favAyahs,key];
    save();close();vSurah(n,ay)},S.favAyahs.includes(key)));
   acts.appendChild(toolBtn('copy','نسخ',()=>copyText(a+' (سورة '+s.name+'، الآية '+ay+')')));
   acts.appendChild(toolBtn('share','مشاركة',()=>shareText(a+'\n(سورة '+s.name+'، الآية '+ay+') — من تطبيق سَكِينَة')));
   acts.appendChild(toolBtn('bookmark','إشارة توقف',()=>{
    S.bookmark={surah:n,ayah:ay};save();close();toast('حُفظ موضع التوقف');vSurah(n,ay)}));
   b.appendChild(acts)});
  inner.appendChild(d)});
 mushaf.appendChild(inner);v.appendChild(mushaf);
 const nav=el('div','navrow');nav.style.marginTop='14px';
 const prev=el('button','btn outline','السورة السابقة');prev.disabled=n<=1;
 prev.onclick=()=>vSurah(n-1);
 const next=el('button','btn','السورة التالية');next.disabled=n>=114;
 next.onclick=()=>vSurah(n+1);
 nav.append(prev,next);v.appendChild(nav);render(v);
 if(gotoAyah)setTimeout(()=>{const t=document.getElementById('ayah-'+gotoAyah);
  if(t)t.scrollIntoView({block:'center'})},80)}

/* ---------- 10 البحث ---------- */
function vSearch(){const v=view('بحث',{back:true});
 const{w,inp}=searchField('ابحث في الأذكار والأدعية والقرآن','يعمل البحث دون إنترنت ويتجاوز التشكيل والهمزات.');
 v.appendChild(w);
 const body=el('div');v.appendChild(body);
 function draw(q){body.innerHTML='';const nq=norm(q);
  if(!nq){
   if(S.searchHistory.length){
    body.appendChild(el('div','histhead','عمليات بحث سابقة'));
    const idx=el('div','index');
    S.searchHistory.forEach(h=>idx.appendChild(indexRow(h,null,()=>{inp.value=h;draw(h)},'سابق')));
    body.appendChild(idx);
    const clr=el('button','textbtn gold','مسح السجل');
    clr.onclick=()=>{S.searchHistory=[];save();draw('')};body.appendChild(clr)}
   else body.appendChild(emptyState('search','ابحث في كل المحتوى',
    'اكتب اسم باب أو كلمات تتذكرها من الذكر أو الدعاء.'));
   return}
  const items=CONTENT.filter(i=>i._n.includes(nq)).slice(0,40);
  const themes=THEMES.filter(t=>t._n.includes(nq));
  const surahs=QURAN.filter(s=>s._n.includes(nq));
  const ayahs=[];for(const s of QURAN){for(let i=0;i<s.a.length;i++){
   if(s._an[i].includes(nq)){ayahs.push([s,i]);if(ayahs.length>=25)break}}if(ayahs.length>=25)break}
  if(items.length){body.appendChild(sectionTitle('أذكار وأدعية'));
   const idx=el('div','index');items.forEach(i=>idx.appendChild(itemRow(i)));body.appendChild(idx)}
  if(themes.length){body.appendChild(sectionTitle('مواضيع طمأنينة'));
   const idx=el('div','index');
   themes.forEach(t=>idx.appendChild(indexRow(t.title,themeCounts(t),()=>go(()=>vTheme(t.id)),'موضوع')));
   body.appendChild(idx)}
  if(surahs.length){body.appendChild(sectionTitle('سور'));
   const idx=el('div','index');
   surahs.forEach(s=>{const b=el('button','surahrow');
    b.appendChild(el('span','num',ar(s.n)));
    b.appendChild(el('span','name','سورة '+esc(s.name)));
    b.appendChild(el('span','cnt',ar(s.a.length)+' آية'));
    b.onclick=()=>go(()=>vSurah(s.n));idx.appendChild(b)});
   body.appendChild(idx)}
  if(ayahs.length){body.appendChild(sectionTitle('آيات'));
   const idx=el('div','index');
   ayahs.forEach(([s,i])=>idx.appendChild(
    indexRow('سورة '+s.name+'، الآية '+ar(i+1),s.a[i],()=>go(()=>vSurah(s.n,i+1)),'آية')));
   body.appendChild(idx)}
  if(!items.length&&!themes.length&&!surahs.length&&!ayahs.length)
   body.appendChild(emptyState('search','لا نتائج لـ «'+q+'»','جرّب كلمة أقصر أو بلا تشكيل.'))}
 draw('');
 let deb;inp.oninput=()=>{clearTimeout(deb);deb=setTimeout(()=>{draw(inp.value);
  const q=inp.value.trim();
  if(q.length>1){S.searchHistory=[q,...S.searchHistory.filter(x=>x!==q)].slice(0,10);save()}},220)};
 render(v);setTimeout(()=>inp.focus(),80)}

/* ---------- 09 الإعدادات ---------- */
const REM_LABELS={morning:'أذكار الصباح',evening:'أذكار المساء',sleep:'أذكار النوم',prayer:'الأذكار بعد الصلاة'};
function setGroup(title){const g=el('div','setgroup');g.appendChild(el('h2',null,esc(title)));
 const c=card();g.appendChild(c);g._card=c;return g}
function vSettings(){const st=S.settings;const v=view('الإعدادات',{back:true});
 const g1=setGroup('المظهر');
 const pills=el('div','pills');pills.style.marginBottom='4px';
 [['system','حسب الجهاز'],['light','فاتح'],['dark','داكن']].forEach(([val,label])=>{
  const p=el('button','pill'+(st.appearance===val?' on':''),label);
  p.onclick=()=>{st.appearance=val;save();applySettings();vSettings()};pills.appendChild(p)});
 g1._card.appendChild(pills);
 const fsRow=el('div','setrow');fsRow.appendChild(el('span','lab','حجم الخط'));g1._card.appendChild(fsRow);
 const range=el('input');range.type='range';range.min='0.85';range.max='1.4';range.step='0.05';
 range.value=st.fontScale;range.setAttribute('aria-label','حجم الخط');
 range.oninput=()=>{st.fontScale=parseFloat(range.value);save();applySettings()};
 g1._card.appendChild(range);
 g1._card.appendChild(switchRow('تباين عالٍ',st.contrast,val=>{st.contrast=val;save();applySettings();vSettings()}));
 g1._card.appendChild(switchRow('تقليل الحركة',st.reduceMotion,val=>{st.reduceMotion=val;save();applySettings();vSettings()}));
 v.appendChild(g1);
 const g2=setGroup('المسبحة');
 g2._card.appendChild(switchRow('اهتزاز عند العدّ',st.vibrate,val=>{st.vibrate=val;save();vSettings()}));
 g2._card.appendChild(switchRow('وضع الصمت (بلا اهتزاز)',st.silent,val=>{st.silent=val;save();vSettings()}));
 v.appendChild(g2);
 const g3=setGroup('التذكيرات');
 Object.keys(REM_LABELS).forEach(k=>{const r=st.reminders[k];
  const row=el('div','setrow');
  const lab=el('span','lab',esc(REM_LABELS[k]));
  lab.appendChild(el('small',null,r.on?'مفعّل':'متوقف'));row.appendChild(lab);
  const ti=el('input');ti.type='time';ti.value=r.time;ti.setAttribute('aria-label','وقت '+REM_LABELS[k]);
  ti.onchange=()=>{r.time=ti.value;save();toast('حُفظ وقت التذكير')};
  row.appendChild(ti);
  const sw=el('button','switch'+(r.on?' on':''),'<i></i>');
  sw.setAttribute('aria-label','تفعيل تذكير '+REM_LABELS[k]);
  sw.onclick=()=>{r.on=!r.on;save();
   if(r.on&&'Notification'in window&&Notification.permission==='default')Notification.requestPermission();
   vSettings()};
  row.appendChild(sw);g3._card.appendChild(row)});
 g3._card.appendChild(el('p','setnote','في نسخة الويب تعمل التذكيرات أثناء فتح التطبيق. إن لم يصل التذكير في وقته تماماً فقد يكون السبب توفير البطارية في جهازك.'));
 v.appendChild(g3);
 const g4=setGroup('بياناتي');
 g4._card.appendChild(el('p','setdesc','صدّر مفضلتك ومجموعاتك وإعداداتك وسجلّك في ملف واحد، واستعده متى شئت. بياناتك تبقى على جهازك.'));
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
    S.tasbeeh=Object.assign(structuredClone(DEF.tasbeeh),S.tasbeeh||{});
    save();applySettings();toast('تمت الاستعادة');showTab('home')}
   catch(e){toast('الملف غير صالح، لم يتغير شيء')}})};
  f.click()};
 acts.append(ex,im);g4._card.appendChild(acts);
 const wipe=el('button','btn outline full','مسح بياناتي');
 wipe.style.cssText='margin-top:12px;color:var(--gold)';
 wipe.onclick=()=>confirmBox('مسح بياناتي','سيُمسح كل شيء: المفضلة والمجموعات والسجل والإعدادات، ولا يمكن التراجع.','مسح كل شيء',()=>{
  localStorage.removeItem('sakeenah_v1');S=structuredClone(DEF);S.onboarded=true;save();applySettings();toast('مُسحت بياناتك');showTab('home')});
 g4._card.appendChild(wipe);v.appendChild(g4);
 const g5=setGroup('عن التطبيق');
 const idx=el('div','index');idx.style.boxShadow='none';idx.style.border='0';idx.style.margin='0';
 idx.appendChild(indexRow('عن سَكِينَة والمصادر',null,()=>go(()=>vInfo('about'))));
 idx.appendChild(indexRow('سياسة الخصوصية',null,()=>go(()=>vInfo('privacy'))));
 g5._card.appendChild(idx);
 g5._card.appendChild(el('p','muted center','الإصدار '+ar('1.0.0')));
 v.appendChild(g5);
 render(v)}
function vInfo(kind){const pages={
 about:['عن سَكِينَة والمصادر',[
  ['سَكِينَة','رفيق قلبك في كل حين. أذكار الصباح والمساء والنوم وبعد الصلاة من حصن المسلم، أدعية من القرآن مرتبة حسب ما في قلبك، المصحف كاملاً، ومسبحة ترافقك — كل ذلك يعمل دون إنترنت وداخل جهازك.'],
  ['المصادر','الأذكار: حصن المسلم لسعيد بن علي بن وهف القحطاني (عبر مشروع Adhkar-json). القرآن الكريم: نص مصحف المدينة بالرسم العثماني (مشروع Tanzil، عبر alquran.cloud)، رواية حفص. تفسير الأدعية: التفسير الميسر، مجمع الملك فهد لطباعة المصحف الشريف. الخطوط: Noto Naskh Arabic وNoto Sans Arabic، وخط المصحف أميري قرآن.']]],
 privacy:['سياسة الخصوصية',[
  ['خصوصيتك','لا حسابات، لا تتبّع، لا إعلانات. لا يجمع التطبيق أي بيانات ولا يرسل شيئاً إلى أي خادم. مفضلتك ومجموعاتك وسجلّك وإعداداتك محفوظة على جهازك فقط، وأنت وحدك من يصدّرها أو يمسحها.']]]};
 const[title,sections]=pages[kind];const v=view(title,{back:true});
 const tp=el('div','textpage');
 sections.forEach(([h,p])=>{tp.appendChild(el('h4',null,esc(h)));tp.appendChild(el('p',null,esc(p)))});
 v.appendChild(tp);render(v)}

/* ---------- 01 الترحيب / التعريف / البداية ---------- */
function splash(done){
 if(location.hash.includes('nosplash'))return done();
 const s=el('div','splash');s.innerHTML=sceneSVG(true)
  +'<div class="col"><img alt="شعار سَكِينَة"><div class="name">سَكِينَة</div>'
  +'<div class="tag">رفيق قلبك في كل حين</div></div>';
 s.querySelector('img').src=LOGO;
 document.body.appendChild(s);
 const wait=S.settings.reduceMotion?300:1200;
 setTimeout(()=>{s.classList.add('gone');done();setTimeout(()=>s.remove(),380)},wait)}
function onboarding(){const slides=[
 ['sunrise','ذكر يومي بهدوء','أذكار الصباح والمساء والنوم وبعد الصلاة، بنصوص من حصن المسلم وعدّاد يرافقك.'],
 ['book','أدعية من القرآن','أدعية الأنبياء وأدعية القرآن بنصّها كما في المصحف، مع التفسير الميسر.'],
 ['heart','طمأنينة للقلب','مواضيع مرتبة حسب ما تشعر به: الهم، الكرب، الدَّين، الصبر، المغفرة.'],
 ['search','القرآن والبحث دون إنترنت','المصحف كاملاً وبحث عربي محلي، كل ذلك داخل جوالك.'],
 ['beads','وردك الشخصي','مسبحة رقمية، مفضلة ومجموعات، وتذكيرات اختيارية. بياناتك تبقى على جهازك.']];
 let i=-1;const o=el('div','welcome');o.innerHTML=sceneSVG(true);
 const box=el('div','box');
 const skipRow=el('div','skiprow');
 const skip=el('button','skip','تخطّي');skipRow.appendChild(skip);box.appendChild(skipRow);
 const mid=el('div','mid');box.appendChild(mid);
 const dots=el('div','dots');
 for(let j=0;j<=slides.length;j++)dots.appendChild(el('i'));
 box.appendChild(dots);
 const next=el('button','btn goldbtn','ابدأ');box.appendChild(next);
 function draw(){
  if(i<0){mid.innerHTML='<img class="logo" alt="شعار سَكِينَة">'
    +'<div class="name">سَكِينَة</div><div class="tag">رفيق قلبك في كل حين</div>'
    +'<p class="def">أذكار وأدعية من حصن المسلم والقرآن الكريم، ومصحف كامل ومسبحة — بهدوء، ودون إنترنت، وبياناتك على جهازك فقط.</p>';
   mid.querySelector('img').src=LOGO;next.textContent='ابدأ'}
  else{const[ic,title,body]=slides[i];
   mid.innerHTML='<div class="slide-ic">'+icon(ic)+'</div><h2>'+esc(title)+'</h2><p class="def">'+esc(body)+'</p>';
   next.textContent=i===slides.length-1?'ابدأ القراءة':'التالي'}
  [...dots.children].forEach((d,j)=>d.classList.toggle('on',j===i+1))}
 function finish(){S.onboarded=true;save();o.remove();showTab('home')}
 skip.onclick=finish;
 next.onclick=()=>{if(i<slides.length-1){i++;draw()}else finish()};
 o.appendChild(box);document.body.appendChild(o);draw()}

/* ---------- تذكيرات أثناء الفتح ---------- */
const firedReminders={};
setInterval(()=>{const now=new Date();
 const hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
 Object.entries(S.settings.reminders).forEach(([k,r])=>{const key=todayKey()+k;
  if(r.on&&r.time===hm&&!firedReminders[key]){firedReminders[key]=1;
   const msg=REM_LABELS[k]+' — حان وقت وردك';toast(msg);vibrate([80,50,80]);
   if('Notification'in window&&Notification.permission==='granted')new Notification('سَكِينَة',{body:msg})}})},30000);

/* ---------- بدء ---------- */
document.querySelectorAll('#bottomnav button').forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
applySettings();
splash(()=>{if(!S.onboarded)onboarding();else showTab('home')});
