'use strict';
/* سَكِينَة — web rebuild. Data embedded below by build.py (verbatim from original APK assets). */
const CONTENT=__CONTENT__, QURAN=__QURAN__, THEMES=__THEMES__.themes, LOGO='__LOGO__';
const $=s=>document.querySelector(s), el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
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
 settings:{appearance:'system',palette:'emerald',contrast:false,fontScale:1,reduceMotion:false,vibrate:true,silent:false,
  reminders:{morning:{on:false,time:'06:00'},evening:{on:false,time:'17:00'},sleep:{on:false,time:'22:00'},prayer:{on:false,time:'13:00'}}}};
let S; try{S=Object.assign(structuredClone(DEF),JSON.parse(localStorage.getItem('sakeenah_v1')||'{}'))}catch(e){S=structuredClone(DEF)}
S.settings=Object.assign(structuredClone(DEF.settings),S.settings||{});
S.settings.reminders=Object.assign(structuredClone(DEF.settings.reminders),S.settings.reminders||{});
S.tasbeeh=Object.assign(structuredClone(DEF.tasbeeh),S.tasbeeh||{});
let saveT; function save(){clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem('sakeenah_v1',JSON.stringify(S))}catch(e){}},120)}
function applySettings(){const st=S.settings;let mode=st.appearance;
 if(mode==='system')mode=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
 document.documentElement.dataset.mode=mode;document.documentElement.dataset.palette=st.palette;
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
function showTab(tab){stack=[];({home:vHome,azkar:vAzkar,comfort:vComfort,library:vLibrary,tasbeeh:vTasbeeh}[tab]||vHome)()}
window.addEventListener('popstate',()=>{if(stack.length>1)back()});
function topbar(title,sub,opts={}){const bar=el('div','topbar');
 if(opts.back){const b=el('button','iconbtn','›');b.title='رجوع';b.onclick=back;bar.appendChild(b)}
 else{const img=el('img');img.src=LOGO;img.alt='سَكِينَة';bar.appendChild(img)}
 const t=el('div','ttl');t.appendChild(el('h1',null,esc(title)));if(sub)t.appendChild(el('div','sub',esc(sub)));bar.appendChild(t);
 const s=el('button','iconbtn','⌕');s.title='بحث';s.onclick=()=>go(vSearch);bar.appendChild(s);
 const g=el('button','iconbtn','⚙');g.title='الإعدادات';g.onclick=()=>go(vSettings);bar.appendChild(g);
 return bar}
function view(title,sub,opts){const v=el('div','view');v.appendChild(topbar(title,sub,opts));return v}
function card(html){return el('div','card',html)}
function rowBtn(title,sub,badge,onclick){const b=el('button','row');const g=el('div','grow');g.appendChild(el('div',null,esc(title)));
 if(sub)g.appendChild(el('small',null,esc(sub)));b.appendChild(g);
 if(badge)b.appendChild(el('span','badge',esc(badge)));b.appendChild(el('span','muted','‹'));b.onclick=onclick;return b}
function itemRow(item,sub){return rowBtn(item.t||item.ct,sub||item.x.slice(0,90)+'…',item.n>1?('×'+item.n):'',()=>go(()=>vDetail(item.id)))}
function addRecent(id){S.recents=[id,...S.recents.filter(x=>x!==id)].slice(0,30);save()}
function isFav(id){return S.favs.includes(id)}
function toggleFav(id){S.favs=isFav(id)?S.favs.filter(x=>x!==id):[id,...S.favs];save();toast(isFav(id)?'أُضيف إلى المفضلة':'أُزيل من المفضلة')}
function dailyRec(){const k=todayKey();if(!S.daily[k])S.daily[k]={morning:false,evening:false,sleep:false,prayer:false,count:0};return S.daily[k]}

/* ---------- modal ---------- */
function modal(title,build){const m=el('div','modal');const sh=el('div','sheet');sh.appendChild(el('h3',null,esc(title)));
 const body=el('div');sh.appendChild(body);m.appendChild(sh);document.body.appendChild(m);
 const close=()=>m.remove();m.onclick=e=>{if(e.target===m)close()};build(body,close);return close}
function confirmBox(title,text,okLabel,onOk){modal(title,(b,close)=>{b.appendChild(el('p','muted',esc(text)));
 const r=el('div','navrow');const ok=el('button','btn',esc(okLabel));ok.onclick=()=>{close();onOk()};
 const no=el('button','btn ghost','إلغاء');no.onclick=close;r.append(ok,no);b.appendChild(r)})}
function promptBox(title,label,initial,onOk){modal(title,(b,close)=>{const inp=el('input','field');inp.placeholder=label;inp.value=initial||'';b.appendChild(inp);
 const r=el('div','navrow');const ok=el('button','btn','حفظ');ok.onclick=()=>{const v=inp.value.trim();if(v){close();onOk(v)}};
 const no=el('button','btn ghost','إلغاء');no.onclick=close;r.append(ok,no);b.appendChild(r);setTimeout(()=>inp.focus(),60)})}
function collectionDialog(itemId){modal('إضافة إلى مجموعة',(b,close)=>{
 if(!S.collections.length)b.appendChild(el('p','muted','لا مجموعات بعد، أنشئ أول مجموعة.'));
 S.collections.forEach(c=>{const has=c.items.includes(itemId);
  b.appendChild(rowBtn(c.name,c.items.length+' ذكراً',has?'فيها ✓':'',()=>{if(has)c.items=c.items.filter(x=>x!==itemId);else c.items.push(itemId);save();close();toast(has?'أُزيل من المجموعة':'أُضيف إلى «'+c.name+'»')}))});
 const nb=el('button','btn','＋ مجموعة جديدة');nb.style.marginTop='10px';
 nb.onclick=()=>{close();promptBox('مجموعة جديدة','اسم المجموعة','',name=>{const c={id:'c'+Date.now(),name,items:[itemId]};S.collections.push(c);save();toast('أُنشئت المجموعة وأُضيف الذكر')})};
 b.appendChild(nb)})}

/* ---------- share card ---------- */
function wrapText(ctx,text,maxW){const words=text.split(/\s+/);const lines=[];let line='';
 for(const w of words){const test=line?line+' '+w:w;if(ctx.measureText(test).width>maxW&&line){lines.push(line);line=w}else line=test}
 if(line)lines.push(line);return lines}
function shareCard(item){const cv=document.createElement('canvas');cv.width=1080;cv.height=1350;const x=cv.getContext('2d');
 const dark=document.documentElement.dataset.mode==='dark'||S.settings.palette==='night';
 const g=x.createLinearGradient(0,0,0,1350);
 if(dark){g.addColorStop(0,'#0b1c2b');g.addColorStop(1,'#0a4232')}else{g.addColorStop(0,'#0e5b45');g.addColorStop(1,'#082e22')}
 x.fillStyle=g;x.fillRect(0,0,1080,1350);
 x.strokeStyle='#c9a44f';x.lineWidth=4;x.strokeRect(46,46,988,1258);
 x.strokeStyle='rgba(201,164,79,.45)';x.lineWidth=1.5;x.strokeRect(64,64,952,1222);
 x.fillStyle='#f7efdb';x.textAlign='center';
 const img=new Image();img.onload=draw;img.src=LOGO;
 function draw(){x.save();x.beginPath();x.arc(540,205,105,0,7);x.clip();x.drawImage(img,435,100,210,210);x.restore();
  x.strokeStyle='#c9a44f';x.lineWidth=4;x.beginPath();x.arc(540,205,105,0,7);x.stroke();
  x.font='bold 54px Amiri,serif';x.fillText(item.t||item.ct,540,385);
  x.fillStyle='#d9b96a';x.font='40px Amiri,serif';x.fillText('❁ ❁ ❁',540,445);
  x.fillStyle='#fffaf0';let size=item.x.length>420?40:item.x.length>220?47:56;
  x.font=size+'px Amiri,serif';let lines=wrapText(x,item.x,860);
  while(lines.length*(size*1.95)>640&&size>26){size-=3;x.font=size+'px Amiri,serif';lines=wrapText(x,item.x,860)}
  let y=540;lines.forEach(l=>{x.fillText(l,540,y);y+=size*1.95});
  if(item.n>1){x.fillStyle='#d9b96a';x.font='42px Amiri,serif';x.fillText('يُقال '+item.n+' مرات',540,y+16)}
  x.fillStyle='#d9b96a';x.font='38px Amiri,serif';
  x.fillText('من تطبيق سَكِينَة — رفيق قلبك في كل حين',540,1245);
  cv.toBlob(blob=>{const url=URL.createObjectURL(blob);
   modal('بطاقة للمشاركة',(b,close)=>{const im=el('img','shareimg');im.src=url;b.appendChild(im);
    const r=el('div','navrow');
    const dl=el('a','btn small','تنزيل البطاقة');dl.href=url;dl.download='sakeenah-card.png';dl.style.textDecoration='none';
    const sh=el('button','btn small ghost','مشاركة البطاقة');
    sh.onclick=async()=>{const f=new File([blob],'sakeenah-card.png',{type:'image/png'});
     if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){}}else toast('المشاركة المباشرة غير متاحة هنا، نزّل البطاقة')};
    r.append(dl,sh);b.appendChild(r)})},'image/png')}}

