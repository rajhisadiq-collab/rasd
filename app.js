'use strict';
/* =========================================================
   رصد — متابعة العقود والمشروعات (نسخة تجريبية بواجهة أمين)
   البيانات وهمية وتُحفظ في متصفحك فقط (localStorage)
   ========================================================= */
const ICONS={"alert":"<path d=\"M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z\"/><path d=\"M12 9v4M12 17h.01\"/>","users2":"<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2 21a7 7 0 0 1 14 0\"/><circle cx=\"17\" cy=\"9\" r=\"2.8\"/><path d=\"M16 14.2A6 6 0 0 1 22 20\"/>","chev":"<path d=\"m6 9 6 6 6-6\"/>","like":"<path d=\"M7 10v11H3V10z\"/><path d=\"M7 10l4-8a3 3 0 0 1 3 3v4h5.5a2 2 0 0 1 2 2.3l-1.4 8a2 2 0 0 1-2 1.7H7\"/>","mic":"<rect x=\"9\" y=\"2\" width=\"6\" height=\"12\" rx=\"3\"/><path d=\"M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8\"/>","home":"<path d=\"M3 10.5 12 3l9 7.5\"/><path d=\"M5 9.5V21h14V9.5\"/><path d=\"M10 21v-6h4v6\"/>","pen":"<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z\"/>","send":"<path d=\"m22 2-7 20-4-9-9-4Z\"/><path d=\"M22 2 11 13\"/>","inbox":"<path d=\"M22 12h-6l-2 3h-4l-2-3H2\"/><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/>","chart":"<path d=\"M3 3v18h18\"/><path d=\"M8 17v-4\"/><path d=\"M13 17V9\"/><path d=\"M18 17V6\"/>","user":"<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>","users":"<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2 21a7 7 0 0 1 14 0\"/><path d=\"M16 4.5a3.5 3.5 0 0 1 0 7\"/><path d=\"M18 14a6 6 0 0 1 4 7\"/>","gear":"<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z\"/>","calendar":"<rect x=\"3\" y=\"4.5\" width=\"18\" height=\"16.5\" rx=\"2\"/><path d=\"M16 2.5v4M8 2.5v4M3 10h18\"/>","clipboard":"<rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"M9 12h6M9 16h4\"/>","file":"<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M14 2v6h6M8 13h8M8 17h5\"/>","leave":"<rect x=\"3\" y=\"4.5\" width=\"18\" height=\"16.5\" rx=\"2\"/><path d=\"M16 2.5v4M8 2.5v4M3 10h18\"/><path d=\"m9 15.5 2 2 4-4\"/>","exit":"<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><path d=\"m16 17 5-5-5-5M21 12H9\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","bell":"<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"/>","print":"<path d=\"M6 9V2h12v7\"/><path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\"/>","download":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5M12 15V3\"/>","plus":"<path d=\"M12 5v14M5 12h14\"/>","key":"<circle cx=\"7.5\" cy=\"15.5\" r=\"5.5\"/><path d=\"m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3\"/>","sign":"<path d=\"M3 17c3-3 4-9 6-9s-1 9 2 9 3-4 5-4 2 3 5 3\"/><path d=\"M3 21h18\"/>","search":"<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m21 21-4.3-4.3\"/>","menu":"<path d=\"M4 6h16M4 12h16M4 18h16\"/>","award":"<circle cx=\"12\" cy=\"8\" r=\"6\"/><path d=\"M15.5 13 17 22l-5-3-5 3 1.5-9\"/>","moon":"<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>","trash":"<path d=\"M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6\"/>","eye":"<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","dot":"<circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/>","briefcase":"<rect x=\"2\" y=\"7\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/>","msg":"<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>","info":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 16v-4M12 8h.01\"/>","logout":"<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><path d=\"m16 17 5-5-5-5M21 12H9\"/>","hourglass":"<path d=\"M6 2h12M6 22h12M7 2c0 5 10 5 10 10S7 17 7 22M17 2c0 5-10 5-10 10s10 5 10 10\"/>","clip":"<path d=\"m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5\"/>","play":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m10 8.5 5.5 3.5-5.5 3.5z\"/>","refresh":"<path d=\"M20 11a8 8 0 0 0-14.9-3.5L4 9\"/><path d=\"M4 4v5h5\"/><path d=\"M4 13a8 8 0 0 0 14.9 3.5L20 15\"/><path d=\"M20 20v-5h-5\"/>","x":"<path d=\"M18 6 6 18M6 6l12 12\"/>","star":"<path d=\"m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z\"/>","undo":"<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h11a5 5 0 0 1 0 10h-3\"/>","report":"<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M14 2v6h6\"/><path d=\"m9 15 2 2 4-4\"/>","copy":"<rect x=\"8\" y=\"8\" width=\"13\" height=\"13\" rx=\"2\"/><path d=\"M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3\"/>","bellx":"<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"/>","phone":"<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2.5\"/><path d=\"M11 18h2\"/>","share":"<path d=\"M12 3v12\"/><path d=\"m8 7 4-4 4 4\"/><path d=\"M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7\"/>","plusq":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"4\"/><path d=\"M12 8v8M8 12h8\"/>","book":"<path d=\"M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z\"/><path d=\"M4 21.5A2.5 2.5 0 0 1 6.5 19H20\"/><path d=\"M9 7h7M9 11h5\"/>","shield":"<path d=\"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z\"/><path d=\"M12 8v5M12 16.5v.01\"/>"};
const APP={name:'رصد',tag:'منظومة متابعة العقود والمشروعات',short:'متابعة العقود والمشروعات'};
const MONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const KEY='rasd_demo_v2',SESSION='rasd_demo_user',DAY=86400000,LIMIT=30,DEMO_PW='1234';
const USERS={
  amina:{id:1,u:'amina',name:'الأمينة الإدارية',role:'sec'},
  gm:{id:2,u:'gm',name:'المدير العام',role:'gm'},
  fahs:{id:3,u:'fahs',name:'نصرالدين سليمان',role:'fahs'}};
const ROLE={sec:'أمينة إدارية',gm:'المدير العام',fahs:'مدير إدارة فحص العقود'};
const DEPS={fahs:{name:'إدارة فحص العقود',mgr:'أ. نصرالدين سليمان',lead:true},pay:{name:'إدارة مراجعة الدفعات',mgr:'أ. ناصر دايرالليل'},exec:{name:'إدارة متابعة تنفيذ المشروعات',mgr:'أ. يوسف الشهوبي'}};
const ST={gm:['عند المدير العام','ch-gold'],study:['قيد الدراسة','ch-info'],approved:['موافق عليه','ch-ok'],rejected:['مرفوض','ch-bad']};
const AVC=['#0f6b62','#1d4ed8','#7c3aed','#be185d','#c2410c','#0e7490'];

const I=(n,s=20)=>`<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]||''}</svg>`;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const p2=n=>String(n).padStart(2,'0');
const initials=n=>{const p=(n||'').trim().split(/\s+/),f=w=>!w?'':(w.startsWith('ال')&&w.length>3?w[2]:w[0]);return f(p[0])+f(p[1]);};
const av=(u,size=40)=>`<div class="av" style="background:${AVC[u.id%AVC.length]};width:${size}px;height:${size}px">${esc(initials(u.name))}</div>`;
const uid=()=>Math.random().toString(36).slice(2,10);
const money=v=>Number(v||0).toLocaleString('en-US')+' د.ل';
const userBy=u=>Object.values(USERS).find(x=>x.u===u);

let D,ME=null,PAGE='dash',CTAB='act',MS=[];
const now=()=>Date.now()+(D?D.dayOffset:0)*DAY;
const isoD=ms=>{const d=new Date(ms);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());};
const dmy=ms=>{const d=new Date(ms);return d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear();};
const dLong=ms=>{const d=new Date(ms);return d.getDate()+' '+MONTHS[d.getMonth()]+' '+d.getFullYear();};
function timeAgo(ms){const s=(now()-ms)/1000;if(s<60)return 'الآن';if(s<3600)return 'منذ '+Math.floor(s/60)+' د';if(s<86400)return 'منذ '+Math.floor(s/3600)+' س';return dmy(ms);}
function save(){try{localStorage.setItem(KEY,JSON.stringify(D));}catch(e){toast('تعذّر الحفظ في المتصفح',1);}}