/* ---------- home ---------- */
function greeting(){const h=new Date().getHours();
 if(h>=4&&h<12)return'صباح الخير والطمأنينة';if(h>=12&&h<17)return'نهارك سكينة ورضا';
 if(h>=17&&h<21)return'مساء الخير والسكينة';return'ليلة هادئة بذكر الله'}
function hijri(){try{return new Intl.DateTimeFormat('ar-SA-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'}).format(new Date())}catch(e){return''}}
function vHome(){const v=view('سَكِينَة','رفيق قلبك في كل حين');
 const hero=el('div','hero');const hi=el('img');hi.src=LOGO;hi.alt='';hero.appendChild(hi);
 const cap=el('div','cap');cap.appendChild(el('h2',null,esc(greeting())));
 cap.appendChild(el('p',null,esc(hijri())));hero.appendChild(cap);v.appendChild(hero);
 const d=dailyRec();const parts=[['morning','الصباح',1],['evening','المساء',1],['sleep','النوم',2],['prayer','بعد الصلاة',27]];
 const done=parts.filter(p=>d[p[0]]).length;
 const wc=card();wc.appendChild(el('h3',null,'وردك اليوم'));
 if(done===4)wc.appendChild(el('p',null,'ما شاء الله، أتممت أذكار اليوم 🌿'));
 const pr=el('div','progress');const pi=el('i');pi.style.width=(done/4*100)+'%';pr.appendChild(pi);wc.appendChild(pr);
 const chips=el('div','chips');parts.forEach(p=>{const c=el('button','chip'+(d[p[0]]?' on':''),(d[p[0]]?'✓ ':'')+p[1]);
  c.onclick=()=>go(()=>vReader(p[2]));chips.appendChild(c)});wc.appendChild(chips);v.appendChild(wc);
 if(S.lastReader&&cats.has(S.lastReader.cat)){const lr=S.lastReader;
  v.appendChild(rowBtn('تابع القراءة',lr.title+' — الذكر '+(lr.idx+1)+' من '+cats.get(lr.cat).items.length,'',()=>go(()=>vReader(lr.cat))))}
 v.appendChild(el('h2','sec','أبواب قريبة من قلبك'));
 const grid=el('div','grid2');
 [['☀️','أذكار الصباح',1],['🌙','أذكار المساء',1],['🛏️','أذكار النوم',2],['🕌','بعد الصلاة',27]].forEach(([ic,t,c])=>{
  const b=el('button','tile');b.innerHTML='<span class="ic">'+ic+'</span>'+esc(t);
  b.onclick=()=>go(()=>vReader(c));grid.appendChild(b)});v.appendChild(grid);
 const doy=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/864e5);
 const dhikr=CONTENT.filter(i=>i.k==='hisn')[doy%267], dua=duaItems[doy%duaItems.length];
 v.appendChild(el('h2','sec','ذكر اليوم'));
 const dc=card();dc.appendChild(el('div','muted center',esc(dhikr.ct)));
 dc.appendChild(el('div','dhikr'+(dhikr.x.length>180?' long':''),esc(dhikr.x)));
 const da=el('div','actions');const db=el('button','act','افتح الباب');db.onclick=()=>go(()=>vReader(dhikr.c));
 const dcp=el('button','act','نسخ');dcp.onclick=()=>copyText(dhikr.x);da.append(db,dcp);dc.appendChild(da);v.appendChild(dc);
 v.appendChild(el('h2','sec','دعاء اليوم من القرآن'));
 const uc=card();uc.appendChild(el('div','muted center',esc(dua.t||'')));
 uc.appendChild(el('div','dhikr',esc(dua.x)));if(dua.r)uc.appendChild(el('div','source',esc(dua.r)));
 const ua=el('div','actions');const ub=el('button','act','افتح الدعاء');ub.onclick=()=>go(()=>vDetail(dua.id));
 const ucp=el('button','act','نسخ');ucp.onclick=()=>copyText(dua.x);ua.append(ub,ucp);uc.appendChild(ua);v.appendChild(uc);
 v.appendChild(rowBtn('المصحف الشريف','114 سورة — اقرأ من حيث توقفت','',()=>go(vQuran)));
 if(S.recents.length){v.appendChild(el('h2','sec','تابع ما بدأت'));
  S.recents.slice(0,5).forEach(id=>{if(byId[id])v.appendChild(itemRow(byId[id]))})}
 v.appendChild(el('h2','sec','سجل الأيام — آخر سبعة أيام'));
 const sc=card();const bars=el('div','bars');const dayNames=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
 for(let i=6;i>=0;i--){const dt=new Date();dt.setDate(dt.getDate()-i);const r=S.daily[todayKey(dt)]||{};
  const n=['morning','evening','sleep','prayer'].filter(k=>r[k]).length;
  const bar=el('div','bar');const fill=el('i');fill.style.height=(8+n*18)+'px';bar.appendChild(fill);
  bar.appendChild(el('div',null,i===0?'اليوم':dayNames[dt.getDay()]));bars.appendChild(bar)}
 sc.appendChild(bars);v.appendChild(sc);
 render(v,'home')}

/* ---------- azkar ---------- */
function vAzkar(){const v=view('الأذكار','حصن المسلم: كل الأبواب');
 const inp=el('input','search');inp.placeholder='ابحث في أبواب الأذكار…';v.appendChild(inp);
 const top=el('div');top.appendChild(rowBtn('أدعية الأنبياء','أدعية الأنبياء عليهم السلام من القرآن',prophetDuas.length+' دعاء',()=>go(()=>vItemList('أدعية الأنبياء',prophetDuas))));
 top.appendChild(rowBtn('أدعية من القرآن','كل الأدعية القرآنية مع التفسير الميسر',duaItems.length+' دعاء',()=>go(()=>vReader(1000))));
 top.appendChild(rowBtn('المصحف الشريف','114 سورة بالرسم العثماني','',()=>go(vQuran)));
 v.appendChild(top);
 v.appendChild(el('h2','sec','أبواب من حصن المسلم'));
 const list=el('div');v.appendChild(list);
 function draw(q){list.innerHTML='';const nq=norm(q);
  hisnCats.filter(c=>!nq||norm(c.ct).includes(nq)).forEach(c=>{
   list.appendChild(rowBtn(c.ct,'',c.items.length+' ذكراً',()=>go(()=>vReader(c.c))))});
  if(!list.children.length)list.appendChild(el('div','empty','لا باب بهذا الاسم، جرّب كلمة أخرى'))}
 draw('');inp.oninput=()=>draw(inp.value);
 render(v,'azkar')}

/* ---------- comfort / themes ---------- */
const THEME_ICONS={maghfira:'🤲',rahma:'💛',hidaya:'🧭',sabr:'🌿',rizq:'🌾',dhuriya:'👨‍👩‍👧',thabat:'⛰️',nasr:'🕊️',najat:'🛟',karb:'🌤️',qalb:'❤️',dunya:'🌍',hamm:'☁️',dayn:'🧾',ghadab:'🕯️',marad:'🌸'};
function vComfort(){const v=view('طمأنينة','طمأنينة للقلب — أدعية وأذكار مرتبة حسب ما في قلبك');
 v.appendChild(el('p','muted center','ماذا يشغل قلبك؟'));
 const grid=el('div','grid2');
 THEMES.forEach(t=>{const b=el('button','tile');
  b.innerHTML='<span class="ic">'+(THEME_ICONS[t.id]||'🌿')+'</span>'+esc(t.title)+'<small>'+(t.duas.length+t.cats.length)+' باباً ودعاء</small>';
  b.onclick=()=>go(()=>vTheme(t.id));grid.appendChild(b)});
 v.appendChild(grid);render(v,'comfort')}
function vTheme(id){const t=THEMES.find(x=>x.id===id);const v=view(t.title,'طمأنينة للقلب',{back:true});
 if(t.duas.length){v.appendChild(el('h2','sec','أدعية من القرآن'));
  t.duas.forEach(did=>{if(byId[did])v.appendChild(itemRow(byId[did],byId[did].r||''))})}
 if(t.cats.length){v.appendChild(el('h2','sec','أبواب من حصن المسلم'));
  t.cats.forEach(c=>{if(cats.has(c))v.appendChild(rowBtn(cats.get(c).ct,'افتح الباب كاملاً',cats.get(c).items.length+' ذكراً',()=>go(()=>vReader(c))))})}
 render(v)}