/* ---------------- تفقيط ---------------- */
const ONES=['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'];
const TENS=['','','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'];
const HUND=['','مائة','مائتان','ثلاثمائة','أربعمائة','خمسمائة','ستمائة','سبعمائة','ثمانمائة','تسعمائة'];
function u1000(n){const h=Math.floor(n/100),r=n%100,p=[];if(h)p.push(HUND[h]);if(r)p.push(r<20?ONES[r]:(r%10?ONES[r%10]+' و'+TENS[Math.floor(r/10)]:TENS[Math.floor(r/10)]));return p.join(' و');}
function scaleW(n,f){if(n===1)return f[0];if(n===2)return f[1];const r=n%100;if((n>=3&&n<=10)||(n>100&&r>=3&&r<=10))return u1000(n)+' '+f[2];return u1000(n)+' '+f[0];}
function tafqeet(v){const n=Math.floor(Number(v)||0);if(!n)return '';if(n>=1e12)return '';
  const F=[['مليار','ملياران','مليارات'],['مليون','مليونان','ملايين'],['ألف','ألفان','آلاف']],g=[Math.floor(n/1e9),Math.floor(n/1e6)%1000,Math.floor(n/1e3)%1000,n%1000],p=[];
  g.forEach((x,i)=>{if(x)p.push(i<3?scaleW(x,F[i]):u1000(x));});return p.join(' و')+' دينار ليبي لا غير';}

/* ---------------- البيانات التجريبية ---------------- */
function seed(){
  const t=Date.now();
  const m=(name,ents)=>({id:uid(),name,entities:ents.map(([en,ps])=>({id:uid(),name:en,projects:ps.map(p=>({id:uid(),name:p}))}))});
  const M=[m('وزارة الصحة',[['جهاز تنفيذ مشروعات الصحة',['صيانة مستشفى طرابلس المركزي','مركز صحي — سوق الجمعة']]]),
    m('وزارة المواصلات',[['مصلحة الطرق والجسور',['إعادة رصف طريق الشط']]]),
    m('وزارة الإسكان والتعمير',[['جهاز الإسكان والمرافق',['200 وحدة سكنية — تاجوراء']]])];
  D={v:2,dayOffset:0,seq:3,ministries:M,contracts:[],notifs:[]};
  const mk=(mi,ago,o)=>Object.assign({id:uid(),ministryId:mi.id,entityId:mi.entities[0].id,createdAt:t-ago*DAY,createdBy:'amina',owner:mi.entities[0].name,addition:'',notes:'',
    annotation:'',referred:[],depNotes:{},decision:null,payments:[],messages:[],log:[],addressed:false,a25:false,aExp:false},o);
  const [h,tr,ho]=M;
  const c1=mk(tr,32,{no:'رصد-2026-0001',projectId:tr.entities[0].projects[0].id,number:'ع/2026/091',value:12300000,company:'شركة الطرق الحديثة',location:'طرابلس — طريق الشط',ref:'م ط ج/4471',refDate:isoD(t-33*DAY),status:'study',referred:['fahs','pay','exec'],annotation:'يُحال للدراسة وإبداء الرأي، وتتولى إدارة فحص العقود إصدار القرار.'});
  const c2=mk(h,27,{no:'رصد-2026-0002',projectId:h.entities[0].projects[0].id,number:'ع/2026/118',value:4850000,company:'شركة البناء الحديث',location:'طرابلس — شارع الزاوية',ref:'ج ت ص/1290',refDate:isoD(t-28*DAY),status:'study',referred:['fahs','pay','exec'],annotation:'للدراسة العاجلة.',
    depNotes:{pay:{text:'جدول الدفعات لا يتضمن نسبة الضمان المحتجزة. توصية: إضافة بند ضمان 5%.',at:t-7*DAY}}});
  const c3=mk(ho,12,{no:'رصد-2026-0003',projectId:ho.entities[0].projects[0].id,number:'ع/2026/140',value:38600000,company:'الشركة الوطنية للإنشاءات',location:'تاجوراء',ref:'ج إ م/7702',refDate:isoD(t-13*DAY),status:'approved',referred:['fahs','exec'],annotation:'يُحال لفحص العقود ومتابعة التنفيذ.',
    decision:{type:'approve',notes:'لا مانع من التعاقد وفق الشروط المرفقة.',by:'fahs',at:t-4*DAY}});
  c3.payments.push({id:uid(),n:1,value:970000,ref:'ج إ م/7811',refDate:isoD(t-2*DAY),at:t-2*DAY,by:'amina',comments:[]});
  [c1,c2,c3].forEach(c=>c.log.push({at:c.createdAt,by:'amina',text:'أُضيف العقد وبدأ عدّاد المهلة'}));
  D.contracts=[c1,c2,c3];
}
function load(){try{D=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){D=null;}if(!D||D.v!==2){seed();save();}}

/* ---------------- المهلة والإشعارات ---------------- */
function timer(c){const end=c.decision?c.decision.at:now(),el=Math.max(1,Math.floor((end-c.createdAt)/DAY)+1),left=LIMIT-el;
  let k='g';if(el>LIMIT)k='r';else if(el>=26)k='o';else if(el>=21)k='y';
  const ch={g:'ch-ok',y:'ch-warn',o:'ch-em',r:'ch-bad'}[k];
  const label=c.decision?'أُنجز في '+el+' يوماً':el>LIMIT?'منتهي · '+el:'اليوم '+el+' من 30';
  return {el,left,k,ch,label,done:!!c.decision,deadline:c.createdAt+(LIMIT-1)*DAY};}
function notify(to,title,body,kind,cid){[].concat(to).forEach(u=>D.notifs.push({id:uid(),to:u,title,body,kind,cid,at:now(),read:false}));}
function logc(c,text){c.log.push({at:now(),by:ME.u,text});}
function checkDeadlines(){let ch=false;D.contracts.forEach(c=>{if(c.decision||c.status==='gm'&&!c.referred)return;const t=timer(c);
  if(t.el>=25&&!c.a25){notify(c.referred.includes('fahs')?['gm','fahs']:['gm'],'تنبيه مهلة — '+c.no,'وصل العقد اليوم '+t.el+' من 30 دون قرار','remind',c.id);c.a25=true;ch=true;}
  if(t.el>LIMIT&&!c.aExp){notify(['gm','fahs','amina'],'انتهت المهلة — '+c.no,'تجاوز العقد 30 يوماً دون قرار','remind',c.id);c.aExp=true;ch=true;}});if(ch)save();}
const unread=()=>D.notifs.filter(n=>n.to===ME.u&&!n.read).length;
const visible=c=>ME.role!=='fahs'||c.referred.includes('fahs');
function needsAction(c){if(ME.role==='gm')return c.status==='gm'||(c.status==='rejected'&&!c.addressed);if(ME.role==='fahs')return c.status==='study'&&c.referred.includes('fahs');return false;}
function names(c){const m=D.ministries.find(x=>x.id===c.ministryId)||{entities:[]},e=m.entities.find(x=>x.id===c.entityId)||{projects:[]},p=e.projects.find(x=>x.id===c.projectId)||{};return {m:m.name||'—',e:e.name||'—',p:p.name||'—'};}

/* ---------------- أدوات الواجهة (من أمين) ---------------- */
function toast(msg,bad){const t=$('#toast');t.textContent=msg;t.className='toast on'+(bad?' bad':'');clearTimeout(toast._t);toast._t=setTimeout(()=>t.className='toast',2400);}
function modal(title,body,foot='',cls=''){const w=document.createElement('div');w.className='modal-wrap';
  w.innerHTML=`<div class="modal ${cls}"><div class="mh"><h3>${title}</h3><button class="x" data-x aria-label="إغلاق">✕</button></div><div class="mb2">${body}</div>${foot?`<div class="mf">${foot}</div>`:''}</div>`;
  $('#modalRoot').appendChild(w);MS.push(w);w.addEventListener('click',e=>{if(e.target===w||e.target.closest('[data-x]'))closeModal(w);});return w;}