/* ---------- library ---------- */
function vLibrary(){const v=view('مكتبتي','المفضلة والمجموعات وما اطّلعت عليه');
 const inp=el('input','search');inp.placeholder='ابحث في المحفوظات…';v.appendChild(inp);
 const body=el('div');v.appendChild(body);
 function draw(q){body.innerHTML='';const nq=norm(q);
  const favs=S.favs.map(id=>byId[id]).filter(i=>i&&(!nq||i._n.includes(nq)));
  body.appendChild(el('h2','sec','المفضلة'));
  if(favs.length)favs.forEach(i=>body.appendChild(itemRow(i)));
  else body.appendChild(el('div','empty','لا مفضلة بعد — اضغط القلب على أي ذكر لحفظه هنا'));
  const mh=el('div','navrow');mh.appendChild(el('h2','sec','مجموعاتي'));
  const nb=el('button','btn small','＋ مجموعة جديدة');
  nb.onclick=()=>promptBox('مجموعة جديدة','اسم المجموعة','',name=>{S.collections.push({id:'c'+Date.now(),name,items:[]});save();draw(inp.value)});
  mh.appendChild(nb);body.appendChild(mh);
  if(S.collections.length)S.collections.forEach(c=>{
   body.appendChild(rowBtn(c.name,'',c.items.length+' ذكراً',()=>go(()=>vCollection(c.id))))});
  else body.appendChild(el('div','empty','أنشئ مجموعتك الخاصة ورتّب أذكارك كما تحب'));
  body.appendChild(el('h2','sec','ما اطّلعت عليه'));
  const rec=S.recents.map(id=>byId[id]).filter(i=>i&&(!nq||i._n.includes(nq)));
  if(rec.length)rec.slice(0,15).forEach(i=>body.appendChild(itemRow(i)));
  else body.appendChild(el('div','empty','ما اطّلعت عليه سيظهر هنا'))}
 draw('');inp.oninput=()=>draw(inp.value);render(v,'library')}
function vCollection(id){const c=S.collections.find(x=>x.id===id);if(!c)return showTab('library');
 const v=view(c.name,c.items.length+' ذكراً',{back:true});
 const tools=el('div','actions');
 const rn=el('button','act','✎ إعادة تسمية');rn.onclick=()=>promptBox('إعادة تسمية','اسم المجموعة',c.name,n=>{c.name=n;save();vCollection(id)});
 const rd=el('button','act','▶ قراءة المجموعة');rd.onclick=()=>{if(c.items.length)go(()=>vReaderList(c.name,c.items.map(i=>byId[i]).filter(Boolean),'col:'+id))};
 const del=el('button','act','🗑 حذف المجموعة');del.onclick=()=>confirmBox('حذف المجموعة','سيُحذف «'+c.name+'» نهائياً، والأذكار نفسها تبقى في التطبيق.','حذف',()=>{S.collections=S.collections.filter(x=>x.id!==id);save();back()});
 tools.append(rd,rn,del);v.appendChild(tools);
 if(!c.items.length)v.appendChild(el('div','empty','المجموعة فارغة — أضف إليها من زر «إلى مجموعة» في القارئ'));
 c.items.forEach((iid,idx)=>{const item=byId[iid];if(!item)return;
  const r=rowBtn(item.t||item.ct,item.x.slice(0,70)+'…','',()=>go(()=>vDetail(iid)));
  const up=el('button','iconbtn','↑');up.title='تقديم';up.onclick=e=>{e.stopPropagation();if(idx>0){[c.items[idx-1],c.items[idx]]=[c.items[idx],c.items[idx-1]];save();vCollection(id)}};
  const dn=el('button','iconbtn','↓');dn.title='تأخير';dn.onclick=e=>{e.stopPropagation();if(idx<c.items.length-1){[c.items[idx+1],c.items[idx]]=[c.items[idx],c.items[idx+1]];save();vCollection(id)}};
  const rm=el('button','iconbtn','✕');rm.title='إزالة';rm.onclick=e=>{e.stopPropagation();c.items.splice(idx,1);save();vCollection(id)};
  r.append(up,dn,rm);v.appendChild(r)});
 render(v)}

/* ---------- tasbeeh ---------- */
const PRESETS=['سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','أستغفر الله','سبحان الله وبحمده','سبحان الله العظيم','اللهم صلِّ وسلِّم على نبينا محمد','لا حول ولا قوة إلا بالله'];
function vTasbeeh(){const T=S.tasbeeh;if(T.today.date!==todayKey()){T.today={date:todayKey(),total:0};save()}
 const v=view('المسبحة','عدّ بقلب حاضر');
 const chips=el('div','chips');PRESETS.forEach(p=>{const c=el('button','chip'+(T.preset===p?' on':''),esc(p));
  c.onclick=()=>{T.preset=p;save();vTasbeeh()};chips.appendChild(c)});v.appendChild(chips);
 const count=T.counts[T.preset]||0,target=T.targets[T.preset]||0;
 const wrap=el('div','counterwrap');
 const big=el('button','counter tasbeeh-big');big.innerHTML=esc(T.preset)+'<b>'+count+'</b>'+(target?('الهدف '+target+' — المتبقي '+Math.max(0,target-count)):'اضغط للعدّ');
 big.onclick=()=>{T.counts[T.preset]=(T.counts[T.preset]||0)+1;T.today.total++;save();vibrate(14);
  if(target&&T.counts[T.preset]===target){vibrate([60,40,60]);toast('أتممت الهدف، تقبّل الله 🌿')}vTasbeeh()};
 wrap.appendChild(big);v.appendChild(wrap);
 if(target){const pr=el('div','progress');const pi=el('i');pi.style.width=Math.min(100,count/target*100)+'%';pr.appendChild(pi);v.appendChild(pr)}
 const info=card();info.appendChild(el('div','kv','<span>مجموع اليوم</span><b>'+T.today.total+'</b>'));
 info.appendChild(el('div','kv','<span>الهدف الحالي</span><b>'+(target||'عدّ حر')+'</b>'));v.appendChild(info);
 const acts=el('div','actions');
 const tg=el('button','act','🎯 تغيير الهدف');
 tg.onclick=()=>modal('تغيير الهدف',(b,close)=>{b.appendChild(el('p','muted','عدد مشروع:'));
  const ch=el('div','chips');[33,100,500,1000].forEach(n=>{const c=el('button','chip',String(n));
   c.onclick=()=>{T.targets[T.preset]=n;save();close();vTasbeeh()};ch.appendChild(c)});b.appendChild(ch);
  b.appendChild(el('p','muted','هدف شخصي — اكتب العدد الذي تريده. اتركه 0 للعدّ الحر:'));
  const inp=el('input','field');inp.type='number';inp.min='0';inp.value=target||0;b.appendChild(inp);
  const ok=el('button','btn','حفظ الهدف');ok.onclick=()=>{T.targets[T.preset]=Math.max(0,parseInt(inp.value)||0);save();close();vTasbeeh()};
  b.appendChild(ok)});
 const rs=el('button','act','↺ إعادة العدّاد');
 rs.onclick=()=>confirmBox('إعادة العدّاد','هل تريد إعادة العدّاد إلى الصفر؟ لن يُحذف سجل اليوم.','إعادة إلى الصفر',()=>{T.counts[T.preset]=0;save();vTasbeeh()});
 const vb=el('button','act'+(S.settings.vibrate?' on':''),'اهتزاز عند العدّ: '+(S.settings.vibrate?'يعمل':'متوقف'));
 vb.onclick=()=>{S.settings.vibrate=!S.settings.vibrate;save();vTasbeeh()};
 acts.append(tg,rs,vb);v.appendChild(acts);render(v,'tasbeeh')}

/* ---------- reader ---------- */
function itemActions(item,refresh){const a=el('div','actions');
 const fav=el('button','act'+(isFav(item.id)?' on':''),(isFav(item.id)?'♥':'♡')+' المفضلة');
 fav.onclick=()=>{toggleFav(item.id);refresh&&refresh()};
 const col=el('button','act','＋ إلى مجموعة');col.onclick=()=>collectionDialog(item.id);
 const cp=el('button','act','نسخ');cp.onclick=()=>copyText(item.x+(item.r?'\n('+item.r+')':''));
 const sh=el('button','act','مشاركة');sh.onclick=()=>shareText(item.x+'\n— من تطبيق سَكِينَة');
 const cd=el('button','act','بطاقة للمشاركة');cd.onclick=()=>shareCard(item);
 a.append(fav,col,cp,sh,cd);return a}
function sourceLine(item){if(item.k==='dua')return item.s||'القرآن الكريم';
 return 'المصدر: حصن المسلم للقحطاني'}
function markDaily(cat){const h=new Date().getHours(),d=dailyRec();
 if(cat===1){if(h<15)d.morning=true;else d.evening=true}
 else if(cat===2)d.sleep=true;else if(cat===27)d.prayer=true;
 d.count++;save()}
function vReader(cat){const c=cats.get(cat);if(!c)return;
 vReaderList(c.ct,c.items,'cat:'+cat,cat)}
function vReaderList(title,items,sessionKey,cat){if(!items.length)return;
 let sess=S.sessions[sessionKey]||{idx:0,counts:{}};S.sessions[sessionKey]=sess;
 if(sess.idx>=items.length)sess.idx=0;
 let quiet=false;
 function draw(){const item=items[sess.idx];const count=sess.counts[item.id]||0;
  const doneCount=items.filter(i=>(sess.counts[i.id]||0)>=i.n).length;
  const v=view(title,'الذكر '+(sess.idx+1)+' من '+items.length+' — أُنجز '+doneCount,{back:true});
  const pr=el('div','progress');const pi=el('i');pi.style.width=(doneCount/items.length*100)+'%';pr.appendChild(pi);v.appendChild(pr);
  const c=card();
  if(item.t)c.appendChild(el('h3','center',esc(item.t)));
  c.appendChild(el('div','dhikr'+(item.x.length>200?' long':''),esc(item.x)));
  if(item.r)c.appendChild(el('div','source',esc(item.r)));
  if(item.tf){const tf=el('details');tf.appendChild(el('summary','muted center','التفسير الميسر'));
   tf.appendChild(el('p',null,esc(item.tf)));c.appendChild(tf)}
  c.appendChild(el('div','source',esc(sourceLine(item))));v.appendChild(c);
  const wrap=el('div','counterwrap');
  const btn=el('button','counter'+(count>=item.n?' complete':''));
  btn.innerHTML=(count>=item.n?'✓ اكتمل':'اضغط للعد')+'<b>'+count+' / '+item.n+'</b>'+(count<item.n?('المتبقي '+(item.n-count)):'تقبّل الله');
  btn.onclick=()=>{if((sess.counts[item.id]||0)<item.n){sess.counts[item.id]=(sess.counts[item.id]||0)+1;vibrate();
    if(sess.counts[item.id]>=item.n){vibrate([50,40,50]);
     if(items.every(i=>(sess.counts[i.id]||0)>=i.n)){save();return completion()}}
    save();draw()}};
  wrap.appendChild(btn);v.appendChild(wrap);
  const undo=el('div','actions');const ub=el('button','act','↩ تراجع عن لمسة');
  ub.onclick=()=>{if((sess.counts[item.id]||0)>0){sess.counts[item.id]--;save();draw()}};
  const qb=el('button','act',quiet?'إنهاء القراءة الهادئة':'وضع القراءة الهادئ');
  qb.onclick=()=>{quiet=!quiet;draw()};
  undo.append(ub,qb);v.appendChild(undo);
  if(!quiet)v.appendChild(itemActions(item,draw));
  const nav=el('div','navrow');
  const prev=el('button','btn ghost','السابق');prev.disabled=sess.idx===0;
  prev.onclick=()=>{sess.idx--;persist();draw()};
  const idxBtn=el('button','act','☰ الفهرس');
  idxBtn.onclick=()=>modal('فهرس الباب',(b,close)=>{items.forEach((it,i)=>{
    b.appendChild(rowBtn((i+1)+'. '+(it.t||it.x.slice(0,50)+'…'),'',(sess.counts[it.id]||0)>=it.n?'✓':'',()=>{sess.idx=i;persist();close();draw()}))})});
  const next=el('button','btn','التالي');next.disabled=sess.idx>=items.length-1;
  next.onclick=()=>{sess.idx++;persist();draw()};
  nav.append(prev,idxBtn,next);v.appendChild(nav);
  addRecent(item.id);persist();render(v);
  document.body.classList.toggle('quiet',quiet)}
 function persist(){save();if(cat!=null){S.lastReader={cat,idx:sess.idx,title};save()}}
 function completion(){if(cat!=null)markDaily(cat);
  const v=view(title,'',{back:true});const c=card();
  c.appendChild(el('div','orn','❁ ❁ ❁'));
  c.appendChild(el('h2','center','أتممت هذا الباب، تقبّل الله منك 🌿'));
  c.appendChild(el('p','muted center','«فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ»'));
  const r=el('div','navrow');
  const again=el('button','btn ghost','إعادة الباب');again.onclick=()=>{sess.counts={};sess.idx=0;save();draw()};
  const home=el('button','btn','العودة إلى الرئيسية');home.onclick=()=>showTab('home');
  r.append(again,home);c.appendChild(r);v.appendChild(c);render(v)}
 draw()}