function closeModal(w){w=w||MS[MS.length-1];if(!w)return;const i=MS.indexOf(w);if(i>=0)MS.splice(i,1);w.style.opacity='0';w.style.transition='.2s';setTimeout(()=>w.remove(),200);}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&MS.length)closeModal();});
function kick(root=document){requestAnimationFrame(()=>requestAnimationFrame(()=>$$('[data-count]',root).forEach(el=>{const to=+el.dataset.count;el.removeAttribute('data-count');const t0=performance.now();
  (function st(t){const k=Math.min(1,(t-t0)/850),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(st);})(t0);})));}
const LOGO=(id='lg')=>`<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4d58d"/><stop offset="1" stop-color="#b98a2e"/></linearGradient></defs><path class="l1" d="M32 5 L54 13 V31 C54 45 44 55 32 59 C20 55 10 45 10 31 V13 Z" fill="rgba(255,255,255,.04)" stroke="url(#${id})" stroke-width="3.2" stroke-linejoin="round"/><circle class="l2" cx="30" cy="30" r="9" fill="none" stroke="#fff" stroke-width="4"/><path class="l2" d="M37 37 L44 44" stroke="#fff" stroke-width="4.2" stroke-linecap="round"/></svg>`;
function words(t,base,cls=''){return t.split(' ').map((w,i)=>`<span class="w ${cls}" style="animation-delay:${base+i*140}ms">${esc(w)}</span>`).join(' ');}
function authLayout(hero,form){return `<div class="auth"><canvas id="fx"></canvas><div class="aurora"><i></i><i></i><i></i></div>
  <div class="auth-in"><div class="hero">${hero}</div><div class="auth-card" id="acard">${form}<div class="okmark"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="23"/><path d="M15 27 L23 35 L38 18"/></svg></div></div></div></div>`;}