function vItemList(title,items){const v=view(title,items.length+' دعاء',{back:true});
 const rd=el('button','btn','▶ قراءة متصلة');rd.style.margin='8px 0';
 rd.onclick=()=>go(()=>vReaderList(title,items,'list:'+title));v.appendChild(rd);
 items.forEach(i=>v.appendChild(itemRow(i,i.r||'')));render(v)}
function vDetail(id){const item=byId[id];if(!item)return;addRecent(id);
 let count=0,quiet=false;
 function draw(){const v=view(item.t||item.ct,item.ct,{back:true});const c=card();
  c.appendChild(el('div','dhikr'+(item.x.length>200?' long':''),esc(item.x)));
  if(item.r)c.appendChild(el('div','source',esc(item.r)));
  if(item.tf){const tf=el('details');tf.appendChild(el('summary','muted center','التفسير الميسر'));
   tf.appendChild(el('p',null,esc(item.tf)));c.appendChild(tf)}
  c.appendChild(el('div','source',esc(sourceLine(item))));v.appendChild(c);
  const wrap=el('div','counterwrap');const btn=el('button','counter'+(count>=item.n?' complete':''));
  btn.innerHTML=(count>=item.n?'✓ اكتمل':'اضغط للعد')+'<b>'+count+' / '+item.n+'</b>'+(count<item.n?('المتبقي '+(item.n-count)):'تقبّل الله');
  btn.onclick=()=>{if(count<item.n){count++;vibrate();if(count>=item.n)vibrate([50,40,50]);draw()}};
  wrap.appendChild(btn);v.appendChild(wrap);
  const acts=el('div','actions');
  const ub=el('button','act','↩ تراجع');ub.onclick=()=>{if(count>0){count--;draw()}};
  const qb=el('button','act',quiet?'إنهاء القراءة الهادئة':'وضع القراءة الهادئ');qb.onclick=()=>{quiet=!quiet;draw()};
  const op=el('button','act','افتح الباب كاملاً');op.onclick=()=>go(()=>vReader(item.c));
  acts.append(ub,qb,op);v.appendChild(acts);
  if(!quiet)v.appendChild(itemActions(item,draw));
  render(v);document.body.classList.toggle('quiet',quiet)}
 draw()}

/* ---------- quran ---------- */
function vQuran(){const v=view('المصحف الشريف','الرسم العثماني — 114 سورة',{back:true});
 if(S.bookmark){const s=QURAN[S.bookmark.surah-1];
  v.appendChild(rowBtn('اقرأ من حيث توقفت','سورة '+s.name+' — الآية '+S.bookmark.ayah,'🔖',()=>go(()=>vSurah(s.n,S.bookmark.ayah))))}
 const inp=el('input','search');inp.placeholder='ابحث عن سورة…';v.appendChild(inp);
 const list=el('div');v.appendChild(list);
 function draw(q){list.innerHTML='';const nq=norm(q);
  QURAN.filter(s=>!nq||s._n.includes(nq)||String(s.n)===q.trim()).forEach(s=>{
   list.appendChild(rowBtn(s.n+'. سورة '+s.name,'',s.a.length+' آية',()=>go(()=>vSurah(s.n))))});
  if(!list.children.length)list.appendChild(el('div','empty','لا سورة بهذا الاسم'))}
 draw('');inp.oninput=()=>draw(inp.value);render(v)}
function vSurah(n,gotoAyah){const s=QURAN[n-1];const v=view('سورة '+s.name,s.a.length+' آية',{back:true});
 if(n!==9&&n!==1){const bs=el('div','center','بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ');bs.style.cssText='font-size:1.5em;margin:10px 0';v.appendChild(bs)}
 const c=card();c.style.padding='6px 10px';
 s.a.forEach((a,i)=>{const ay=i+1;const key=n+':'+ay;
  const d=el('div','ayah'+(S.favAyahs.includes(key)?' fav':'')+((S.bookmark&&S.bookmark.surah===n&&S.bookmark.ayah===ay)?' marked':''));
  d.id='ayah-'+ay;d.innerHTML=esc(a)+' <span class="num">﴿'+ay+'﴾</span>';
  d.onclick=()=>modal('سورة '+s.name+' — الآية '+ay,(b,close)=>{
   b.appendChild(el('p',null,esc(a)));
   const acts=el('div','actions');
   const bm=el('button','act','🔖 إشارة توقف');bm.onclick=()=>{S.bookmark={surah:n,ayah:ay};save();close();toast('حُفظ موضع التوقف');vSurah(n,ay)};
   const fv=el('button','act',(S.favAyahs.includes(key)?'♥':'♡')+' مفضلة');
   fv.onclick=()=>{S.favAyahs=S.favAyahs.includes(key)?S.favAyahs.filter(x=>x!==key):[...S.favAyahs,key];save();close();vSurah(n,ay)};
   const cp=el('button','act','نسخ');cp.onclick=()=>copyText(a+' (سورة '+s.name+'، الآية '+ay+')');
   const sh=el('button','act','مشاركة');sh.onclick=()=>shareText(a+'\n(سورة '+s.name+'، الآية '+ay+') — من تطبيق سَكِينَة');
   acts.append(bm,fv,cp,sh);b.appendChild(acts)});
  c.appendChild(d)});
 v.appendChild(c);
 const nav=el('div','navrow');
 const prev=el('button','btn ghost','السورة السابقة');prev.disabled=n<=1;prev.onclick=()=>vSurah(n-1);
 const next=el('button','btn','السورة التالية');next.disabled=n>=114;next.onclick=()=>vSurah(n+1);
 nav.append(prev,next);v.appendChild(nav);render(v);
 if(gotoAyah)setTimeout(()=>{const t=document.getElementById('ayah-'+gotoAyah);if(t)t.scrollIntoView({block:'center'})},80)}

/* ---------- search ---------- */
function vSearch(){const v=view('البحث','يعمل البحث دون إنترنت ويتجاوز التشكيل والهمزات',{back:true});
 const inp=el('input','search');inp.placeholder='ابحث في الأذكار والأدعية والقرآن…';v.appendChild(inp);
 const body=el('div');v.appendChild(body);
 function draw(q){body.innerHTML='';const nq=norm(q);
  if(!nq){if(S.searchHistory.length){body.appendChild(el('h2','sec','عمليات بحث سابقة'));
    const ch=el('div','chips');S.searchHistory.forEach(h=>{const c=el('button','chip',esc(h));
     c.onclick=()=>{inp.value=h;draw(h)};ch.appendChild(c)});body.appendChild(ch)}
   body.appendChild(el('div','empty','اكتب كلمة تتذكرها من الذكر أو اسم باب أو سورة'));return}
  const items=CONTENT.filter(i=>i._n.includes(nq)).slice(0,40);
  const surahs=QURAN.filter(s=>s._n.includes(nq));
  const ayahs=[];for(const s of QURAN){for(let i=0;i<s.a.length;i++){if(s._an[i].includes(nq)){ayahs.push([s,i]);if(ayahs.length>=25)break}}if(ayahs.length>=25)break}
  if(items.length){body.appendChild(el('h2','sec','الأذكار والأدعية'));
   items.forEach(i=>body.appendChild(itemRow(i)))}
  if(surahs.length){body.appendChild(el('h2','sec','السور'));
   surahs.forEach(s=>body.appendChild(rowBtn('سورة '+s.name,'',s.a.length+' آية',()=>go(()=>vSurah(s.n)))))}
  if(ayahs.length){body.appendChild(el('h2','sec','آيات'));
   ayahs.forEach(([s,i])=>body.appendChild(rowBtn(s.a[i].slice(0,80)+'…','سورة '+s.name+' — الآية '+(i+1),'',()=>go(()=>vSurah(s.n,i+1)))))}
  if(!items.length&&!surahs.length&&!ayahs.length)body.appendChild(el('div','empty','لا نتائج — جرّب كلمة أخرى'))}
 draw('');
 let deb;inp.oninput=()=>{clearTimeout(deb);deb=setTimeout(()=>{draw(inp.value);
  const q=inp.value.trim();if(q.length>1){S.searchHistory=[q,...S.searchHistory.filter(x=>x!==q)].slice(0,10);save()}},220)};
 render(v);setTimeout(()=>inp.focus(),80)}

/* ---------- settings ---------- */
function segRow(label,options,value,onPick){const wrap=el('div');wrap.appendChild(el('p',null,esc(label)));
 const seg=el('div','seg');options.forEach(([val,lab])=>{const b=el('button',val===value?'on':'',esc(lab));
  b.onclick=()=>onPick(val);seg.appendChild(b)});wrap.appendChild(seg);return wrap}
function switchRow(label,sub,value,onToggle){const r=el('div','switchrow');
 const t=el('div');t.appendChild(el('div',null,esc(label)));if(sub)t.appendChild(el('small','muted',esc(sub)));r.appendChild(t);
 const sw=el('button','switch'+(value?' on':''));sw.appendChild(el('i'));
 sw.onclick=()=>onToggle(!value);r.appendChild(sw);return r}
const REM_LABELS={morning:'تذكير أذكار الصباح',evening:'تذكير أذكار المساء',sleep:'تذكير أذكار النوم',prayer:'تذكير الأذكار بعد الصلاة'};
function vSettings(){const st=S.settings;const v=view('الإعدادات','المظهر والتذكيرات وبياناتك',{back:true});
 const c1=card();c1.appendChild(el('h3',null,'المظهر'));
 c1.appendChild(segRow('الوضع',[['light','فاتح'],['dark','داكن'],['system','حسب الجهاز']],st.appearance,val=>{st.appearance=val;save();applySettings();vSettings()}));
 c1.appendChild(segRow('لوحة الألوان',[['emerald','زمردي'],['night','ليل'],['ivory','عاج']],st.palette,val=>{st.palette=val;save();applySettings();vSettings()}));
 c1.appendChild(switchRow('تباين عالٍ','',st.contrast,val=>{st.contrast=val;save();applySettings();vSettings()}));
 c1.appendChild(el('p',null,'حجم الخط'));
 const range=el('input');range.type='range';range.min='0.85';range.max='1.45';range.step='0.05';range.value=st.fontScale;
 range.oninput=()=>{st.fontScale=parseFloat(range.value);save();applySettings()};c1.appendChild(range);
 c1.appendChild(el('div','dhikr','بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ'));
 c1.appendChild(switchRow('تقليل الحركة','',st.reduceMotion,val=>{st.reduceMotion=val;save();applySettings();vSettings()}));
 v.appendChild(c1);
 const c2=card();c2.appendChild(el('h3',null,'العدّ والاهتزاز'));
 c2.appendChild(switchRow('اهتزاز عند العدّ','',st.vibrate,val=>{st.vibrate=val;save();vSettings()}));
 c2.appendChild(switchRow('وضع الصمت (بلا اهتزاز)','',st.silent,val=>{st.silent=val;save();vSettings()}));
 v.appendChild(c2);
 const c3=card();c3.appendChild(el('h3',null,'تذكيرات الأذكار'));
 c3.appendChild(el('p','muted','في نسخة الويب تعمل التذكيرات أثناء فتح التطبيق، وتظهر كتنبيه إن سمحت بذلك. في نسخة الهاتف لاحقاً تعمل في الخلفية.'));
 Object.keys(REM_LABELS).forEach(k=>{const r=st.reminders[k];
  c3.appendChild(switchRow(REM_LABELS[k],'',r.on,val=>{r.on=val;save();
   if(val&&'Notification'in window&&Notification.permission==='default')Notification.requestPermission();
   vSettings()}));
  if(r.on){const row=el('div','switchrow');row.appendChild(el('span','muted','الوقت'));
   const ti=el('input');ti.type='time';ti.value=r.time;ti.onchange=()=>{r.time=ti.value;save();toast('حُفظ وقت التذكير')};
   row.appendChild(ti);c3.appendChild(row)}});
 v.appendChild(c3);
 const c4=card();c4.appendChild(el('h3',null,'نسخ احتياطي'));
 c4.appendChild(el('p','muted','صدّر مفضلتك ومجموعاتك وإعداداتك وسجلّك في ملف واحد، واستعده متى شئت.'));
 const acts=el('div','actions');
 const ex=el('button','act','⬇ تصدير نسخة احتياطية');
 ex.onclick=()=>{const blob=new Blob([JSON.stringify({app:'sakeenah',version:1,data:S},null,1)],{type:'application/json'});
  const a=el('a');a.href=URL.createObjectURL(blob);a.download='sakeenah-backup-'+todayKey()+'.json';a.click();
  toast('تم حفظ النسخة الاحتياطية')};
 const im=el('button','act','⬆ استعادة');
 im.onclick=()=>{const f=el('input');f.type='file';f.accept='application/json,.json';
  f.onchange=()=>{const file=f.files[0];if(!file)return;file.text().then(txt=>{
   try{const parsed=JSON.parse(txt);const data=parsed.data||parsed;
    if(!data||typeof data!=='object'||!('settings'in data))throw 0;
    S=Object.assign(structuredClone(DEF),data);
    S.settings=Object.assign(structuredClone(DEF.settings),S.settings||{});
    save();applySettings();toast('تمت الاستعادة');showTab('home')}
   catch(e){toast('الملف غير صالح، لم يتغير شيء')}})};
  f.click()};
 acts.append(ex,im);c4.appendChild(acts);
 const wipe=el('button','act','🗑 مسح بياناتي');wipe.style.color='#c0392b';
 wipe.onclick=()=>confirmBox('مسح بياناتي','سيُمسح كل شيء: المفضلة والمجموعات والسجل والإعدادات، ولا يمكن التراجع.','مسح كل شيء',()=>{
  localStorage.removeItem('sakeenah_v1');S=structuredClone(DEF);S.onboarded=true;save();applySettings();toast('مُسحت بياناتك');showTab('home')});
 c4.appendChild(wipe);v.appendChild(c4);
 v.appendChild(rowBtn('عن سَكِينَة','','',()=>go(()=>vInfo('about'))));
 v.appendChild(rowBtn('سياسة الخصوصية','','',()=>go(()=>vInfo('privacy'))));
 v.appendChild(rowBtn('المصادر','','',()=>go(()=>vInfo('sources'))));
 v.appendChild(el('p','muted center','الإصدار ١٫٠٫٠ — نسخة الويب'));
 render(v)}