function startFx(){const c=$('#fx');if(!c)return;const ctx=c.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let w=0,h=0,pts=[],mouse={x:-9999,y:-9999};
  const size=()=>{const d=Math.min(2,devicePixelRatio||1);w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;ctx.setTransform(d,0,0,d,0,0);
    const n=Math.max(28,Math.min(85,Math.floor(w*h/15000)));pts=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.45,r:Math.random()*1.7+.6}));};
  const step=()=>{if(!document.body.contains(c)){removeEventListener('resize',size);return;}ctx.clearRect(0,0,w,h);
    for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;const dx=mouse.x-p.x,dy=mouse.y-p.y,d=Math.hypot(dx,dy);if(d<150){p.x+=dx*.012;p.y+=dy*.012;}}
    for(let i=0;i<pts.length;i++){const a=pts[i];for(let j=i+1;j<pts.length;j++){const b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<125){ctx.strokeStyle=`rgba(233,196,106,${(1-d/125)*.32})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}
      ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,7);ctx.fill();}
    if(!reduce)requestAnimationFrame(step);};
  size();addEventListener('resize',size);const host=c.parentElement;
  host.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top};});host.addEventListener('pointerleave',()=>mouse={x:-9999,y:-9999});step();}
function pwField(name,label){return `<div class="field"><label>${label}</label><div class="pw"><input class="inp" name="${name}" type="password" dir="ltr" autocomplete="current-password" required><button type="button" class="eye" tabindex="-1" aria-label="إظهار">${I('eye',18)}</button></div></div>`;}
document.addEventListener('click',e=>{const b=e.target.closest('.eye');if(!b)return;const i=b.previousElementSibling;i.type=i.type==='password'?'text':'password';b.classList.toggle('on',i.type!=='password');});

/* ---------------- الدخول ---------------- */
function renderLogin(){
  document.title='تسجيل الدخول — '+APP.name;
  $('#app').innerHTML=authLayout(`<div class="logo-wrap">${LOGO()}</div><h1>${words(APP.name,500,'gold')}</h1>
    <p class="tag">${esc(APP.tag)}<br>هيئة الرقابة الإدارية</p>
    <div class="chips"><span style="animation-delay:1.5s">العقود والمشروعات</span><span style="animation-delay:1.65s">مهلة 30 يوماً</span><span style="animation-delay:1.8s">الإحالة والدراسة</span><span style="animation-delay:1.95s">الدفعات</span></div>`,
    `<form id="lf" autocomplete="on"><h2>تسجيل الدخول</h2><div class="sub">نسخة تجريبية — بيانات وهمية</div>
      <div class="field"><label>اسم المستخدم (حساب الدومين)</label><input class="inp" name="u" autocomplete="username" dir="ltr" autocapitalize="none" spellcheck="false" required></div>
      ${pwField('p','كلمة المرور')}
      <div class="err" id="lerr"></div>
      <button class="btn btn-p btn-block" id="lbtn">دخول</button>
      <div class="democ" aria-label="حسابات تجريبية">${Object.values(USERS).map(u=>`<button type="button" data-demo="${u.u}">${esc(ROLE[u.role])} · <b dir="ltr">${u.u}</b></button>`).join('')}</div>
      <div class="muted" style="font-size:12px;margin-top:8px">كلمة المرور التجريبية لكل الحسابات: <b>${DEMO_PW}</b></div></form>`);
  startFx();
  $$('[data-demo]').forEach(b=>b.onclick=()=>{const f=$('#lf');f.u.value=b.dataset.demo;f.p.value=DEMO_PW;f.p.focus();});
  $('#lf').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,u=userBy(f.u.value.trim().toLowerCase());
    if(!u||f.p.value!==DEMO_PW){$('#lerr').textContent='اسم المستخدم أو كلمة المرور غير صحيحة';const c=$('#acard');c.classList.remove('shake');c.offsetWidth;c.classList.add('shake');f.p.select();return;}
    const b=$('#lbtn');b.disabled=true;b.innerHTML='<span class="spin dark"></span>';
    const c=$('#acard');c.style.transform='';c.classList.add('ok');await new Promise(r=>setTimeout(r,900));
    ME=u;try{sessionStorage.setItem(SESSION,u.u);}catch(x){}PAGE=NAV()[0].id;renderShell();});
}
function logout(){ME=null;try{sessionStorage.removeItem(SESSION);}catch(e){}MS.slice().forEach(w=>closeModal(w));renderLogin();}
function confirmLogout(){const w=modal('تسجيل الخروج','<div style="font-size:15px">هل تريد تسجيل الخروج من حسابك؟</div>',`<button class="btn btn-g" data-x>إلغاء</button><button class="btn btn-bad" id="lgo">${I('logout',16)} تسجيل الخروج</button>`,'sm');
  $('#lgo',w).onclick=()=>{closeModal(w);logout();};}

/* ---------------- الهيكل (نفس أمين) ---------------- */
function NAV(){const r=ME.role,L=[{id:'dash',ic:'home',t:r==='gm'?'لوحة التحكم':'الرئيسية'},{id:'contracts',ic:'inbox',t:'العقود',b:1}];
  if(r==='sec')L.push({id:'new',ic:'plus',t:'عقد جديد'},{id:'config',ic:'gear',t:'التكوين'});
  L.push({id:'daily',ic:'calendar',t:'الأعمال اليومية'},{id:'leaves',ic:'leave',t:'الإجازات'},{id:'announce',ic:'msg',t:'الإعلانات'},{id:'summary',ic:'chart',t:'الملخص السنوي'});return L;}
const TITLES={dash:['الرئيسية',''],contracts:['العقود','الواردة من الوزارات والجهات'],new:['عقد جديد','يبدأ عدّاد المهلة لحظة الحفظ'],config:['التكوين','الوزارات › الجهات › المشاريع'],
  daily:['الأعمال اليومية','مثل أمين'],leaves:['الإجازات','مثل أمين'],announce:['الإعلانات','مثل أمين'],summary:['الملخص السنوي','مثل أمين']};
function badge(n){return n.b?D.contracts.filter(c=>visible(c)&&needsAction(c)).length:0;}
function renderShell(){const u=ME;
  $('#app').innerHTML=`<div class="shell">
    <aside class="side" id="side">
      <div class="side-h"><div class="seal">${LOGO('lgs')}</div><div><b>${esc(APP.name)}</b><small>${esc(APP.short)}</small></div></div>
      <nav class="nav" id="nav"></nav>
      <div class="side-f"><div class="me">${av(u,38)}<div><b>${esc(u.name)}</b><small>${ROLE[u.role]}</small></div></div>
        <div class="row"><button id="themeB">${I('moon',16)} الوضع</button><button id="outB">${I('logout',16)} خروج</button></div>
        <div class="row demo-side"><button data-day="1">+1 يوم</button><button data-day="5">+5 أيام</button><button class="rzB">إعادة البيانات</button></div></div>
    </aside>
    <div class="scrim" id="scrim"></div>
    <main class="main"><header class="top"><button class="burger" id="burger" aria-label="القائمة">${I('menu')}</button><div><h2 id="ptitle"></h2><div class="crumb" id="pcrumb"></div></div><div class="sp"></div><div id="ptools"></div>
      <div class="hacts"><button class="hbtn" id="bellB" title="الإشعارات">${I('bellx',20)}<span class="bd" style="display:none"></span></button><button class="hbtn hme" id="meB" title="حسابي">${av(u,34)}</button></div></header>
      <section class="page" id="page"></section></main><nav class="bnav" id="bnav"></nav></div>
    <div class="demo-bar"><b>تجريبي</b> تقديم الوقت: <button class="btn btn-g btn-s" data-day="1">+1 يوم</button><button class="btn btn-g btn-s" data-day="5">+5 أيام</button><button class="btn btn-g btn-s rzB">إعادة البيانات</button><span id="offs" class="muted"></span></div>`;
  $('#outB').onclick=confirmLogout;$('#bellB').onclick=openBell;$('#meB').onclick=openMe;$('#themeB').onclick=toggleTheme;
  const side=$('#side'),scrim=$('#scrim');$('#burger').onclick=()=>{side.classList.add('open');scrim.classList.add('on');};
  scrim.onclick=()=>{side.classList.remove('open');scrim.classList.remove('on');};
  $('#bnav').addEventListener('click',e=>{if(e.target.closest('[data-more]')){side.classList.add('open');scrim.classList.add('on');}});
  $$('.rzB').forEach(b=>b.onclick=()=>{const w=modal('إعادة البيانات التجريبية','<div>سيتم مسح كل ما أدخلته في هذا المتصفح والرجوع للبيانات الأولى.</div>',`<button class="btn btn-g" data-x>إلغاء</button><button class="btn btn-bad" id="rz">إعادة</button>`,'sm');
    $('#rz',w).onclick=()=>{closeModal(w);seed();save();toast('تمت إعادة البيانات');go(PAGE);};});
  go(PAGE);}
function renderNav(){const N=NAV(),bn=N.length<=5?N:[...N.slice(0,4),{id:'_more',ic:'menu',t:'المزيد'}];
  $('#bnav').innerHTML=bn.map(n=>{const c=badge(n),on=n.id==='_more'?!N.slice(0,4).some(x=>x.id===PAGE):PAGE===n.id;
    return `<a class="${on?'on':''}" ${n.id==='_more'?'data-more':`data-go="${n.id}"`}><span class="ic">${I(n.ic)}</span><span>${n.t}</span>${c?`<span class="bd">${c}</span>`:''}</a>`;}).join('');
  $('#nav').innerHTML=N.map((n,i)=>{const c=badge(n);return `${i===N.length-4?'<div class="nav-sec" style="padding:14px 12px 6px;font-size:11px;opacity:.5">من منظومة أمين</div>':''}<a class="${PAGE===n.id?'on':''}" data-go="${n.id}"><span class="ic">${I(n.ic)}</span>${n.t}${c?`<span class="bd">${c}</span>`:''}</a>`;}).join('');
  const b=$('#bellB .bd'),n=unread();if(b){b.textContent=n>99?'99+':n;b.style.display=n?'':'none';}
  const o=$('#offs');if(o)o.textContent=D.dayOffset?'(مقدَّم '+D.dayOffset+' يوماً)':'';}
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(!a||!ME)return;e.preventDefault();go(a.dataset.go);$('#side')?.classList.remove('open');$('#scrim')?.classList.remove('on');});
document.addEventListener('click',e=>{const b=e.target.closest('[data-day]');if(!b||!ME)return;D.dayOffset+=+b.dataset.day;save();toast('تم تقديم الوقت '+b.dataset.day+' يوم');go(PAGE,true);});
function go(page,soft){PAGE=page;checkDeadlines();renderNav();const [t,c]=TITLES[page]||[page,''];
  $('#ptitle').textContent=page==='dash'&&ME.role==='gm'?'لوحة التحكم':t;$('#pcrumb').textContent=c||ROLE[ME.role]+' · '+ME.name;document.title=t+' — '+APP.name;
  $('#ptools').innerHTML=ME.role==='sec'&&['dash','contracts'].includes(page)?`<button class="btn btn-p btn-s" data-go="new">${I('plus',16)} عقد جديد</button>`:'';
  const pg=$('#page');if(!soft){pg.style.animation='none';pg.offsetHeight;pg.style.animation='';}
  PAGES[page]();kick(pg);}
function toggleTheme(){const r=document.documentElement,d=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=d?'light':'dark';try{localStorage.setItem('theme',r.dataset.theme);}catch(e){}}

/* ---------------- الإشعارات (نفس أمين) ---------------- */
function closePop(){$$('.hpop').forEach(x=>x.remove());}
document.addEventListener('click',e=>{if(!e.target.closest('.hpop')&&!e.target.closest('.hbtn'))closePop();});
const NIC={new:'file',refer:'send',decision:'check',pay:'download',msg:'msg',remind:'clock'};
function openBell(){if($('#npop')){closePop();return;}closePop();
  const L=D.notifs.filter(n=>n.to===ME.u).sort((a,b)=>b.at-a.at);
  const p=document.createElement('div');p.className='hpop npop';p.id='npop';
  p.innerHTML=`<div class="hp-h"><b>الإشعارات</b><button class="btn btn-g btn-s" id="nall">تعليم الكل كمقروء</button></div><div class="hp-l">${L.length?L.map(n=>`<div class="ni ${n.read?'':'unread'}" data-ni="${n.id}"><span class="nic k-${n.kind==='remind'?'remind':n.kind==='decision'?'report':n.kind==='refer'?'task':'req'}">${I(NIC[n.kind]||'bellx',17)}</span>
    <div class="nt"><b>${esc(n.title)}</b>${n.body?`<small>${esc(n.body)}</small>`:''}<em>${timeAgo(n.at)}</em></div></div>`).join(''):`<div class="empty" style="padding:30px"><div class="e">${I('bellx',30)}</div>لا توجد إشعارات</div>`}</div>`;
  document.body.appendChild(p);
  $('#nall',p).onclick=()=>{L.forEach(n=>n.read=true);save();$$('.ni',p).forEach(x=>x.classList.remove('unread'));renderNav();};
  $$('[data-ni]',p).forEach(el=>el.onclick=()=>{const n=L.find(x=>x.id===el.dataset.ni);n.read=true;save();closePop();renderNav();if(n.cid)openContract(n.cid);});}
function openMe(){if($('#mpop')){closePop();return;}closePop();const u=ME,p=document.createElement('div');p.className='hpop mpop';p.id='mpop';
  p.innerHTML=`<div class="mp-u">${av(u,44)}<div><b>${esc(u.name)}</b><small>${ROLE[u.role]}</small></div></div>
    <button data-mp="theme">${I('moon',18)} الوضع الليلي / النهاري</button><button data-mp="out" class="out">${I('logout',18)} تسجيل الخروج</button>`;
  document.body.appendChild(p);p.onclick=e=>{const b=e.target.closest('[data-mp]');if(!b)return;closePop();if(b.dataset.mp==='theme')toggleTheme();else confirmLogout();};}

/* =========================================================
   الصفحات
   ========================================================= */
const PAGES={};
function stepsHtml(c){const s=[['الإضافة',true],['المدير العام',c.status!=='gm'],['الدراسة',!!c.decision],['القرار',!!c.decision,c.status==='rejected'],['الدفعات',c.payments.length>0]];
  return `<div class="steps">${s.map(([t,d,no],i)=>`<div class="step ${no?'no':d?'done':''}"><div class="c">${no?'✕':d?'✓':i+1}</div>${t}</div>`).join('')}</div>`;}
function cRow(c,i){const n=names(c),t=timer(c),st=ST[c.status];
  return `<div class="req-row" style="animation-delay:${i*35}ms" data-c="${c.id}"><div class="req-ic">${I('briefcase')}</div>
    <div style="min-width:0"><b>${esc(n.p)}</b> <span class="chip ${t.ch}">${t.label}</span>
      <div class="muted" style="font-size:13px">${esc(n.m)} › ${esc(n.e)} · ${money(c.value)} · الإشاري ${esc(c.ref)}</div>${stepsHtml(c)}</div>
    <div style="text-align:left"><span class="chip ${st[1]}">${st[0]}</span>${needsAction(c)?'<div class="chip ch-gold mt">'+I('bell',14)+' بحاجة إجرائك</div>':''}<div class="muted" style="font-size:11px;margin-top:6px">${esc(c.no)} · ${dmy(c.createdAt)}</div></div></div>`;}
const sorted=L=>L.slice().sort((a,b)=>(a.decision?1:0)-(b.decision?1:0)||timer(b).el-timer(a).el);
function bindRows(){$$('[data-c]').forEach(el=>el.onclick=()=>openContract(el.dataset.c));}

PAGES.dash=()=>{const L=D.contracts.filter(visible),open=L.filter(c=>!c.decision);
  const act=sorted(L.filter(needsAction)),near=sorted(open.filter(c=>timer(c).el>=21)),pays=L.flatMap(c=>c.payments.map(p=>({p,c}))).sort((a,b)=>b.p.at-a.p.at).slice(0,5);
  const k=[['بانتظار التهميش',L.filter(c=>c.status==='gm').length,'var(--gold-soft)','file'],['قيد الدراسة',L.filter(c=>c.status==='study').length,'var(--info-soft)','hourglass'],
    ['قاربت على الانتهاء',open.filter(c=>{const e=timer(c).el;return e>=26&&e<=LIMIT;}).length,'var(--em-soft)','clock'],['منتهية المهلة',open.filter(c=>timer(c).el>LIMIT).length,'var(--bad-soft)','alert']];
  const empty=(ic,t)=>`<div class="empty"><div class="e">${I(ic,34)}</div>${t}</div>`;
  $('#page').innerHTML=`
  <div class="card" style="background:var(--navy);color:#fff;border:none;display:flex;align-items:center;gap:16px;flex-wrap:wrap" >
    <div style="flex:1;min-width:180px"><div style="opacity:.7;font-size:13px">أهلاً بك</div><div style="font-size:22px;font-weight:800">${esc(ME.role==='gm'?'السيد المدير العام':ME.name)}</div>
    <div style="opacity:.75;font-size:13px;margin-top:4px">${dLong(now())}${act.length?' · لديك '+act.length+' عقود تحتاج إجراءك':''}</div></div>
    ${ME.role==='sec'?`<button class="btn btn-gold" data-go="new">${I('plus',17)} عقد جديد</button>`:''}</div>
  <div class="grid g4 mt">${k.map(([t,v,bg,ic],i)=>`<div class="card stat" style="animation-delay:${i*.05}s"><div class="ico" style="background:${bg}">${I(ic,18)}</div><div class="k">${t}</div><div class="v" data-count="${v}">0</div></div>`).join('')}</div>
  <div class="grid g3 mt">
    <div class="card"><h3>${I('bell',18)} بحاجة إجرائك<span class="r">${act.length}</span></h3>${act.length?act.slice(0,6).map((c,i)=>{const t=timer(c);return `<div class="list-item" style="animation-delay:${i*30}ms" data-c="${c.id}"><div class="req-ic" style="width:36px;height:36px">${I('briefcase',17)}</div><div class="li-main"><b>${esc(names(c).p)}</b><small>${ST[c.status][0]} · ${esc(c.no)}</small></div><span class="chip ${t.ch}">${t.el}</span></div>`;}).join(''):empty('check','لا يوجد ما يحتاج إجراءك')}</div>
    <div class="card"><h3>${I('clock',18)} المهلة تقترب<span class="r">${near.length}</span></h3>${near.length?near.slice(0,6).map((c,i)=>{const t=timer(c);return `<div class="list-item" style="animation-delay:${i*30}ms" data-c="${c.id}"><div class="li-main"><b>${esc(names(c).p)}</b><small>${esc(names(c).e)}</small></div><span class="chip ${t.ch}">${t.label}</span></div>`;}).join(''):empty('check','كل العقود ضمن المهلة')}</div>
    <div class="card"><h3>${I('download',18)} آخر الدفعات<span class="r">${pays.length}</span></h3>${pays.length?pays.map(({p,c},i)=>`<div class="list-item" style="animation-delay:${i*30}ms" data-c="${c.id}"><div class="li-main"><b>${money(p.value)}</b><small>الدفعة ${p.n} · ${esc(names(c).p)}</small></div><span class="muted" style="font-size:12px">${dmy(p.at)}</span></div>`).join(''):empty('download','لا توجد دفعات بعد')}</div>
  </div>`;bindRows();};

PAGES.contracts=()=>{const L=D.contracts.filter(visible);
  const tabs=[['act','بحاجة إجراء',L.filter(needsAction)],['open','قيد المتابعة',L.filter(c=>!c.decision)],['done','صدر قرارها',L.filter(c=>c.decision)],['all','الكل',L]];
  if(ME.role==='sec'){tabs.shift();tabs.unshift(tabs.pop());}if(!tabs.find(t=>t[0]===CTAB))CTAB=tabs[0][0];const cur=sorted(tabs.find(t=>t[0]===CTAB)[2]);
  $('#page').innerHTML=`<div class="tabs">${tabs.map(t=>`<button class="${CTAB===t[0]?'on':''}" data-ct="${t[0]}">${t[1]}${t[2].length&&t[0]!=='all'?`<span class="bd">${t[2].length}</span>`:''}</button>`).join('')}</div>
    <div class="card" style="padding:6px">${cur.length?cur.map(cRow).join(''):`<div class="empty"><div class="e">${I('inbox',34)}</div>لا توجد عقود هنا</div>`}</div>`;
  $$('[data-ct]').forEach(b=>b.onclick=()=>{CTAB=b.dataset.ct;go('contracts',true);});bindRows();};

/* ---------- عقد جديد ---------- */
let F=null;
PAGES.new=()=>{if(ME.role!=='sec'){$('#page').innerHTML='<div class="empty">للأمينة الإدارية فقط</div>';return;}
  if(!F)F={m:D.ministries[0]?.id||'',e:'',p:'',refDate:isoD(now())};
  const m=D.ministries.find(x=>x.id===F.m),ents=m?m.entities:[];if(!ents.find(x=>x.id===F.e))F.e=ents[0]?.id||'';
  const e=ents.find(x=>x.id===F.e),projs=e?e.projects:[];if(F.p!=='__new'&&!projs.find(x=>x.id===F.p))F.p=projs[0]?.id||'__new';
  const v=k=>esc(F[k]||''),R='<span style="color:var(--bad)">*</span>';
  const opt=(L,sel)=>L.map(x=>`<option value="${x.id}" ${x.id===sel?'selected':''}>${esc(x.name)}</option>`).join('');
  $('#page').innerHTML=`<div class="grid" style="grid-template-columns:minmax(0,1fr) 300px;align-items:start" id="ncg">
  <div>
    <div class="card"><h3>${I('briefcase',18)} الجهة والمشروع</h3><div class="f3">
      <div class="field"><label>الوزارة ${R}</label><select class="inp" data-f="m">${opt(D.ministries,F.m)}</select></div>
      <div class="field"><label>الجهة ${R}</label><select class="inp" data-f="e">${opt(ents,F.e)||'<option value="">— أضف جهة من التكوين —</option>'}</select></div>
      <div class="field"><label>المشروع ${R}</label><select class="inp" data-f="p">${opt(projs,F.p)}<option value="__new" ${F.p==='__new'?'selected':''}>+ مشروع جديد…</option></select></div></div>
      ${F.p==='__new'?`<div class="field"><label>اسم المشروع الجديد ${R}</label><input class="inp" data-f="pname" value="${v('pname')}"></div>`:''}</div>
    <div class="card mt"><h3>${I('file',18)} بيانات العقد</h3><div class="f3">
      <div class="field"><label>رقم العقد ${R}</label><input class="inp" data-f="number" value="${v('number')}"></div>
      <div class="field"><label>قيمة العقد (د.ل) ${R}</label><input class="inp" data-f="value" inputmode="numeric" value="${v('value')}"></div>
      <div class="field"><label>الشركة المنفذة ${R}</label><input class="inp" data-f="company" value="${v('company')}"></div>
      <div class="field"><label>الجهة المالكة</label><input class="inp" data-f="owner" value="${v('owner')}"></div>
      <div class="field"><label>الموقع</label><input class="inp" data-f="location" value="${v('location')}"></div>
      <div class="field"><label>الإضافة</label><input class="inp" data-f="addition" value="${v('addition')}" placeholder="يُحدَّد لاحقاً"></div></div>
      <div class="muted" id="vw" style="font-size:13px;margin:-4px 0 10px">${esc(tafqeet(String(F.value||'').replace(/\D/g,'')))}</div>
      <div class="field"><label>ملاحظات</label><textarea class="inp" data-f="notes" rows="3">${v('notes')}</textarea></div></div>
    <div class="card mt"><h3>${I('key',18)} المرجع</h3><div class="f2">
      <div class="field"><label>الرقم الإشاري للجهة ${R}</label><input class="inp" data-f="ref" value="${v('ref')}"></div>
      <div class="field"><label>تاريخ وصول الكتاب ${R}</label><input class="inp" type="date" data-f="refDate" value="${v('refDate')}"></div></div>
      <div class="muted" style="font-size:13px">إرفاق صورة العقد متاح في النسخة النهائية (تُحفظ مشفرة على الخادم).</div></div>
  </div>
  <div style="position:sticky;top:90px">
    <div class="card"><div class="muted" style="font-size:13px;font-weight:700">معاينة المهلة</div><div style="display:flex;align-items:baseline;gap:8px;margin:6px 0"><span style="font-size:40px;font-weight:800;color:var(--ok)">30</span>يوماً متبقية</div>
      <div class="muted" style="font-size:12.5px">تبدأ ${dLong(now())}<br>تنتهي ${dLong(now()+(LIMIT-1)*DAY)}</div></div>
    <div class="card mt" style="font-size:14px">بعد الحفظ يصل إشعار إلى <b>المدير العام</b> للتهميش والإحالة.</div>
    <button class="btn btn-p btn-block mt" id="saveC">${I('send',17)} حفظ وتحويل للمدير العام</button>
  </div></div>`;
  if(innerWidth<900)$('#ncg').style.gridTemplateColumns='1fr';
  $('#saveC').onclick=saveContract;};
document.addEventListener('input',e=>{const f=e.target.dataset?.f;if(!f||!F||PAGE!=='new')return;F[f]=e.target.value;
  if(f==='value'){const w=$('#vw');if(w)w.textContent=tafqeet(e.target.value.replace(/\D/g,''));}});
document.addEventListener('change',e=>{const f=e.target.dataset?.f;if(!f||!F||PAGE!=='new')return;F[f]=e.target.value;
  if(['m','e','p'].includes(f)){if(f==='m'){F.e='';F.p='';}if(f==='e')F.p='';go('new',true);}});
function saveContract(){
  if(!F.m||!F.e)return toast('اختر الوزارة والجهة',1);
  if(F.p==='__new'&&!String(F.pname||'').trim())return toast('اكتب اسم المشروع الجديد',1);
  if(['number','value','company','ref'].some(k=>!String(F[k]||'').trim()))return toast('أكمل الحقول الإجبارية (*)',1);
  const val=Number(String(F.value).replace(/[^\d.]/g,''));if(!val)return toast('قيمة العقد غير صحيحة',1);
  const ent=D.ministries.find(x=>x.id===F.m).entities.find(x=>x.id===F.e);let pid=F.p;
  if(pid==='__new'){pid=uid();ent.projects.push({id:pid,name:F.pname.trim()});}
  D.seq++;const c={id:uid(),no:'رصد-'+new Date(now()).getFullYear()+'-'+String(D.seq).padStart(4,'0'),ministryId:F.m,entityId:F.e,projectId:pid,number:F.number.trim(),value:val,company:F.company.trim(),
    owner:(F.owner||ent.name).trim(),location:(F.location||'').trim(),addition:(F.addition||'').trim(),notes:(F.notes||'').trim(),ref:F.ref.trim(),refDate:F.refDate||isoD(now()),
    createdAt:now(),createdBy:ME.u,status:'gm',annotation:'',referred:[],depNotes:{},decision:null,payments:[],messages:[],log:[],addressed:false,a25:false,aExp:false};
  D.contracts.push(c);logc(c,'أُضيف العقد وبدأ عدّاد المهلة، وحُوِّل للمدير العام');
  notify('gm','عقد جديد بانتظار تهميشك',names(c).p+' · '+c.no,'new',c.id);save();F=null;toast('✓ تم الحفظ والتحويل للمدير العام');go('contracts');openContract(c.id);}

/* ---------- التكوين ---------- */
PAGES.config=()=>{if(ME.role!=='sec'){$('#page').innerHTML='<div class="empty">للأمينة الإدارية فقط</div>';return;}
  $('#page').innerHTML=`<div class="toolbar"><button class="btn btn-p" data-add="m">${I('plus',16)} وزارة</button></div>
  <div class="grid g3">${D.ministries.map((m,i)=>`<div class="card" style="animation-delay:${i*.05}s"><h3>${I('briefcase',18)} ${esc(m.name)}<span class="r"><button class="btn btn-g btn-s" data-add="e" data-m="${m.id}">+ جهة</button></span></h3>
    ${m.entities.map(e=>`<div class="dep" style="margin-bottom:8px"><div class="dep-h"><b>${esc(e.name)}</b><button class="btn btn-g btn-s" data-add="p" data-m="${m.id}" data-e="${e.id}">+ مشروع</button></div>
      <ul class="tree">${e.projects.map(p=>`<li>${esc(p.name)}</li>`).join('')||'<li class="muted">لا توجد مشاريع</li>'}</ul></div>`).join('')||'<div class="muted">لا توجد جهات</div>'}</div>`).join('')}</div>`;
  $$('[data-add]').forEach(b=>b.onclick=()=>{const k=b.dataset.add,m=D.ministries.find(x=>x.id===b.dataset.m),e=m&&m.entities.find(x=>x.id===b.dataset.e);
    const t=k==='m'?'وزارة جديدة':k==='e'?'جهة جديدة — '+m.name:'مشروع جديد — '+e.name;
    const w=modal(t,`<div class="field"><label>الاسم</label><input class="inp" id="nm"></div>`,`<button class="btn btn-g" data-x>إلغاء</button><button class="btn btn-p" id="nok">حفظ</button>`,'sm');
    const i=$('#nm',w);i.focus();const ok=()=>{const v=i.value.trim();if(!v)return toast('اكتب الاسم',1);
      if(k==='m')D.ministries.push({id:uid(),name:v,entities:[]});else if(k==='e')m.entities.push({id:uid(),name:v,projects:[]});else e.projects.push({id:uid(),name:v});
      save();closeModal(w);toast('✓ تمت الإضافة');go('config',true);};
    $('#nok',w).onclick=ok;i.onkeydown=ev=>{if(ev.key==='Enter')ok();};});};

/* ---------- أقسام أمين (المرحلة القادمة) ---------- */
['daily','leaves','announce','summary'].forEach(k=>PAGES[k]=()=>{const ic={daily:'calendar',leaves:'leave',announce:'msg',summary:'chart'}[k];
  $('#page').innerHTML=`<div class="card soonp"><div class="empty"><div class="e">${I(ic,40)}</div><b style="font-size:17px;color:var(--text)">${TITLES[k][0]}</b><br>
  هذا القسم يُنقل من منظومة أمين كما هو، ويُضاف في مرحلة البناء على الخادم.</div></div>`;});

/* ---------- ملف العقد (نافذة مثل تفاصيل الطلب في أمين) ---------- */
let CT='study';
function openContract(id){const c=D.contracts.find(x=>x.id===id);if(!c||!visible(c))return toast('ليس لديك صلاحية عرض هذا العقد',1);
  CT=c.status==='approved'&&ME.role==='sec'?'pay':'study';const n=names(c);
  const w=modal(`${I('briefcase',18)} ${esc(n.p)}`,'','', 'cmodal');w.dataset.cid=id;renderCM(w);}
function renderCM(w){const c=D.contracts.find(x=>x.id===w.dataset.cid),n=names(c),t=timer(c),st=ST[c.status];
  const leftTxt=t.done?t.label:t.left>1?'بقي '+t.left+' يوماً':t.left===1?'بقي يوم واحد':t.left===0?'اليوم آخر يوم':'متأخر '+(-t.left)+' يوماً';
  const ring=Math.min(1,t.el/LIMIT)*170,tabs=[['study','الدراسة والقرار'],['data','بيانات العقد'],['pay','الدفعات ('+c.payments.length+')'],['chat','المحادثة ('+c.messages.length+')'],['log','السجل']];
  $('.mb2',w).innerHTML=`
    <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:12px"><span class="chip ${st[1]}">${st[0]}</span><span class="chip ch-n">${esc(c.no)}</span><span class="muted" style="font-size:13px">${esc(n.m)} › ${esc(n.e)}</span></div>
    <div class="tmr ${t.k}"><svg width="58" height="58" viewBox="0 0 64 64" role="img" aria-label="مضى ${t.el} يوماً من 30"><circle cx="32" cy="32" r="27" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="7"/><circle cx="32" cy="32" r="27" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-dasharray="${ring} 170" transform="rotate(-90 32 32)"/><text x="32" y="38" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor" font-family="Tajawal">${t.el}</text></svg>
      <div><b>${leftTxt}</b><small>أُضيف ${dLong(c.createdAt)} · المهلة حتى ${dLong(t.deadline)}</small></div></div>
    <div class="card mt" style="padding:12px 14px">${stepsHtml(c)}</div>
    <div class="tabs mt">${tabs.map(([k,l])=>`<button class="${CT===k?'on':''}" data-cm="${k}">${l}</button>`).join('')}</div>
    <div id="cmb">${({study:cmStudy,data:cmData,pay:cmPay,chat:cmChat,log:cmLog})[CT](c)}</div>`;
  const f=cmFoot(c);let mf=$('.mf',w);if(f){if(!mf){mf=document.createElement('div');mf.className='mf';$('.modal',w).appendChild(mf);}mf.innerHTML=f;}else if(mf)mf.remove();
  $$('[data-cm]',w).forEach(b=>b.onclick=()=>{CT=b.dataset.cm;renderCM(w);});bindCM(w,c);}
function cmData(c){return `<div class="card kv">
  <div><div class="k">رقم العقد</div><div class="v">${esc(c.number)}</div></div><div><div class="k">القيمة</div><div class="v">${money(c.value)}</div></div>
  <div style="grid-column:1/-1"><div class="k">بالحروف</div><div style="font-size:14px">${esc(tafqeet(c.value))}</div></div>
  <div><div class="k">الشركة المنفذة</div><div class="v">${esc(c.company)}</div></div><div><div class="k">الجهة المالكة</div><div class="v">${esc(c.owner)}</div></div>
  <div><div class="k">الرقم الإشاري</div><div class="v">${esc(c.ref)}</div></div><div><div class="k">تاريخ الوصول</div><div class="v">${esc(c.refDate)}</div></div>
  <div><div class="k">الموقع</div><div class="v">${esc(c.location||'—')}</div></div><div><div class="k">الإضافة</div><div class="v">${esc(c.addition||'—')}</div></div>
  ${c.notes?`<div style="grid-column:1/-1"><div class="k">ملاحظات</div><div style="font-size:14px">${esc(c.notes)}</div></div>`:''}</div>`;}
function cmStudy(c){
  if(c.status==='gm'){if(ME.role!=='gm')return `<div class="card empty"><div class="e">${I('hourglass',30)}</div>بانتظار تهميش المدير العام وإحالته</div>`;
    return `<div class="card"><h3>${I('pen',18)} التهميش والإحالة</h3>
      <div class="field"><label>نص التهميش</label><textarea class="inp" id="annot" rows="3">يُحال إلى الإدارات المختصة للدراسة وإبداء الرأي، على أن تتولى إدارة فحص العقود رئاسة الدراسة وإصدار القرار.</textarea></div>
      <div class="field"><label>الإدارات المحال إليها</label>${Object.entries(DEPS).map(([k,d])=>`<label class="chk"><input type="checkbox" class="depk" value="${k}" checked ${d.lead?'disabled':''}><span><b>${d.name}</b> · ${d.mgr}${d.lead?' <span class="chip ch-info">ترأس الدراسة</span>':''}</span></label>`).join('')}</div></div>`;}
  let h=`<div class="annot"><b>تهميش المدير العام:</b> ${esc(c.annotation||'—')}</div>`;
  h+=c.referred.map(k=>{const d=DEPS[k];
    if(k==='fahs'){const x=c.decision;return `<div class="dep lead mt"><div class="dep-h"><b>${d.name} · ${d.mgr}</b><span class="chip ${x?(x.type==='approve'?'ch-ok':'ch-bad'):'ch-info'}">${x?(x.type==='approve'?'موافقة':'رفض')+' · '+dmy(x.at):'ترأس الدراسة · لم يصدر القرار'}</span></div>
      ${x?`<div style="font-size:14px"><b>${x.type==='approve'?'الملاحظات':'سبب الرفض'}:</b> ${esc(x.notes)}</div>`:ME.role==='fahs'?`<div class="field" style="margin:0"><label>الملاحظات والتوصيات / سبب الرفض</label><textarea class="inp" id="decN" rows="3" placeholder="سبب الرفض إجباري"></textarea></div>`:''}</div>`;}
    const dn=c.depNotes[k];return `<div class="dep mt"><div class="dep-h"><b>${d.name} · ${d.mgr}</b><span class="chip ${dn?'ch-ok':'ch-n'}">${dn?'ردّت · '+dmy(dn.at):'بانتظار الرد'}</span></div>
      <div style="font-size:14px" class="${dn?'':'muted'}">${dn?esc(dn.text):'لا يوجد حساب لهذه الإدارة في النسخة التجريبية.'}</div></div>`;}).join('');
  if(c.status==='rejected')h+=`<div class="card mt">${c.addressed?`<span class="chip ch-ok">${I('check',14)} تمت مخاطبة الجهة بسبب الرفض</span>`:`<span class="chip ch-warn">بانتظار مخاطبة المدير العام للجهة</span>`}</div>`;
  return h;}
function cmPay(c){if(c.status!=='approved')return `<div class="card empty"><div class="e">${I('download',30)}</div>الدفعات تُفتح بعد موافقة إدارة فحص العقود</div>`;
  const paid=c.payments.reduce((a,p)=>a+p.value,0),pct=Math.round(paid/c.value*100);
  return `<div class="card"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:14px"><span>المصروف: <b>${money(paid)}</b> (${pct}%)</span><span>المتبقي: <b>${money(c.value-paid)}</b></span></div>
    <div style="height:8px;border-radius:9px;background:var(--surface2);margin-top:8px;overflow:hidden"><div style="height:100%;width:${pct}%;background:var(--primary)"></div></div></div>
    <div class="mt">${c.payments.map(p=>`<div class="pay"><div class="dep-h"><b>الدفعة رقم ${p.n}</b><b>${money(p.value)}</b></div><div style="font-size:13.5px">${esc(tafqeet(p.value))}</div>
      <div class="muted" style="font-size:12.5px">الإشاري ${esc(p.ref)} · وصلت ${esc(p.refDate)} · أدخلتها ${esc((userBy(p.by)||{}).name)}</div>
      ${p.comments.map(m=>`<div class="bub" style="margin-top:6px;max-width:none"><b>${esc((userBy(m.by)||{}).name)}:</b> ${esc(m.text)}</div>`).join('')}
      ${ME.role!=='sec'?`<div style="display:flex;gap:8px;margin-top:8px"><input class="inp" data-pc="${p.id}" placeholder="ملاحظة على الدفعة…" style="padding:9px 12px"><button class="btn btn-g btn-s" data-pn="${p.id}">إضافة</button></div>`:''}</div>`).join('')||`<div class="card empty"><div class="e">${I('download',30)}</div>لا توجد دفعات بعد</div>`}</div>`;}
function cmChat(c){return `<div class="card"><div class="msgs">${c.messages.map(m=>`<div class="bub ${m.by===ME.u?'me':''}"><b>${esc((userBy(m.by)||{}).name)}:</b> ${esc(m.text)}<em>${timeAgo(m.at)}</em></div>`).join('')||'<div class="muted">لا توجد رسائل بعد</div>'}</div>
  <div style="display:flex;gap:8px;margin-top:12px"><input class="inp" id="chatT" placeholder="اكتب رسالة…"><button class="btn btn-p" id="chatS">${I('send',16)}</button></div></div>`;}
function cmLog(c){return `<div class="card">${c.log.slice().reverse().map(l=>`<div class="list-item" style="cursor:default">${av(userBy(l.by)||{id:0,name:'?'},32)}<div class="li-main"><b>${esc(l.text)}</b><small>${esc((userBy(l.by)||{}).name)} · ${dmy(l.at)}</small></div></div>`).join('')}
  <div class="muted" style="font-size:12px;margin-top:8px">في النسخة النهائية: السجل لا يُحذف ولا يُعدَّل، ويحفظ عنوان الجهاز.</div></div>`;}
function cmFoot(c){
  if(CT==='study'&&c.status==='gm'&&ME.role==='gm')return `<button class="btn btn-g" data-x>إغلاق</button><button class="btn btn-p" data-a="refer">${I('send',16)} تهميش وإحالة</button>`;
  if(CT==='study'&&c.status==='study'&&ME.role==='fahs')return `<button class="btn btn-bad" data-a="reject">${I('x',16)} رفض</button><button class="btn btn-ok" data-a="approve">${I('check',16)} موافقة</button>`;
  if(CT==='study'&&c.status==='rejected'&&!c.addressed&&ME.role==='gm')return `<button class="btn btn-p" data-a="addressed">${I('check',16)} تسجيل: تمت مخاطبة الجهة</button>`;
  if(CT==='pay'&&c.status==='approved'&&ME.role==='sec')return `<button class="btn btn-p" data-a="addpay">${I('plus',16)} دفعة جديدة</button>`;
  return '';}
function refreshAll(w){renderCM(w);go(PAGE,true);}
function bindCM(w,c){
  $$('[data-a]',w).forEach(b=>b.onclick=()=>{const a=b.dataset.a;
    if(a==='refer'){const txt=$('#annot',w).value.trim();if(!txt)return toast('اكتب نص التهميش',1);
      const deps=['fahs',...$$('.depk:checked',w).map(x=>x.value).filter(x=>x!=='fahs')];c.annotation=txt;c.referred=deps;c.status='study';
      logc(c,'تهميش وإحالة إلى: '+deps.map(d=>DEPS[d].name).join('، '));notify('fahs','أُحيل إليكم عقد للدراسة',names(c).p+' · '+c.no,'refer',c.id);notify('amina','تمت الإحالة',c.no+' أُحيل للإدارات','refer',c.id);
      save();toast('✓ تمت الإحالة');return refreshAll(w);}
    if(a==='approve'||a==='reject'){const notes=$('#decN',w).value.trim();if(a==='reject'&&!notes)return toast('سبب الرفض إجباري',1);
      const cw=modal(a==='approve'?'تأكيد الموافقة':'تأكيد الرفض',`<div>${a==='approve'?'ستُفتح الدفعات ويصل إشعار للمدير العام والأمينة.':'يصل إشعار للمدير العام لمخاطبة الجهة بسبب الرفض.'}</div>`,`<button class="btn btn-g" data-x>إلغاء</button><button class="btn ${a==='approve'?'btn-ok':'btn-bad'}" id="cf">تأكيد</button>`,'sm');
      $('#cf',cw).onclick=()=>{c.decision={type:a,notes:notes||'بدون ملاحظات',by:ME.u,at:now()};c.status=a==='approve'?'approved':'rejected';logc(c,a==='approve'?'موافقة إدارة فحص العقود':'رفض إدارة فحص العقود');
        notify(['gm','amina'],(a==='approve'?'موافقة':'رفض')+' فحص العقود — '+c.no,a==='reject'?'مطلوب مخاطبة الجهة: '+notes:names(c).p,'decision',c.id);save();closeModal(cw);toast(a==='approve'?'✓ تم تسجيل الموافقة':'تم تسجيل الرفض');refreshAll(w);};return;}
    if(a==='addressed'){c.addressed=true;logc(c,'سُجِّلت مخاطبة الجهة بسبب الرفض');save();toast('✓ تم التسجيل');return refreshAll(w);}
    if(a==='addpay'){const n=c.payments.length+1;
      const pw=modal('الدفعة رقم '+n,`<div class="field"><label>قيمة الدفعة (د.ل) *</label><input class="inp" id="pV" inputmode="numeric"></div><div class="muted" id="pW" style="font-size:13px;margin:-6px 0 12px">—</div>
        <div class="f2"><div class="field"><label>الرقم الإشاري *</label><input class="inp" id="pR"></div><div class="field"><label>تاريخ الوصول *</label><input class="inp" type="date" id="pD" value="${isoD(now())}"></div></div>`,
        `<button class="btn btn-g" data-x>إلغاء</button><button class="btn btn-p" id="pOk">حفظ وإشعار الإدارات</button>`,'sm');
      $('#pV',pw).oninput=e=>{const v=e.target.value.replace(/\D/g,'');$('#pW',pw).textContent=v?tafqeet(v):'—';};$('#pV',pw).focus();
      $('#pOk',pw).onclick=()=>{const v=Number($('#pV',pw).value.replace(/\D/g,'')),r=$('#pR',pw).value.trim();if(!v||!r)return toast('أدخل القيمة والإشاري',1);
        if(c.payments.reduce((x,p)=>x+p.value,0)+v>c.value)return toast('مجموع الدفعات يتجاوز قيمة العقد',1);
        c.payments.push({id:uid(),n,value:v,ref:r,refDate:$('#pD',pw).value,at:now(),by:ME.u,comments:[]});logc(c,'إدخال الدفعة رقم '+n+' بقيمة '+money(v));
        notify(['gm','fahs'],'دفعة جديدة رقم '+n+' — '+c.no,money(v),'pay',c.id);save();closeModal(pw);toast('✓ تم حفظ الدفعة وإشعار الإدارات');refreshAll(w);};}});
  $$('[data-pn]',w).forEach(b=>b.onclick=()=>{const i=$(`[data-pc="${b.dataset.pn}"]`,w),t=i.value.trim();if(!t)return toast('اكتب الملاحظة',1);
    const p=c.payments.find(x=>x.id===b.dataset.pn);p.comments.push({by:ME.u,text:t,at:now()});logc(c,'ملاحظة على الدفعة رقم '+p.n);notify('amina','ملاحظة على الدفعة '+p.n,ME.name+' — '+c.no,'msg',c.id);save();renderCM(w);});
  const cs=$('#chatS',w);if(cs){const send=()=>{const t=$('#chatT',w).value.trim();if(!t)return;c.messages.push({by:ME.u,text:t,at:now()});logc(c,'رسالة في المحادثة');
    notify(Object.values(USERS).map(u=>u.u).filter(u=>u!==ME.u&&(u!=='fahs'||c.referred.includes('fahs'))),'رسالة جديدة — '+c.no,ME.name+': '+t.slice(0,60),'msg',c.id);save();renderCM(w);renderNav();};
    cs.onclick=send;$('#chatT',w).onkeydown=e=>{if(e.key==='Enter')send();};}}

/* ---------------- التشغيل ---------------- */
try{const th=localStorage.getItem('theme');if(th)document.documentElement.dataset.theme=th;}catch(e){}
window.addEventListener('storage',ev=>{if(ev.key===KEY&&ME){load();go(PAGE,true);}});
load();
try{const u=sessionStorage.getItem(SESSION);if(u&&userBy(u))ME=userBy(u);}catch(e){}
if(ME){PAGE=NAV()[0].id;renderShell();}else renderLogin();