function vInfo(kind){const pages={
 about:['عن سَكِينَة','سَكِينَة — رفيق قلبك في كل حين.\n\nأذكار الصباح والمساء والنوم وبعد الصلاة من حصن المسلم، أدعية من القرآن مرتبة حسب ما في قلبك، المصحف كاملاً، ومسبحة ترافقك — كل ذلك يعمل دون إنترنت وداخل جهازك.'],
 privacy:['سياسة الخصوصية','لا حسابات، لا تتبّع، لا إعلانات.\n\nلا يجمع التطبيق أي بيانات ولا يرسل شيئاً إلى أي خادم. مفضلتك ومجموعاتك وسجلّك وإعداداتك محفوظة على جهازك فقط، وأنت وحدك من يصدّرها أو يمسحها.'],
 sources:['المصادر','• الأذكار: حصن المسلم لسعيد بن علي بن وهف القحطاني (عبر مشروع Adhkar-json).\n• القرآن الكريم: نص مصحف المدينة بالرسم العثماني (مشروع Tanzil، عبر alquran.cloud)، رواية حفص.\n• تفسير الأدعية: التفسير الميسر، مجمع الملك فهد لطباعة المصحف الشريف.\n• الخط: أميري.']};
 const [title,text]=pages[kind];const v=view(title,'',{back:true});
 const c=card();const img=el('img');img.src=LOGO;img.style.cssText='width:150px;border-radius:24px;display:block;margin:0 auto 14px';c.appendChild(img);
 text.split('\n').forEach(line=>{if(line.trim())c.appendChild(el('p',null,esc(line)))});
 v.appendChild(c);render(v)}

/* ---------- onboarding ---------- */
function onboarding(){const slides=[
 ['سَكِينَة','أذكار الصباح والمساء والنوم وبعد الصلاة، بنصوص من حصن المسلم وعدّاد يرافقك'],
 ['ماذا يشغل قلبك؟','أدعية وأذكار مرتبة حسب ما في قلبك: مغفرة، رزق، صبر، تفريج كرب…'],
 ['المصحف والبحث','المصحف كاملاً وبحث عربي محلي يتجاوز التشكيل، كل ذلك داخل جهازك'],
 ['خصوصيتك محفوظة','لا حسابات، لا تتبّع، لا إعلانات. يعمل دون إنترنت وبياناتك على جهازك فقط']];
 let i=0;const o=el('div','onboard');const box=el('div','box');
 const img=el('img');img.src=LOGO;box.appendChild(img);
 const h=el('h2'),p=el('p'),dots=el('div','dots');
 slides.forEach(()=>dots.appendChild(el('i')));
 const nav=el('div','navrow');const skip=el('button','btn ghost','تخطّي');const next=el('button','btn','التالي');
 function draw(){h.textContent=slides[i][0];p.textContent=slides[i][1];
  [...dots.children].forEach((d,j)=>d.classList.toggle('on',j===i));
  next.textContent=i===slides.length-1?'ابدأ':'التالي'}
 function finish(){S.onboarded=true;save();o.remove();showTab('home')}
 skip.onclick=finish;next.onclick=()=>{if(i<slides.length-1){i++;draw()}else finish()};
 nav.append(skip,next);box.append(h,p,dots,nav);o.appendChild(box);document.body.appendChild(o);draw()}

/* ---------- reminders while open ---------- */
const firedReminders={};
setInterval(()=>{const now=new Date();const hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
 Object.entries(S.settings.reminders).forEach(([k,r])=>{const key=todayKey()+k;
  if(r.on&&r.time===hm&&!firedReminders[key]){firedReminders[key]=1;
   const msg=REM_LABELS[k]+' — حان وقت وردك 🌿';toast(msg);vibrate([80,50,80]);
   if('Notification'in window&&Notification.permission==='granted')new Notification('سَكِينَة',{body:msg})}})},30000);

/* ---------- init ---------- */
document.querySelectorAll('#bottomnav button').forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
applySettings();
if(!S.onboarded)onboarding();else showTab('home');
