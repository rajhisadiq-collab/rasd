'use strict';
/* =========================================================
   رصد — متابعة العطاءات والعقود والمشروعات (نسخة تجريبية)
   البيانات وهمية وتُحفظ في متصفحك فقط (localStorage)
   ========================================================= */
const ICONS={"alert":"<path d=\"M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z\"/><path d=\"M12 9v4M12 17h.01\"/>","users2":"<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2 21a7 7 0 0 1 14 0\"/><circle cx=\"17\" cy=\"9\" r=\"2.8\"/><path d=\"M16 14.2A6 6 0 0 1 22 20\"/>","chev":"<path d=\"m6 9 6 6 6-6\"/>","like":"<path d=\"M7 10v11H3V10z\"/><path d=\"M7 10l4-8a3 3 0 0 1 3 3v4h5.5a2 2 0 0 1 2 2.3l-1.4 8a2 2 0 0 1-2 1.7H7\"/>","mic":"<rect x=\"9\" y=\"2\" width=\"6\" height=\"12\" rx=\"3\"/><path d=\"M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8\"/>","home":"<path d=\"M3 10.5 12 3l9 7.5\"/><path d=\"M5 9.5V21h14V9.5\"/><path d=\"M10 21v-6h4v6\"/>","pen":"<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z\"/>","send":"<path d=\"m22 2-7 20-4-9-9-4Z\"/><path d=\"M22 2 11 13\"/>","inbox":"<path d=\"M22 12h-6l-2 3h-4l-2-3H2\"/><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/>","chart":"<path d=\"M3 3v18h18\"/><path d=\"M8 17v-4\"/><path d=\"M13 17V9\"/><path d=\"M18 17V6\"/>","user":"<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>","users":"<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2 21a7 7 0 0 1 14 0\"/><path d=\"M16 4.5a3.5 3.5 0 0 1 0 7\"/><path d=\"M18 14a6 6 0 0 1 4 7\"/>","gear":"<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z\"/>","calendar":"<rect x=\"3\" y=\"4.5\" width=\"18\" height=\"16.5\" rx=\"2\"/><path d=\"M16 2.5v4M8 2.5v4M3 10h18\"/>","clipboard":"<rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"M9 12h6M9 16h4\"/>","file":"<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M14 2v6h6M8 13h8M8 17h5\"/>","leave":"<rect x=\"3\" y=\"4.5\" width=\"18\" height=\"16.5\" rx=\"2\"/><path d=\"M16 2.5v4M8 2.5v4M3 10h18\"/><path d=\"m9 15.5 2 2 4-4\"/>","exit":"<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><path d=\"m16 17 5-5-5-5M21 12H9\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","bell":"<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"/>","print":"<path d=\"M6 9V2h12v7\"/><path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\"/>","download":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5M12 15V3\"/>","plus":"<path d=\"M12 5v14M5 12h14\"/>","key":"<circle cx=\"7.5\" cy=\"15.5\" r=\"5.5\"/><path d=\"m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3\"/>","sign":"<path d=\"M3 17c3-3 4-9 6-9s-1 9 2 9 3-4 5-4 2 3 5 3\"/><path d=\"M3 21h18\"/>","search":"<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m21 21-4.3-4.3\"/>","menu":"<path d=\"M4 6h16M4 12h16M4 18h16\"/>","award":"<circle cx=\"12\" cy=\"8\" r=\"6\"/><path d=\"M15.5 13 17 22l-5-3-5 3 1.5-9\"/>","moon":"<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>","trash":"<path d=\"M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6\"/>","eye":"<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","dot":"<circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/>","briefcase":"<rect x=\"2\" y=\"7\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/>","msg":"<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>","info":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 16v-4M12 8h.01\"/>","logout":"<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><path d=\"m16 17 5-5-5-5M21 12H9\"/>","hourglass":"<path d=\"M6 2h12M6 22h12M7 2c0 5 10 5 10 10S7 17 7 22M17 2c0 5-10 5-10 10s10 5 10 10\"/>","clip":"<path d=\"m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5\"/>","play":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m10 8.5 5.5 3.5-5.5 3.5z\"/>","refresh":"<path d=\"M20 11a8 8 0 0 0-14.9-3.5L4 9\"/><path d=\"M4 4v5h5\"/><path d=\"M4 13a8 8 0 0 0 14.9 3.5L20 15\"/><path d=\"M20 20v-5h-5\"/>","x":"<path d=\"M18 6 6 18M6 6l12 12\"/>","star":"<path d=\"m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z\"/>","undo":"<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h11a5 5 0 0 1 0 10h-3\"/>","report":"<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M14 2v6h6\"/><path d=\"m9 15 2 2 4-4\"/>","copy":"<rect x=\"8\" y=\"8\" width=\"13\" height=\"13\" rx=\"2\"/><path d=\"M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3\"/>","bellx":"<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"/>","phone":"<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2.5\"/><path d=\"M11 18h2\"/>","share":"<path d=\"M12 3v12\"/><path d=\"m8 7 4-4 4 4\"/><path d=\"M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7\"/>","plusq":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"4\"/><path d=\"M12 8v8M8 12h8\"/>","book":"<path d=\"M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z\"/><path d=\"M4 21.5A2.5 2.5 0 0 1 6.5 19H20\"/><path d=\"M9 7h7M9 11h5\"/>","shield":"<path d=\"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z\"/><path d=\"M12 8v5M12 16.5v.01\"/>"};
const APP={name:'رصد',tag:'منظومة متابعة العطاءات والعقود والمشروعات',short:'متابعة العطاءات والعقود'};
const MONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const KEY='rasd_demo_v8',SESSION='rasd_demo_user',DAY=86400000,LIMIT=30,DEMO_PW='1234';
const USERS={
  amina:{id:1,u:'amina',name:'الأمينة الإدارية',role:'sec'},
  gm:{id:2,u:'gm',name:'المدير العام',role:'gm'},
  fahs:{id:3,u:'fahs',name:'نصرالدين سليمان',role:'fahs'},
  khaled:{id:4,u:'khaled',name:'خالد الورفلي',role:'mem',mgr:'fahs'}};
const ROLE={sec:'أمينة إدارية',gm:'المدير العام',fahs:'مدير إدارة فحص العقود',mem:'عضو بإدارة فحص العقود'};
const DEPS={fahs:{name:'إدارة فحص العقود',mgr:'أ. نصرالدين سليمان',lead:true},pay:{name:'إدارة مراجعة الدفعات',mgr:'أ. ناصر دايرالليل'},exec:{name:'إدارة متابعة تنفيذ المشروعات',mgr:'أ. يوسف الشهوبي'}};
const RST={gm:['قيد التهميش لدى المدير العام','ch-gold'],study:['قيد الدراسة لدى الإدارات المختصة','ch-info'],approved:['صدرت الموافقة','ch-ok'],rejected:['صدر الرفض','ch-bad']};
const KIND={tender:'العطاء',contract:'العقد',both:'العطاء والعقد'};
const AVC=['#0f6b62','#1d4ed8','#7c3aed','#be185d','#c2410c','#0e7490'];

const I=(n,s=20)=>`<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]||''}</svg>`;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const p2=n=>String(n).padStart(2,'0');
const initials=n=>{const p=(n||'').trim().split(/\s+/),f=w=>!w?'':(w.startsWith('ال')&&w.length>3?w[2]:w[0]);return f(p[0])+f(p[1]);};
const av=(u,size=40)=>`<div class="av" style="background:${AVC[u.id%AVC.length]};width:${size}px;height:${size}px">${esc(initials(u.name))}</div>`;
const uid=()=>Math.random().toString(36).slice(2,10);
const dys=n=>n===1?'يوم واحد':n===2?'يومان':(n>=3&&n<=10)?n+' أيام':n+' يوماً';
const dysW=n=>n===1?'يوم عمل واحد':n===2?'يوما عمل':(n>=3&&n<=10)?n+' أيام عمل':n+' يوم عمل';
const userBy=u=>u==='system'?{id:5,name:'المنظومة'}:Object.values(USERS).find(x=>x.u===u)||{id:0,name:'—'};

let D,ME=null,PAGE='dash',CTAB='act',MS=[];
const now=()=>Date.now()+(D?D.dayOffset:0)*DAY;
const isoD=ms=>{const d=new Date(ms);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());};
const dmy=ms=>{const d=new Date(ms);return d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear();};
const dLong=ms=>{const d=new Date(ms);return d.getDate()+' '+MONTHS[d.getMonth()]+' '+d.getFullYear();};
function timeAgo(ms){const s=(now()-ms)/1000;if(s<60)return 'الآن';if(s<3600)return 'منذ '+Math.floor(s/60)+' دقيقة';if(s<86400)return 'منذ '+Math.floor(s/3600)+' ساعة';return dmy(ms);}
function save(){try{localStorage.setItem(KEY,JSON.stringify(D));return true;}catch(e){toast('تعذّر الحفظ: تجاوزت المرفقات السعة المتاحة في المتصفح',1);return false;}}

/* ---------------- تفقيط المبالغ ---------------- */
const ONES=['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'];
const TENS=['','','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'];
const HUND=['','مائة','مائتان','ثلاثمائة','أربعمائة','خمسمائة','ستمائة','سبعمائة','ثمانمائة','تسعمائة'];
function u1000(n){const h=Math.floor(n/100),r=n%100,p=[];if(h)p.push(HUND[h]);if(r)p.push(r<20?ONES[r]:(r%10?ONES[r%10]+' و'+TENS[Math.floor(r/10)]:TENS[Math.floor(r/10)]));return p.join(' و');}
function scaleW(n,f){if(n===1)return f[0];if(n===2)return f[1];const r=n%100;if((n>=3&&n<=10)||(n>100&&r>=3&&r<=10))return u1000(n)+' '+f[2];return u1000(n)+' '+f[0];}
function tafqeet(v,cur){const n=Math.floor(Number(v)||0);if(!n||n>=1e12)return '';const U={LYD:'دينار ليبي',USD:'دولار أمريكي',EUR:'يورو'}[cur||'LYD'];
  const F=[['مليار','ملياران','مليارات'],['مليون','مليونان','ملايين'],['ألف','ألفان','آلاف']],g=[Math.floor(n/1e9),Math.floor(n/1e6)%1000,Math.floor(n/1e3)%1000,n%1000],p=[];
  g.forEach((x,i)=>{if(x)p.push(i<3?scaleW(x,F[i]):u1000(x));});return 'فقط '+p.join(' و')+' '+U+' لا غير';}

/* ---------------- البيانات التجريبية ---------------- */
const fdoc=(name,type)=>({id:uid(),name,type,size:0,thumb:null});
function seed(){
  const t=Date.now();
  const m=(name,ents)=>({id:uid(),name,entities:ents.map(([en,ps])=>({id:uid(),name:en,projects:ps.map(p=>({id:uid(),name:p}))}))});
  const M=[m('وزارة الصحة',[['جهاز تنفيذ مشروعات الصحة',['صيانة مستشفى طرابلس المركزي','إنشاء مركز صحي — سوق الجمعة']]]),
    m('وزارة المواصلات',[['مصلحة الطرق والجسور',['إعادة رصف طريق الشط']]]),
    m('وزارة الإسكان والتعمير',[['جهاز الإسكان والمرافق',['إنشاء 200 وحدة سكنية — تاجوراء','صيانة مجمع إداري — جنزور']]])];
  D={v:8,fx:{USD:6.36,EUR:7.30,at:Date.now(),by:'system'},daily:[],leaves:[],memos:[],perms:{},dayOffset:0,seq:5,ministries:M,projects:[],notifs:[]};
  const [h,tr,ho]=M,ann='يُحال إلى الإدارات المختصة للدراسة وإبداء الرأي، على أن تتولى إدارة فحص العقود رئاسة الدراسة وإصدار القرار.';
  const rv=(kind,at,o)=>Object.assign({id:uid(),kind,submittedAt:at,status:'study',annotation:ann,referred:['fahs','pay','exec'],depNotes:{},decision:null,addressed:false},o);
  const pj=(mi,pi,ago,o)=>Object.assign({id:uid(),ministryId:mi.id,entityId:mi.entities[0].id,projectId:mi.entities[0].projects[pi].id,createdAt:t-ago*DAY,createdBy:'amina',
    owner:mi.entities[0].name,location:'',notes:'',tender:null,contract:null,reviews:[],payments:[],messages:[],log:[],a25:false,aExp:false},o);
  const T=(ref,ago,docs)=>({ref,refDate:isoD(t-ago*DAY),subject:'',notes:'',docs});
  const p1=pj(tr,0,32,{no:'رصد-2026-0001',location:'طرابلس — طريق الشط',tender:T('م ط ج/4471',33,[fdoc('كراسة الشروط والمواصفات.pdf','pdf'),fdoc('محضر لجنة فتح المظاريف.pdf','pdf'),fdoc('صورة الموقع 1.jpg','img')])});
  p1.reviews.push(rv('tender',p1.createdAt,{status:'gm',annotation:'',referred:[]}));
  const p2=pj(h,0,25,{no:'رصد-2026-0002',location:'طرابلس — شارع الزاوية',tender:T('ج ت ص/1290',28,[fdoc('كراسة الشروط.pdf','pdf'),fdoc('العروض المقدمة.pdf','pdf')]),
    contract:{cur:'LYD',number:'ع/2026/118',value:4850000,company:'شركة البناء الحديث',ref:'ج ت ص/1290',refDate:isoD(t-28*DAY),addition:'',notes:'',docs:[fdoc('العقد الموقّع.pdf','pdf')],addedAt:t-25*DAY}});
  p2.reviews.push(rv('both',p2.createdAt,{status:'gm',annotation:'',referred:[]}));
  const p3=pj(ho,0,41,{no:'رصد-2026-0003',location:'تاجوراء',tender:T('ج إ م/7702',41,[fdoc('كراسة الشروط.pdf','pdf')]),
    contract:{cur:'LYD',number:'ع/2026/140',value:38600000,company:'الشركة الوطنية للإنشاءات',ref:'ج إ م/7790',refDate:isoD(t-20*DAY),addition:'',notes:'',docs:[fdoc('العقد.pdf','pdf')],addedAt:t-20*DAY}});
  p3.reviews.push(rv('tender',p3.createdAt,{status:'approved',referred:['fahs','exec'],referredAt:t-38*DAY,decision:{type:'approve',notes:'لا مانع من السير في إجراءات التعاقد.',by:'fahs',at:t-30*DAY}}));
  p3.reviews.push(rv('contract',t-20*DAY,{status:'approved',referredAt:t-18*DAY,decision:{type:'approve',notes:'العقد مستوفٍ للشروط القانونية، ولا مانع من اعتماده.',by:'fahs',at:t-12*DAY}}));
  p3.payments.push({id:uid(),n:1,value:970000,ref:'ج إ م/7811',refDate:isoD(t-2*DAY),at:t-2*DAY,by:'amina',docs:[],comments:[]});
  const p4=pj(ho,1,19,{no:'رصد-2026-0004',location:'جنزور',tender:T('ج إ م/8015',19,[fdoc('كراسة الشروط.pdf','pdf'),fdoc('صور الموقع.jpg','img')])});
  p4.reviews.push(rv('tender',p4.createdAt,{status:'approved',referredAt:t-17*DAY,decision:{type:'approve',notes:'لا مانع من السير في إجراءات التعاقد، على أن يُحال العقد فور وروده.',by:'fahs',at:t-6*DAY}}));
  const p5=pj(h,1,9,{no:'رصد-2026-0005',location:'سوق الجمعة',tender:T('ج ت ص/1402',10,[fdoc('كراسة الشروط.pdf','pdf'),fdoc('مخطط الموقع.pdf','pdf')])});
  p5.reviews.push(rv('tender',p5.createdAt,{referredAt:t-7*DAY,depNotes:{pay:{text:'لم يتضمن جدول الدفعات المقترح نسبة ضمان حسن التنفيذ المحتجزة، ويُوصى بإضافة بند ضمان بنسبة 5% من قيمة كل مستخلص.',at:t-3*DAY}}}));
  D.projects=[p1,p2,p3,p4,p5];
  seedAdmin(t,p3,p5);seedMemos(t);seedBulk(t);
}
function load(){try{D=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){D=null;}if(!D||D.v!==8){seed();save();}}

/* ---------------- الحالة والمدة ---------------- */
const last=p=>p.reviews[p.reviews.length-1];
const pending=p=>p.reviews.find(r=>r.status==='gm'||r.status==='study');
const contractApproved=p=>p.contract&&p.reviews.some(r=>(r.kind==='contract'||r.kind==='both')&&r.status==='approved');
function stage(p){if(contractApproved(p))return ['مرحلة المستخلصات','ch-ok'];if(p.contract)return ['مرحلة العقد','ch-info'];return ['مرحلة العطاء','ch-gold'];}
/* المهلة القانونية: 30 يوماً من تاريخ كتاب العطاء، ولا يوقفها إلا تهميش المدير العام وإحالته. العقد لا تسري عليه مهلة. */
const dayStart=ms=>{const d=new Date(ms);d.setHours(0,0,0,0);return d.getTime();};
const fromIso=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d).getTime();};
const tenderRv=p=>p.reviews[0];
function timer(p){const start=fromIso(p.tender.refDate),r0=tenderRv(p),stopped=!!r0.referredAt,end=stopped?r0.referredAt:now();
  const el=Math.max(1,Math.floor((dayStart(end)-start)/DAY)+1),left=LIMIT-el,over=el>LIMIT;
  let k='g';if(over)k='r';else if(el>=26)k='o';else if(el>=21)k='y';
  const ch={g:'ch-ok',y:'ch-warn',o:'ch-em',r:'ch-bad'}[k];
  const label=over?(stopped?'أُحيل بعد انتهاء المهلة':'انتهت المهلة'):stopped?'أُحيل في اليوم '+el:'اليوم '+el+' من 30';
  return {el,left,k,ch,label,frozen:stopped,over,deadline:start+(LIMIT-1)*DAY};}
const entryDelay=p=>Math.max(0,Math.round((dayStart(p.createdAt)-fromIso(p.tender.refDate))/DAY));
const lapsed=p=>timer(p).over;
function notify(to,title,body,kind,pid){[].concat(to).forEach(u=>D.notifs.push({id:uid(),to:u,title,body,kind,pid,at:now(),read:false}));}
function logp(p,text){p.log.push({at:now(),by:ME.u,text});}
const ALERT_DAYS=[20,25,28,29,30];
function checkDeadlines(){let ch=false;D.projects.forEach(p=>{if(tenderRv(p).referredAt)return;const t=timer(p);p.al=p.al||{};
  const due=ALERT_DAYS.filter(d=>t.el>=d&&!p.al[d]);due.forEach(d=>p.al[d]=1);if(due.length)ch=true;
  if(t.el<=LIMIT)due.slice(-1).forEach(d=>{{const rem=LIMIT-d;
    notify(['gm'],(d===30?'اليوم الأخير من المهلة القانونية':'تنبيه: متبقٍّ '+dys(rem)+' على انتهاء المهلة')+' — '+p.no,names(p).p+' · يتعيّن التهميش والإحالة قبل انتهاء المهلة القانونية','remind',p.id);}});
  if(t.el>LIMIT&&!p.al.x){p.al.x=1;ch=true;notify(['gm','fahs','amina'],'انتهت المهلة القانونية — '+p.no,names(p).p+' · انقضت ثلاثون يوماً من تاريخ كتاب العطاء دون تهميش وإحالة','remind',p.id);
    p.log.push({at:now(),by:'system',text:'انتهت المهلة القانونية (30 يوماً من تاريخ كتاب العطاء) دون تهميش وإحالة'});}});if(ch)save();}
const unread=()=>D.notifs.filter(n=>n.to===ME.u&&!n.read).length;
const visible=p=>!['fahs','mem'].includes(ME.role)||p.createdBy===ME.u||p.reviews.some(r=>r.referred.includes('fahs'));
function needsAction(p){const r=last(p);if(!r)return false;
  if(ME.role==='gm')return r.status==='gm'||(r.status==='rejected'&&!r.addressed);
  if(ME.role==='fahs')return r.status==='study'&&r.referred.includes('fahs');
  if(ME.role==='sec')return !p.contract&&r.kind==='tender'&&r.status==='approved';
  return false;}
function names(p){const m=D.ministries.find(x=>x.id===p.ministryId)||{entities:[]},e=m.entities.find(x=>x.id===p.entityId)||{projects:[]},q=e.projects.find(x=>x.id===p.projectId)||{};return {m:m.name||'—',e:e.name||'—',p:q.name||'—'};}

/* ---------------- المرفقات (مستندات وصور) ---------------- */
function thumbOf(file){return new Promise(res=>{if(!file.type.startsWith('image/'))return res(null);const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{
  const s=Math.min(1,360/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.72));};im.onerror=()=>res(null);im.src=r.result;};r.readAsDataURL(file);});}
async function readFiles(list){const out=[];for(const f of list){out.push({id:uid(),name:f.name,type:f.type.startsWith('image/')?'img':'pdf',size:f.size,thumb:await thumbOf(f)});}return out;}
const kb=n=>n?(n>1048576?(n/1048576).toFixed(1)+' م.ب':Math.ceil(n/1024)+' ك.ب'):'';
function docsHtml(docs,rm){if(!docs||!docs.length)return '<div class="muted" style="font-size:13px">لا توجد مرفقات</div>';
  const imgs=docs.filter(d=>d.thumb||d.full),rest=docs.filter(d=>!d.thumb&&!d.full);
  return `${imgs.length?`<div class="dgrid">${imgs.map(d=>`<button type="button" class="dimg ${d.scan?'scn':''}" data-view="${d.id}" ${d.full?`data-full="${d.full}"`:''} title="${esc(d.name)}"><img src="${d.thumb||d.full}" alt="${esc(d.name)}">${d.scan?'<em>ممسوح ضوئياً</em>':''}${rm?`<span class="drm" data-rm="${d.id}" aria-label="حذف">✕</span>`:''}</button>`).join('')}</div>`:''}
    ${rest.map(d=>`<div class="dfile">${I(d.type==='img'?'eye':'file',17)}<span>${esc(d.name)}</span><small class="muted">${kb(d.size)}</small>${rm?`<button type="button" class="drm2" data-rm="${d.id}" aria-label="حذف">✕</button>`:''}</div>`).join('')}`;}
function dropZone(id,label){return `<div class="dzw"><label class="dz" for="${id}">${I('clip',22)}<b>${label}</b><small>ملفات PDF أو صور — يمكن اختيار أكثر من ملف</small><input type="file" id="${id}" multiple accept="application/pdf,image/*" hidden></label>
  <button type="button" class="dz dzscan" data-scan="${id}">${CAM_ICO.replace('width="18" height="18"','width="24" height="24"')}<b>مسح ضوئي بالكاميرا</b><small>تصوير المستند بالهاتف بجودة السكانر</small></button></div>`;}
document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(!b||e.target.closest('[data-rm]'))return;const img=b.querySelector('img');if(!img)return;
  modal(esc(b.title),`<img src="${b.dataset.full||img.src}" alt="${esc(b.title)}" style="width:100%;border-radius:8px;background:#fff;box-shadow:0 2px 12px rgba(0,0,0,.12)">`,'',b.dataset.full?'':'sm');});
/* ---------------- أدوات الواجهة ---------------- */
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
    <div class="chips"><span style="animation-delay:1.5s">العطاءات</span><span style="animation-delay:1.65s">العقود</span><span style="animation-delay:1.8s">الإحالة والدراسة</span><span style="animation-delay:1.95s">المستخلصات</span></div>`,
    `<form id="lf" autocomplete="on"><h2>تسجيل الدخول</h2><div class="sub">نسخة تجريبية — البيانات المعروضة افتراضية</div>
      <div class="field"><label>اسم المستخدم (حساب النطاق)</label><input class="inp" name="u" autocomplete="username" dir="ltr" autocapitalize="none" spellcheck="false" required></div>
      ${pwField('p','كلمة المرور')}
      <div class="err" id="lerr"></div>
      <button class="btn btn-p btn-block" id="lbtn">دخول</button>
      <div class="democ" aria-label="الحسابات التجريبية">${Object.values(USERS).map(u=>`<button type="button" data-demo="${u.u}">${esc(ROLE[u.role])} · <b dir="ltr">${u.u}</b></button>`).join('')}</div>
      <div class="muted" style="font-size:12px;margin-top:8px">كلمة المرور التجريبية لجميع الحسابات: <b>${DEMO_PW}</b></div></form>`);
  startFx();
  $$('[data-demo]').forEach(b=>b.onclick=()=>{const f=$('#lf');f.u.value=b.dataset.demo;f.p.value=DEMO_PW;f.p.focus();});
  $('#lf').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,u=Object.values(USERS).find(x=>x.u===f.u.value.trim().toLowerCase());
    if(!u||f.p.value!==DEMO_PW){$('#lerr').textContent='اسم المستخدم أو كلمة المرور غير صحيحة';const c=$('#acard');c.classList.remove('shake');c.offsetWidth;c.classList.add('shake');f.p.select();return;}
    const b=$('#lbtn');b.disabled=true;b.innerHTML='<span class="spin dark"></span>';
    const c=$('#acard');c.style.transform='';c.classList.add('ok');await new Promise(r=>setTimeout(r,900));
    ME=u;try{sessionStorage.setItem(SESSION,u.u);}catch(x){}PAGE=NAV()[0].id;renderShell();});
}
function logout(){ME=null;try{sessionStorage.removeItem(SESSION);}catch(e){}MS.slice().forEach(w=>closeModal(w));renderLogin();}
function confirmLogout(){const w=modal('تسجيل الخروج','<div style="font-size:15px">هل تودّ تسجيل الخروج من حسابك؟</div>',`<button class="btn btn-g" data-x>إلغاء</button><button class="btn btn-bad" id="lgo">${I('logout',16)} تسجيل الخروج</button>`,'sm');
  $('#lgo',w).onclick=()=>{closeModal(w);logout();};}

/* ---------------- الهيكل ---------------- */
function NAV(){const r=ME.role,L=[{id:'dash',ic:'home',t:r==='gm'?'لوحة التحكم':'الرئيسية'},{id:'projects',ic:'inbox',t:'ملفات المشروعات',b:1},{id:'query',ic:'search',t:'الاستعلام'}];
  if(r==='sec')L.push({id:'new',ic:'plus',t:'فتح ملف مشروع'},{id:'config',ic:'gear',t:'التكوين'});
  if(r==='mem'){L.push({id:'memos',ic:'pen',t:'محاضر الاجتماعات',b:4});if(canOpen())L.push({id:'new',ic:'plus',t:'فتح ملف عطاء'});}
  if(r==='gm'||r==='fahs')L.push({id:'memos',ic:'pen',t:'مذكرات الأعضاء',b:4});if(r==='fahs')L.push({id:'members',ic:'users',t:'أعضاء الإدارة'});
  L.push({id:'daily',ic:'calendar',t:r==='mem'?'أعمالي اليومية':'الأعمال اليومية',b:2,sec:1},{id:'leaves',ic:'leave',t:r==='mem'?'إجازاتي':'الإجازات',b:3},{id:'announce',ic:'msg',t:'الإعلانات'},{id:'summary',ic:'chart',t:'الملخص السنوي'});return L;}
const TITLES={dash:['الرئيسية',''],query:['الاستعلام','بحث ذكي وفلترة شاملة على ملفات المشروعات — اضغط / للبحث السريع'],projects:['ملفات المشروعات','العطاءات والعقود الواردة من الوزارات والجهات'],new:['فتح ملف مشروع','قيد العطاء، وإرفاق العقد عند توفره'],config:['التكوين','الوزارات › الجهات › المشروعات'],
  daily:['الأعمال اليومية','التقارير اليومية للأعضاء والمهندسين، ومنها الزيارات الميدانية للمشروعات'],leaves:['الإجازات','طلبات الإجازة وتسلسل اعتمادها'],announce:['الإعلانات','قيد الإعداد'],memos:['محاضر الاجتماعات والمذكرات','مذكرات الأعضاء إلى المدير العام قبل فتح العطاء'],memo:['محضر اجتماع','يُحفظ تلقائياً أثناء الكتابة'],members:['أعضاء الإدارة','صلاحيات الأعضاء والمهندسين'],summary:['الملخص السنوي','قيد الإعداد']};
function badge(n){return n.b===1?D.projects.filter(p=>visible(p)&&needsAction(p)).length:n.b===2?dailyAction().length:n.b===3?leaveAction().length:n.b===4?memoUnread():0;}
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
    <div class="demo-bar"><b>أدوات التجربة</b> تقديم التاريخ: <button class="btn btn-g btn-s" data-day="1">+1 يوم</button><button class="btn btn-g btn-s" data-day="5">+5 أيام</button><button class="btn btn-g btn-s rzB">إعادة البيانات</button><span id="offs" class="muted"></span></div>`;
  $('#outB').onclick=confirmLogout;$('#bellB').onclick=openBell;$('#meB').onclick=openMe;$('#themeB').onclick=toggleTheme;
  const side=$('#side'),scrim=$('#scrim');$('#burger').onclick=()=>{side.classList.add('open');scrim.classList.add('on');};
  scrim.onclick=()=>{side.classList.remove('open');scrim.classList.remove('on');};
  $('#bnav').addEventListener('click',e=>{if(e.target.closest('[data-more]')){side.classList.add('open');scrim.classList.add('on');}});
  $$('.rzB').forEach(b=>b.onclick=()=>{const w=modal('إعادة البيانات التجريبية','<div>سيُحذف كل ما أُدخل في هذا المتصفح، وتُستعاد البيانات الافتراضية.</div>',`<button class="btn btn-g" data-x>إلغاء</button><button class="btn btn-bad" id="rz">إعادة</button>`,'sm');
    $('#rz',w).onclick=()=>{closeModal(w);seed();save();toast('تمت استعادة البيانات الافتراضية');go(PAGE);};});
  go(PAGE);}
const SHORT={query:'الاستعلام',dash:'الرئيسية',projects:'الملفات',new:'ملف جديد',config:'التكوين',memos:'المذكرات',members:'الأعضاء',daily:'اليومية',leaves:'الإجازات',announce:'الإعلانات',summary:'الملخص'};
function renderNav(){const N=NAV(),bn=N.length<=5?N:[...N.slice(0,4),{id:'_more',ic:'menu',t:'المزيد'}];
  $('#bnav').innerHTML=bn.map(n=>{const c=badge(n),on=n.id==='_more'?!N.slice(0,4).some(x=>x.id===PAGE):PAGE===n.id;
    return `<a class="${on?'on':''}" ${n.id==='_more'?'data-more':`data-go="${n.id}"`}><span class="ic">${I(n.ic)}</span><span>${SHORT[n.id]||n.t}</span>${c?`<span class="bd">${c}</span>`:''}</a>`;}).join('');
  $('#nav').innerHTML=N.map((n,i)=>{const c=badge(n);return `${n.sec?'<div class="nav-sec" style="padding:14px 12px 6px;font-size:11px;opacity:.5">الشؤون الإدارية</div>':''}<a class="${PAGE===n.id?'on':''}" data-go="${n.id}"><span class="ic">${I(n.ic)}</span>${n.t}${c?`<span class="bd">${c}</span>`:''}</a>`;}).join('');
  const b=$('#bellB .bd'),n=unread();if(b){b.textContent=n>99?'99+':n;b.style.display=n?'':'none';}
  const o=$('#offs');if(o)o.textContent=D.dayOffset?'(مُقدَّم '+D.dayOffset+' يوماً)':'';}
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(!a||!ME)return;e.preventDefault();go(a.dataset.go);$('#side')?.classList.remove('open');$('#scrim')?.classList.remove('on');});
document.addEventListener('click',e=>{const b=e.target.closest('[data-day]');if(!b||!ME)return;D.dayOffset+=+b.dataset.day;save();toast('قُدِّم التاريخ '+b.dataset.day+' يوم لأغراض التجربة');go(PAGE,true);});
function go(page,soft){PAGE=page;checkDeadlines();renderNav();const [t,c]=TITLES[page]||[page,''];
  $('#ptitle').textContent=page==='dash'&&ME.role==='gm'?'لوحة التحكم':t;$('#pcrumb').textContent=c||ROLE[ME.role]+' · '+ME.name;document.title=t+' — '+APP.name;
  $('#ptools').innerHTML=ME.role==='sec'&&['dash','projects'].includes(page)?`<button class="btn btn-p btn-s" data-go="new">${I('plus',16)} فتح ملف مشروع</button>`:ME.role==='mem'&&['dash','daily'].includes(page)?`<button class="btn btn-p btn-s" data-newdr>${I('file',16)} تقرير اليوم</button>`:'';
  const pg=$('#page');if(!soft){pg.style.animation='none';pg.offsetHeight;pg.style.animation='';}
  PAGES[page]();kick(pg);}
function toggleTheme(){const r=document.documentElement,d=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=d?'light':'dark';try{localStorage.setItem('theme',r.dataset.theme);}catch(e){}}

/* ---------------- الإشعارات ---------------- */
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
  $$('[data-ni]',p).forEach(el=>el.onclick=()=>{const n=L.find(x=>x.id===el.dataset.ni);n.read=true;save();closePop();renderNav();if(n.pid)openProject(n.pid);else if(n.lv)openLeave(n.lv);else if(n.memo)openMemo(n.memo);else if(n.dr)go('daily');});}
function openMe(){if($('#mpop')){closePop();return;}closePop();const u=ME,p=document.createElement('div');p.className='hpop mpop';p.id='mpop';
  p.innerHTML=`<div class="mp-u">${av(u,44)}<div><b>${esc(u.name)}</b><small>${ROLE[u.role]}</small></div></div>
    <button data-mp="theme">${I('moon',18)} الوضع الليلي / النهاري</button><button data-mp="out" class="out">${I('logout',18)} تسجيل الخروج</button>`;
  document.body.appendChild(p);p.onclick=e=>{const b=e.target.closest('[data-mp]');if(!b)return;closePop();if(b.dataset.mp==='theme')toggleTheme();else confirmLogout();};}

/* =========================================================
   الصفحات
   ========================================================= */
const PAGES={};
function stepsOf(p){const r0=p.reviews[0]||{},cr=p.reviews.find(r=>r.kind==='contract'||r.kind==='both');
  const s=[['قيد العطاء',1],['التهميش والإحالة',r0.status&&r0.status!=='gm'?1:0],['قرار العطاء',r0.decision?(r0.status==='rejected'?-1:1):0],
    ['العقد',cr&&cr.decision?(cr.status==='rejected'?-1:1):0],['المستخلصات',p.payments.length?1:0]];
  return `<div class="steps">${s.map(([t,d],i)=>`<div class="step ${d<0?'no':d?'done':''}"><div class="c">${d<0?'✕':d?'✓':i+1}</div>${t}</div>`).join('')}</div>`;}
function pRow(p,i){const n=names(p),t=timer(p),r=last(p),st=RST[r.status],sg=stage(p);
  return `<div class="req-row" style="animation-delay:${i*35}ms" data-p="${p.id}"><div class="req-ic">${I('briefcase')}</div>
    <div style="min-width:0"><b>${esc(n.p)}</b> <span class="chip ${sg[1]}">${sg[0]}</span> <span class="chip ${t.ch}">${t.label}</span>${p.source==='member'?` <span class="chip ch-info">فتحه عضو: ${esc(userBy(p.createdBy).name)}</span>`:''}${entryDelay(p)?` <span class="chip ch-warn">قُيِّد متأخراً ${dys(entryDelay(p))}</span>`:''}
      <div class="muted" style="font-size:13px">${esc(n.m)} › ${esc(n.e)}${p.contract?' · قيمة العقد '+money(p.contract.value,p.contract.cur):' · لم يُرفق العقد بعد'}</div>${stepsOf(p)}</div>
    <div style="text-align:left"><span class="chip ${st[1]}">${st[0]}</span>${needsAction(p)?'<div class="chip ch-gold mt">'+I('bell',14)+' بحاجة إلى إجرائك</div>':''}<div class="muted" style="font-size:11px;margin-top:6px">${esc(p.no)} · ${dmy(p.createdAt)}</div></div></div>`;}
const unref=p=>!tenderRv(p).referredAt;
const sorted=L=>L.slice().sort((a,b)=>(unref(a)?0:1)-(unref(b)?0:1)||(pending(a)?0:1)-(pending(b)?0:1)||timer(b).el-timer(a).el);
function bindRows(){$$('[data-p]').forEach(el=>el.onclick=()=>openProject(el.dataset.p));}
const emptyB=(ic,t)=>`<div class="empty"><div class="e">${I(ic,34)}</div>${t}</div>`;

PAGES.dash=()=>{const L=D.projects.filter(visible),open=L.filter(pending);
  const act=sorted(L.filter(needsAction)),near=sorted(L.filter(p=>unref(p)&&timer(p).el>=21)),pays=L.flatMap(p=>p.payments.map(x=>({x,p}))).sort((a,b)=>b.x.at-a.x.at).slice(0,5);
  const k=[['قيد التهميش لدى المدير العام',L.filter(p=>last(p).status==='gm').length,'var(--gold-soft)','file'],['قيد الدراسة',L.filter(p=>last(p).status==='study').length,'var(--info-soft)','hourglass'],
    ['قاربت مهلتها على الانتهاء',L.filter(p=>unref(p)&&timer(p).el>=21&&timer(p).el<=LIMIT).length,'var(--em-soft)','clock'],['انتهت المهلة القانونية',L.filter(lapsed).length,'var(--bad-soft)','alert']];
  $('#page').innerHTML=`
  <div class="card" style="background:var(--navy);color:#fff;border:none;display:flex;align-items:center;gap:16px;flex-wrap:wrap">
    <div style="flex:1;min-width:180px"><div style="opacity:.7;font-size:13px">مرحباً بكم</div><div style="font-size:22px;font-weight:800">${esc(ME.role==='gm'?'السيد المدير العام':ME.role==='fahs'?'السيد مدير إدارة فحص العقود':ME.name)}</div>
    <div style="opacity:.75;font-size:13px;margin-top:4px">${dLong(now())}${act.length?' · يوجد '+act.length+' ملفات بحاجة إلى إجرائكم':''}</div></div>
    ${ME.role==='sec'?`<button class="btn btn-gold" data-go="new">${I('plus',17)} فتح ملف مشروع</button>`:''}</div>
  <div class="grid g4 mt">${k.map(([t,v,bg,ic],i)=>`<div class="card stat" style="animation-delay:${i*.05}s"><div class="ico" style="background:${bg}">${I(ic,18)}</div><div class="k">${t}</div><div class="v" data-count="${v}">0</div></div>`).join('')}</div>
  <div class="grid g3 mt">
    <div class="card"><h3>${I('bell',18)} بحاجة إلى إجرائكم<span class="r">${act.length}</span></h3>${act.length?act.slice(0,6).map((p,i)=>`<div class="list-item" style="animation-delay:${i*30}ms" data-p="${p.id}"><div class="req-ic" style="width:36px;height:36px">${I('briefcase',17)}</div><div class="li-main"><b>${esc(names(p).p)}</b><small>${stage(p)[0]} · ${RST[last(p).status][0]}</small></div><span class="chip ${timer(p).ch}">${timer(p).el}</span></div>`).join(''):emptyB('check','لا توجد ملفات بحاجة إلى إجرائكم')}</div>
    <div class="card"><h3>${I('clock',18)} ملفات قاربت مهلتها القانونية على الانتهاء<span class="r">${near.length}</span></h3>${near.length?near.slice(0,6).map((p,i)=>`<div class="list-item" style="animation-delay:${i*30}ms" data-p="${p.id}"><div class="li-main"><b>${esc(names(p).p)}</b><small>${esc(names(p).e)}</small></div><span class="chip ${timer(p).ch}">${timer(p).label}</span></div>`).join(''):emptyB('check','لا توجد ملفات مهددة بانتهاء المهلة')}</div>
    <div class="card"><h3>${I('download',18)} آخر المستخلصات<span class="r">${pays.length}</span></h3>${pays.length?pays.map(({x,p},i)=>`<div class="list-item" style="animation-delay:${i*30}ms" data-p="${p.id}"><div class="li-main"><b>${money(x.value,p.contract.cur)}</b><small>المستخلص رقم ${x.n} · ${esc(names(p).p)}</small></div><span class="muted" style="font-size:12px">${dmy(x.at)}</span></div>`).join(''):emptyB('download','لم تُقيَّد مستخلصات بعد')}</div>
  </div>`;bindRows();};

PAGES.projects=()=>{const L=D.projects.filter(visible);
  let tabs=[['act','بحاجة إلى إجراء',L.filter(needsAction)],['open','قيد الإجراء',L.filter(pending)],['done','صدر فيها قرار',L.filter(p=>!pending(p))],['all','الكل',L]];
  if(ME.role==='sec')tabs=[tabs[3],tabs[0],tabs[1],tabs[2]].map((t,i)=>i===1?['act','بانتظار إرفاق العقد',t[2]]:t);
  if(!tabs.find(t=>t[0]===CTAB))CTAB=tabs[0][0];const cur=sorted(tabs.find(t=>t[0]===CTAB)[2]);
  $('#page').innerHTML=`<div class="tabs">${tabs.map(t=>`<button class="${CTAB===t[0]?'on':''}" data-ct="${t[0]}">${t[1]}${t[2].length&&t[0]!=='all'?`<span class="bd">${t[2].length}</span>`:''}</button>`).join('')}</div>
    <div class="card" style="padding:6px">${cur.length?cur.map(pRow).join(''):emptyB('inbox','لا توجد ملفات في هذا التصنيف')}</div>`;
  $$('[data-ct]').forEach(b=>b.onclick=()=>{CTAB=b.dataset.ct;go('projects',true);});bindRows();};

/* ---------- نموذج العقد (مشترك) ---------- */
const R='<span style="color:var(--bad)">*</span>';
function contractFields(v,pre){return `<div class="f3">
  <div class="field"><label>رقم العقد ${R}</label><input class="inp" data-${pre}="number" value="${esc(v.number||'')}"></div>
  <div class="field"><label>قيمة العقد ${R}</label><div class="curin"><input class="inp" data-${pre}="value" inputmode="numeric" value="${esc(v.value||'')}"><select class="inp" data-${pre}="cur" aria-label="عملة العقد">${Object.entries(CURS).map(([k,c])=>`<option value="${k}" ${(v.cur||'LYD')===k?'selected':''}>${c.s} — ${c.n}</option>`).join('')}</select></div></div>
  <div class="field"><label>الشركة المنفذة (المتعاقَد معها) ${R}</label><input class="inp" data-${pre}="company" value="${esc(v.company||'')}"></div>
  <div class="field"><label>الرقم الإشاري لكتاب الإحالة ${R}</label><input class="inp" data-${pre}="ref" value="${esc(v.ref||'')}"></div>
  <div class="field"><label>تاريخ الورود ${R}</label><input class="inp" type="date" data-${pre}="refDate" value="${esc(v.refDate||isoD(now()))}"></div>
  <div class="field"><label>الإضافة</label><input class="inp" data-${pre}="addition" value="${esc(v.addition||'')}" placeholder="يُحدَّد لاحقاً"></div></div>
  <div class="muted vw" style="font-size:13px;margin:-4px 0 10px">${esc(tafqeet(String(v.value||'').replace(/\D/g,''),v.cur))}</div>
  <div class="field"><label>ملاحظات</label><textarea class="inp" data-${pre}="notes" rows="2">${esc(v.notes||'')}</textarea></div>`;}
function contractCheck(v){if(['number','value','company','ref'].some(k=>!String(v[k]||'').trim()))return 'يتعيّن استيفاء جميع حقول العقد الإلزامية (*)';
  if(!Number(String(v.value).replace(/[^\d.]/g,'')))return 'قيمة العقد المدخلة غير صحيحة';if(!(v.docs||[]).length)return 'يتعيّن إرفاق نسخة من العقد';return '';}
const contractOf=v=>({cur:v.cur||'LYD',number:v.number.trim(),value:Number(String(v.value).replace(/[^\d.]/g,'')),company:v.company.trim(),ref:v.ref.trim(),refDate:v.refDate||isoD(now()),addition:(v.addition||'').trim(),notes:(v.notes||'').trim(),docs:v.docs,addedAt:now()});

/* ---------- فتح ملف مشروع ---------- */
let F=null;
PAGES.new=()=>{if(!canOpen()){$('#page').innerHTML=emptyB('key','لا تملك صلاحية فتح ملف العطاء');return;}
  const MINS=allowedMins(ME.u);
  if(!F)F={m:MINS[0]?.id||'',e:'',p:'',t:{refDate:isoD(now()),docs:[]},c:{refDate:isoD(now()),docs:[]},withC:false};
  if(!MINS.find(x=>x.id===F.m))F.m=MINS[0]?.id||'';
  const m=MINS.find(x=>x.id===F.m),ents=m?m.entities.filter(e=>entAllowed(ME.u,m.id,e.id)):[];if(!ents.find(x=>x.id===F.e))F.e=ents[0]?.id||'';
  const e=ents.find(x=>x.id===F.e),projs=e?e.projects:[];if(F.p!=='__new'&&!projs.find(x=>x.id===F.p))F.p=projs[0]?.id||'__new';
  const opt=(L,sel)=>L.map(x=>`<option value="${x.id}" ${x.id===sel?'selected':''}>${esc(x.name)}</option>`).join('');
  $('#page').innerHTML=`<div class="grid ncg">
  <div>
    ${ME.role==='mem'?`<div class="annot mb">${I('key',15)} نطاق صلاحيتك في فتح العطاء: <b>${esc(scopeText(ME.u))}</b></div>`:''}
    <div class="card"><h3>${I('briefcase',18)} أولاً: الجهة والمشروع</h3><div class="f3">
      <div class="field"><label>الوزارة ${R}</label><select class="inp" data-f="m">${opt(MINS,F.m)}</select></div>
      <div class="field"><label>الجهة ${R}</label><select class="inp" data-f="e">${opt(ents,F.e)||'<option value="">— تُضاف الجهة من شاشة التكوين —</option>'}</select></div>
      <div class="field"><label>المشروع ${R}</label><select class="inp" data-f="p">${opt(projs,F.p)}<option value="__new" ${F.p==='__new'?'selected':''}>+ مشروع جديد…</option></select></div></div>
      ${F.p==='__new'?`<div class="field"><label>مسمّى المشروع الجديد ${R}</label><input class="inp" data-f="pname" value="${esc(F.pname||'')}"></div>`:''}
      <div class="f2"><div class="field"><label>الجهة المالكة</label><input class="inp" data-f="owner" value="${esc(F.owner||'')}" placeholder="${esc(e?e.name:'')}"></div>
      <div class="field"><label>موقع التنفيذ</label><input class="inp" data-f="location" value="${esc(F.location||'')}"></div></div></div>

    <div class="card mt"><h3>${I('file',18)} ثانياً: العطاء</h3><div class="f2">
      <div class="field"><label>الرقم الإشاري لكتاب الإحالة ${R}</label><input class="inp" data-t="ref" value="${esc(F.t.ref||'')}"></div>
      <div class="field"><label>تاريخ الورود ${R}</label><input class="inp" type="date" data-t="refDate" value="${esc(F.t.refDate)}"></div></div>
      <div class="field"><label>موضوع العطاء</label><input class="inp" data-t="subject" value="${esc(F.t.subject||'')}" placeholder="مثال: عطاء صيانة المبنى الرئيسي"></div>
      <div class="field"><label>مستندات العطاء وصوره ${R}</label>${dropZone('tFiles','إرفاق مستندات العطاء وصوره')}<div class="mt" id="tDocs">${docsHtml(F.t.docs,1)}</div></div>
      <div class="field" style="margin:0"><label>ملاحظات</label><textarea class="inp" data-t="notes" rows="2">${esc(F.t.notes||'')}</textarea></div></div>

    <div class="card mt"><h3>${I('sign',18)} ثالثاً: العقد</h3>
      <div class="seg2" role="radiogroup" aria-label="حالة العقد">
        <button type="button" role="radio" aria-checked="${!F.withC}" class="${!F.withC?'on':''}" data-wc="0">${I('hourglass',22)}<b>يُرفق العقد لاحقاً عند وروده</b><small>يُحال العطاء وحده الآن، ويُستكمل الملف بالعقد متى ورد</small></button>
        <button type="button" role="radio" aria-checked="${F.withC}" class="${F.withC?'on':''}" data-wc="1">${I('check',22)}<b>إرفاق العقد الآن</b><small>للمشروعات القائمة التي يتوفر عقدها، فيُحال العطاء والعقد معاً</small></button></div>
      ${F.withC?`<div class="mt">${contractFields(F.c,'c')}<div class="field" style="margin:0"><label>نسخة العقد ${R}</label>${dropZone('cFiles','إرفاق نسخة العقد')}<div class="mt" id="cDocs">${docsHtml(F.c.docs,1)}</div></div></div>`:''}</div>
  </div>
  <div class="ncside">
    <div class="card" id="ncT">${ncTimer()}</div>
    <div class="card mt" style="font-size:14px;line-height:1.8">يُحال الملف فور حفظه إلى <b>المدير العام</b> للتهميش عليه وإحالته إلى الإدارات المختصة، وتتولى <b>إدارة فحص العقود</b> رئاسة الدراسة وإصدار القرار.</div>
    <button class="btn btn-p btn-block mt" id="saveP">${I('send',17)} حفظ وإحالة إلى المدير العام</button>
  </div></div>`;
  $('#saveP').onclick=saveProject;
  $$('[data-wc]').forEach(b=>b.onclick=()=>{F.withC=b.dataset.wc==='1';go('new',true);});
  bindDocs('tFiles','tDocs',F.t.docs);if(F.withC)bindDocs('cFiles','cDocs',F.c.docs);};
function ncTimer(){const st=fromIso(F.t.refDate),el=Math.max(1,Math.floor((dayStart(now())-st)/DAY)+1),left=LIMIT-el,dl=Math.max(0,el-1);
  const col=el>LIMIT?'var(--bad)':el>=26?'var(--em)':el>=21?'var(--warn)':'var(--ok)';
  return `<div class="muted" style="font-size:13px;font-weight:700">المهلة القانونية</div>
    <div style="display:flex;align-items:baseline;gap:8px;margin:6px 0"><span style="font-size:40px;font-weight:800;color:${col}">${Math.max(0,left)}</span>${el>LIMIT?'— انتهت المهلة':'يوماً متبقية'}</div>
    <div class="muted" style="font-size:12.5px;line-height:1.8">تُحتسب المهلة من تاريخ كتاب العطاء: ${dLong(st)}<br>وتنتهي في: ${dLong(st+(LIMIT-1)*DAY)}<br>ولا يوقفها إلا تهميش المدير العام وإحالته.</div>
    ${dl?`<div class="chip ch-warn mt" style="white-space:normal">يُقيَّد الملف بعد ${dys(dl)} من تاريخ الكتاب، ويُثبت التأخير في القيد</div>`:''}`;}
function bindDocs(inp,box,arr){const i=$('#'+inp);if(!i)return;
  const sb=document.querySelector('[data-scan="'+inp+'"]');if(sb)sb.onclick=()=>openScanner(pages=>{arr.push(...pages);const bx=$('#'+box);if(bx)bx.innerHTML=docsHtml(arr,1);});
  i.onchange=async()=>{const n=await readFiles(i.files);arr.push(...n);i.value='';$('#'+box).innerHTML=docsHtml(arr,1);toast(n.length===1?'أُرفق ملف واحد':'أُرفق عدد ('+n.length+') من الملفات');};
  $('#'+box).onclick=e=>{const r=e.target.closest('[data-rm]');if(!r)return;e.stopPropagation();const k=arr.findIndex(d=>d.id===r.dataset.rm);if(k>=0)arr.splice(k,1);$('#'+box).innerHTML=docsHtml(arr,1);};}
document.addEventListener('input',e=>{if(!F||PAGE!=='new')return;const d=e.target.dataset||{};
  if(d.f)F[d.f]=e.target.value;else if(d.t){F.t[d.t]=e.target.value;if(d.t==='refDate'&&e.target.value&&$('#ncT'))$('#ncT').innerHTML=ncTimer();}else if(d.c){F.c[d.c]=e.target.value;if(d.c==='value'||d.c==='cur'){const w=e.target.closest('.card').querySelector('.vw');if(w)w.textContent=tafqeet(String(F.c.value||'').replace(/\D/g,''),F.c.cur);}}});
document.addEventListener('change',e=>{if(!F||PAGE!=='new')return;const f=e.target.dataset?.f;if(!f)return;F[f]=e.target.value;
  if(['m','e','p'].includes(f)){if(f==='m'){F.e='';F.p='';}if(f==='e')F.p='';go('new',true);}});
function saveProject(){
  if(!F.m||!F.e)return toast('يتعيّن تحديد الوزارة والجهة',1);
  if(!entAllowed(ME.u,F.m,F.e))return toast('لا تملك صلاحية فتح العطاء لهذه الجهة',1);
  if(F.p==='__new'&&!String(F.pname||'').trim())return toast('يتعيّن إدخال مسمّى المشروع الجديد',1);
  if(!String(F.t.ref||'').trim())return toast('يتعيّن إدخال الرقم الإشاري للعطاء',1);
  if(!F.t.refDate||fromIso(F.t.refDate)>now())return toast('تاريخ ورود كتاب العطاء غير صحيح',1);
  if(!F.t.docs.length)return toast('يتعيّن إرفاق مستند واحد على الأقل من مستندات العطاء',1);
  if(F.withC){const er=contractCheck(F.c);if(er)return toast(er,1);}
  const ent=D.ministries.find(x=>x.id===F.m).entities.find(x=>x.id===F.e);let pid=F.p;
  if(pid==='__new'){pid=uid();ent.projects.push({id:pid,name:F.pname.trim()});}
  D.seq++;const t=now();
  const p={id:uid(),no:'رصد-'+new Date(t).getFullYear()+'-'+String(D.seq).padStart(4,'0'),ministryId:F.m,entityId:F.e,projectId:pid,createdAt:t,createdBy:ME.u,
    owner:(F.owner||ent.name).trim(),location:(F.location||'').trim(),notes:'',tender:{ref:F.t.ref.trim(),refDate:F.t.refDate,subject:(F.t.subject||'').trim(),notes:(F.t.notes||'').trim(),docs:F.t.docs},
    contract:F.withC?contractOf(F.c):null,reviews:[{id:uid(),kind:F.withC?'both':'tender',submittedAt:t,status:'gm',annotation:'',referred:[],depNotes:{},decision:null,addressed:false}],payments:[],messages:[],log:[],a25:false,aExp:false};
  if(ME.role==='mem')p.source='member';const mm=F.memoId&&D.memos.find(x=>x.id===F.memoId);if(mm){mm.pid=p.id;p.memoId=mm.id;}
  D.projects.push(p);if(ME.role==='mem')logp(p,'فتح العضو ملف العطاء بموجب الصلاحية الممنوحة له'+(mm?'، وأُرفق به محضر الاجتماع رقم م/'+p2(mm.no):''));logp(p,F.withC?'فُتح ملف المشروع وقُيِّد العطاء والعقد، وأُحيلا إلى المدير العام':'فُتح ملف المشروع وقُيِّد العطاء، وأُحيل إلى المدير العام');
  const dl=entryDelay(p),tm=timer(p);notify('gm','ورود '+KIND[F.withC?'both':'tender']+' للتهميش — متبقٍّ '+dys(Math.max(0,tm.left))+' من المهلة',names(p).p+' · '+p.no,'new',p.id);
  if(dl){logp(p,'ثبت قيد الملف بعد '+dys(dl)+' من تاريخ كتاب العطاء');notify('gm','قيد متأخر — '+p.no,'قُيِّد الملف بعد '+dys(dl)+' من تاريخ الكتاب، وتُحتسب المدة من تاريخ الكتاب','remind',p.id);}
  if(!save()){D.projects.pop();return;}F=null;toast('تم الحفظ والإحالة إلى المدير العام');go('projects');openProject(p.id);}

/* ---------- التكوين ---------- */
PAGES.config=()=>{if(ME.role!=='sec'){$('#page').innerHTML=emptyB('key','هذه الصفحة مخصّصة للأمينة الإدارية');return;}
  $('#page').innerHTML=`<div class="toolbar"><button class="btn btn-p" data-add="m">${I('plus',16)} إضافة وزارة</button></div>
  <div class="grid g3">${D.ministries.map((m,i)=>`<div class="card" style="animation-delay:${i*.05}s"><h3>${I('briefcase',18)} ${esc(m.name)}<span class="r"><button class="btn btn-g btn-s" data-add="e" data-m="${m.id}">+ جهة</button></span></h3>
    ${m.entities.map(e=>`<div class="dep" style="margin-bottom:8px"><div class="dep-h"><b>${esc(e.name)}</b><button class="btn btn-g btn-s" data-add="p" data-m="${m.id}" data-e="${e.id}">+ مشروع</button></div>
      <ul class="tree">${e.projects.map(p=>`<li>${esc(p.name)}</li>`).join('')||'<li class="muted">لا توجد مشروعات</li>'}</ul></div>`).join('')||'<div class="muted">لا توجد جهات</div>'}</div>`).join('')}</div>`;
  $$('[data-add]').forEach(b=>b.onclick=()=>{const k=b.dataset.add,m=D.ministries.find(x=>x.id===b.dataset.m),e=m&&m.entities.find(x=>x.id===b.dataset.e);
    const t=k==='m'?'إضافة وزارة':k==='e'?'إضافة جهة تابعة لـ'+m.name:'إضافة مشروع تابع لـ'+e.name;
    const w=modal(t,`<div class="field"><label>المسمّى</label><input class="inp" id="nm"></div>`,`<button class="btn btn-g" data-x>إلغاء</button><button class="btn btn-p" id="nok">حفظ</button>`,'sm');
    const i=$('#nm',w);i.focus();const ok=()=>{const v=i.value.trim();if(!v)return toast('يتعيّن إدخال المسمّى',1);
      if(k==='m')D.ministries.push({id:uid(),name:v,entities:[]});else if(k==='e')m.entities.push({id:uid(),name:v,projects:[]});else e.projects.push({id:uid(),name:v});
      save();closeModal(w);toast('تمت الإضافة');go('config',true);};
    $('#nok',w).onclick=ok;i.onkeydown=ev=>{if(ev.key==='Enter')ok();};});};

['announce','summary'].forEach(k=>PAGES[k]=()=>{const ic={announce:'msg',summary:'chart'}[k];
  $('#page').innerHTML=`<div class="card soonp"><div class="empty"><div class="e">${I(ic,40)}</div><b style="font-size:17px;color:var(--text)">${TITLES[k][0]}</b><br>هذا القسم قيد الإعداد.</div></div>`;});

/* ---------- ملف المشروع ---------- */
let CT='stages';
function openProject(id){const p=D.projects.find(x=>x.id===id);if(!p||!visible(p))return toast('لا تملك صلاحية الاطلاع على هذا الملف',1);
  CT='stages';const w=modal(`${I('briefcase',18)} ${esc(names(p).p)}`,'','','cmodal');w.dataset.pid=id;renderPM(w);}
function renderPM(w){const p=D.projects.find(x=>x.id===w.dataset.pid),n=names(p),t=timer(p),r=last(p),st=RST[r.status],sg=stage(p);
  const txt=t.frozen?(t.over?'اتُّخذ الإجراء القانوني بعد انتهاء المهلة (اليوم '+t.el+')':'اتُّخذ الإجراء القانوني في اليوم '+t.el+' من المهلة'):t.over?'انتهت المهلة القانونية':t.left>1?'متبقٍّ '+dys(t.left)+' على انتهاء المهلة القانونية':t.left===1?'متبقٍّ يوم واحد على انتهاء المهلة القانونية':'اليوم آخر أيام المهلة القانونية';
  const dl=entryDelay(p);
  const ring=Math.min(1,t.el/LIMIT)*170,tabs=[['stages','المراحل والقرارات'],['pay','المستخلصات ('+p.payments.length+')'],['visits','الزيارات الميدانية ('+D.daily.filter(x=>x.pid===p.id&&x.status!=='returned').length+')'],['data','بيانات المشروع'],['chat','المراسلات ('+p.messages.length+')'],['log','سجل الإجراءات']];
  $('.mb2',w).innerHTML=`
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px"><span class="chip ${sg[1]}">${sg[0]}</span><span class="chip ${st[1]}">${st[0]}</span><span class="chip ch-n">${esc(p.no)}</span><span class="muted" style="font-size:13px">${esc(n.m)} › ${esc(n.e)}</span></div>
    <div class="tmr ${t.k}"><svg width="58" height="58" viewBox="0 0 64 64" role="img" aria-label="اليوم ${t.el} من 30"><circle cx="32" cy="32" r="27" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="7"/><circle cx="32" cy="32" r="27" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-dasharray="${ring} 170" transform="rotate(-90 32 32)"/><text x="32" y="38" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor" font-family="Tajawal">${t.el}</text></svg>
      <div><b>${txt}</b><small>تاريخ كتاب العطاء ${dLong(fromIso(p.tender.refDate))} · انتهاء المهلة ${dLong(t.deadline)}${t.frozen?' · التهميش والإحالة '+dLong(tenderRv(p).referredAt):''}${dl?' · قُيِّد في المنظومة بعد '+dys(dl)+' من تاريخ الكتاب':''}</small></div></div>
    <div class="card mt" style="padding:12px 14px">${stepsOf(p)}</div>
    <div class="tabs mt">${tabs.map(([k,l])=>`<button class="${CT===k?'on':''}" data-pm="${k}">${l}</button>`).join('')}</div>
    <div>${({stages:pmStages,pay:pmPay,visits:pmVisits,data:pmData,chat:pmChat,log:pmLog})[CT](p)}</div>`;
  const f=pmFoot(p);let mf=$('.mf',w);if(f){if(!mf){mf=document.createElement('div');mf.className='mf';$('.modal',w).appendChild(mf);}mf.innerHTML=f;}else if(mf)mf.remove();
  $$('[data-pm]',w).forEach(b=>b.onclick=()=>{CT=b.dataset.pm;renderPM(w);});bindPM(w,p);}
function tenderCard(p){const t=p.tender;return `<div class="card"><h3>${I('file',18)} العطاء<span class="r">الإشاري ${esc(t.ref)} · ورد ${esc(t.refDate)}</span></h3>
  ${t.subject?`<div style="font-size:14px;margin-bottom:8px"><b>الموضوع:</b> ${esc(t.subject)}</div>`:''}${docsHtml(t.docs)}${t.notes?`<div class="muted" style="font-size:13px;margin-top:8px">${esc(t.notes)}</div>`:''}</div>`;}
function contractCard(p){const c=p.contract;return `<div class="card"><h3>${I('sign',18)} العقد<span class="r">الإشاري ${esc(c.ref)} · ورد ${esc(c.refDate)}</span></h3>
  <div class="kv" style="margin-bottom:10px"><div><div class="k">رقم العقد</div><div class="v">${esc(c.number)}</div></div><div><div class="k">قيمة العقد</div><div class="v">${money(c.value,c.cur)}</div></div>
  <div style="grid-column:1/-1"><div class="k">القيمة كتابةً</div><div style="font-size:14px">${esc(tafqeet(c.value,c.cur))}</div></div>
  <div><div class="k">الشركة المنفذة</div><div class="v">${esc(c.company)}</div></div><div><div class="k">الإضافة</div><div class="v">${esc(c.addition||'—')}</div></div></div>${docsHtml(c.docs)}</div>`;}
function reviewBlock(p,r){
  if(r.status==='gm'){if(ME.role!=='gm')return `<div class="card empty" style="padding:22px"><div class="e">${I('hourglass',28)}</div>${KIND[r.kind]} قيد التهميش لدى المدير العام</div>`;
    return `<div class="card"><h3>${I('pen',18)} التهميش والإحالة — ${KIND[r.kind]}</h3>
      <div class="field"><label>نص الهامش</label><textarea class="inp" id="annot" rows="3">يُحال إلى الإدارات المختصة للدراسة وإبداء الرأي، على أن تتولى إدارة فحص العقود رئاسة الدراسة وإصدار القرار.</textarea></div>
      <div class="field" style="margin:0"><label>الإدارات المحال إليها</label>${Object.entries(DEPS).map(([k,d])=>`<label class="chk"><input type="checkbox" class="depk" value="${k}" checked ${d.lead?'disabled':''}><span><b>${d.name}</b> · ${d.mgr}${d.lead?' <span class="chip ch-info">رئاسة الدراسة</span>':''}</span></label>`).join('')}</div></div>`;}
  let h=`<div class="annot"><b>هامش المدير العام:</b> ${esc(r.annotation||'—')}</div>`;
  h+=r.referred.map(k=>{const d=DEPS[k];
    if(k==='fahs'){const x=r.decision;return `<div class="dep lead mt"><div class="dep-h"><b>${d.name} · ${d.mgr}</b><span class="chip ${x?(x.type==='approve'?'ch-ok':'ch-bad'):'ch-info'}">${x?(x.type==='approve'?'الموافقة':'الرفض')+' بتاريخ '+dmy(x.at):'رئاسة الدراسة · لم يصدر القرار'}</span></div>
      ${x?`<div style="font-size:14px"><b>${x.type==='approve'?'الملاحظات':'أسباب الرفض'}:</b> ${esc(x.notes)}</div>`:ME.role==='fahs'?`<div class="field" style="margin:0"><label>الملاحظات والتوصيات / أسباب الرفض</label><textarea class="inp" id="decN" rows="3" placeholder="يتعيّن تسبيب قرار الرفض"></textarea></div>`:''}</div>`;}
    const dn=r.depNotes[k];return `<div class="dep mt"><div class="dep-h"><b>${d.name} · ${d.mgr}</b><span class="chip ${dn?'ch-ok':'ch-n'}">${dn?'ورد الرأي بتاريخ '+dmy(dn.at):'بانتظار الرأي'}</span></div>
      <div style="font-size:14px" class="${dn?'':'muted'}">${dn?esc(dn.text):'لا يوجد حساب لهذه الإدارة في النسخة التجريبية.'}</div></div>`;}).join('');
  if(r.status==='rejected')h+=`<div class="mt">${r.addressed?`<span class="chip ch-ok">${I('check',14)} خوطبت الجهة بأسباب الرفض</span>`:'<span class="chip ch-warn">بانتظار مخاطبة المدير العام للجهة بأسباب الرفض</span>'}</div>`;
  return `<div class="card">${h}</div>`;}
function pmStages(p){let h='';const mm=p.memoId&&D.memos.find(x=>x.id===p.memoId);
  if(mm)h+=`<div class="card" style="margin-bottom:16px;border-color:var(--gold)"><h3>${I('pen',18)} محضر الاجتماع السابق لفتح العطاء<span class="r">م/${p2(mm.no)} · ${dmy(mm.sentAt)}</span></h3><div class="muted" style="font-size:13px;margin-bottom:10px">أعدّه ${esc(userBy(mm.by).name)} · ${mm.chat.length} رسالة مع المدير العام</div><button class="btn btn-g btn-s" data-openmemo="${mm.id}">${I('eye',15)} عرض المذكرة والمحادثة</button></div>`;
  p.reviews.forEach((r,i)=>{h+=`<div class="stg"><div class="stg-h"><span class="stg-n">${i+1}</span><b>المرحلة ${i===0?'الأولى':'الثانية'}: ${KIND[r.kind]}</b><span class="chip ${RST[r.status][1]}">${RST[r.status][0]}</span><span class="muted" style="font-size:12px">قُيِّدت ${dmy(r.submittedAt)}</span></div>
    ${r.kind!=='contract'?tenderCard(p):''}${r.kind!=='tender'?`<div class="mt">${contractCard(p)}</div>`:''}<div class="mt">${reviewBlock(p,r)}</div></div>`;});
  if(!p.contract){const ok=p.reviews[0].status==='approved';
    h+=`<div class="stg"><div class="stg-h"><span class="stg-n">2</span><b>المرحلة الثانية: العقد</b><span class="chip ch-n">لم يُرفق بعد</span></div>
    <div class="card empty" style="padding:22px"><div class="e">${I('sign',28)}</div>${ok?'صدرت الموافقة على العطاء. يُستكمل الملف بإرفاق العقد فور وروده، ويُحال إلى المدير العام وفق التسلسل ذاته.':'يُرفق العقد بعد البتّ في العطاء.'}</div></div>`;}
  return h;}
function pmPay(p){if(!contractApproved(p))return `<div class="card empty"><div class="e">${I('download',30)}</div>تُقيَّد المستخلصات بعد صدور الموافقة على العقد</div>`;
  const c=p.contract,paid=p.payments.reduce((a,x)=>a+x.value,0),pct=Math.round(paid/c.value*100);
  return `<div class="card"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:14px"><span>إجمالي المصروف: <b>${money(paid,c.cur)}</b> (${pct}%)</span><span>المتبقي من قيمة العقد: <b>${money(c.value-paid,c.cur)}</b></span></div>
    <div style="height:8px;border-radius:9px;background:var(--surface2);margin-top:8px;overflow:hidden"><div style="height:100%;width:${pct}%;background:var(--primary)"></div></div></div>
    <div class="mt">${p.payments.map(x=>`<div class="pay"><div class="dep-h"><b>المستخلص رقم ${x.n}</b><b>${money(x.value,c.cur)}</b></div><div style="font-size:13.5px">${esc(tafqeet(x.value,c.cur))}</div>
      <div class="muted" style="font-size:12.5px">الإشاري ${esc(x.ref)} · ورد ${esc(x.refDate)} · قيّدته ${esc(userBy(x.by).name)}</div>${x.docs&&x.docs.length?`<div class="mt">${docsHtml(x.docs)}</div>`:''}
      ${x.comments.map(m=>`<div class="bub" style="margin-top:6px;max-width:none"><b>${esc(userBy(m.by).name)}:</b> ${esc(m.text)}</div>`).join('')}
      ${ME.role!=='sec'?`<div style="display:flex;gap:8px;margin-top:8px"><input class="inp" data-pc="${x.id}" placeholder="إبداء ملاحظة على المستخلص…" style="padding:9px 12px"><button class="btn btn-g btn-s" data-pn="${x.id}">إضافة</button></div>`:''}</div>`).join('')||`<div class="card empty"><div class="e">${I('download',30)}</div>لم تُقيَّد مستخلصات بعد</div>`}</div>`;}
function pmData(p){const n=names(p);return `<div class="card kv"><div><div class="k">الوزارة</div><div class="v">${esc(n.m)}</div></div><div><div class="k">الجهة</div><div class="v">${esc(n.e)}</div></div>
  <div><div class="k">المشروع</div><div class="v">${esc(n.p)}</div></div><div><div class="k">الجهة المالكة</div><div class="v">${esc(p.owner)}</div></div>
  <div><div class="k">موقع التنفيذ</div><div class="v">${esc(p.location||'—')}</div></div><div><div class="k">رقم الملف</div><div class="v">${esc(p.no)}</div></div>
  <div><div class="k">تاريخ القيد</div><div class="v">${dLong(p.createdAt)}</div></div><div><div class="k">قيّدته</div><div class="v">${esc(userBy(p.createdBy).name)}</div></div></div>`;}
function pmChat(p){return `<div class="card"><div class="msgs">${p.messages.map(m=>`<div class="bub ${m.by===ME.u?'me':''}"><b>${esc(userBy(m.by).name)}:</b> ${esc(m.text)}<em>${timeAgo(m.at)}</em></div>`).join('')||'<div class="muted">لا توجد مراسلات بعد</div>'}</div>
  <div style="display:flex;gap:8px;margin-top:12px"><input class="inp" id="chatT" placeholder="اكتب مراسلة…"><button class="btn btn-p" id="chatS" aria-label="إرسال">${I('send',16)}</button></div></div>`;}
function pmLog(p){return `<div class="card">${p.log.slice().reverse().map(l=>`<div class="list-item" style="cursor:default">${av(userBy(l.by),32)}<div class="li-main"><b>${esc(l.text)}</b><small>${esc(userBy(l.by).name)} · ${dmy(l.at)}</small></div></div>`).join('')}
  <div class="muted" style="font-size:12px;margin-top:8px">في نسخة التشغيل: يُحفظ السجل بصورة نهائية لا تقبل الحذف أو التعديل، مع عنوان الجهاز.</div></div>`;}
function pmFoot(p){const r=last(p);
  if(CT==='stages'&&r.status==='gm'&&ME.role==='gm')return `<button class="btn btn-g" data-x>إغلاق</button><button class="btn btn-p" data-a="refer">${I('send',16)} التهميش والإحالة</button>`;
  if(CT==='stages'&&r.status==='study'&&ME.role==='fahs')return `<button class="btn btn-bad" data-a="reject">${I('x',16)} رفض مسبَّب</button><button class="btn btn-ok" data-a="approve">${I('check',16)} الموافقة</button>`;
  if(CT==='stages'&&r.status==='rejected'&&!r.addressed&&ME.role==='gm')return `<button class="btn btn-p" data-a="addressed">${I('check',16)} إثبات مخاطبة الجهة بأسباب الرفض</button>`;
  if(CT==='stages'&&ME.role==='sec'&&!p.contract&&r.status==='approved')return `<button class="btn btn-p" data-a="addc">${I('plus',16)} إرفاق العقد وإحالته</button>`;
  if(CT==='pay'&&contractApproved(p)&&ME.role==='sec')return `<button class="btn btn-p" data-a="addpay">${I('plus',16)} قيد مستخلص</button>`;
  return '';}
function refreshAll(w){renderPM(w);go(PAGE,true);}
function bindPM(w,p){const r=last(p);$$('[data-openmemo]',w).forEach(b=>b.onclick=()=>openMemo(b.dataset.openmemo));
  $$('[data-a]',w).forEach(b=>b.onclick=()=>{const a=b.dataset.a;
    if(a==='refer'){const txt=$('#annot',w).value.trim();if(!txt)return toast('يتعيّن إدخال نص الهامش',1);
      const deps=['fahs',...$$('.depk:checked',w).map(x=>x.value).filter(x=>x!=='fahs')];r.annotation=txt;r.referred=deps;r.status='study';r.referredAt=now();
      logp(p,'التهميش على '+KIND[r.kind]+' وإحالته إلى: '+deps.map(d=>DEPS[d].name).join('، ')+(r===tenderRv(p)?' — اتُّخذ الإجراء القانوني في اليوم '+timer(p).el+' من المهلة':''));
      notify('fahs','إحالة '+KIND[r.kind]+' للدراسة وإصدار القرار',names(p).p+' · '+p.no,'refer',p.id);notify('amina','تمت إحالة '+KIND[r.kind],p.no+' أُحيل إلى الإدارات المختصة','refer',p.id);
      save();toast('تم التهميش والإحالة');return refreshAll(w);}
    if(a==='approve'||a==='reject'){const notes=$('#decN',w).value.trim();if(a==='reject'&&!notes)return toast('يتعيّن تسبيب قرار الرفض',1);
      const cw=modal(a==='approve'?'تأكيد الموافقة':'تأكيد الرفض',`<div style="line-height:1.9">${a==='approve'?'سيُثبت قرار الموافقة على '+KIND[r.kind]+'، ويُشعَر كلٌّ من المدير العام والأمينة الإدارية.':'سيُثبت قرار الرفض مع أسبابه، ويُشعَر المدير العام لمخاطبة الجهة.'}<br><span class="muted" style="font-size:13px">لا يجوز تعديل القرار بعد إثباته.</span></div>`,`<button class="btn btn-g" data-x>إلغاء</button><button class="btn ${a==='approve'?'btn-ok':'btn-bad'}" id="cf">تأكيد</button>`,'sm');
      $('#cf',cw).onclick=()=>{r.decision={type:a,notes:notes||'دون ملاحظات',by:ME.u,at:now()};r.status=a==='approve'?'approved':'rejected';
        logp(p,(a==='approve'?'الموافقة على ':'رفض ')+KIND[r.kind]+' من إدارة فحص العقود');
        notify(['gm','amina'],'صدور قرار '+(a==='approve'?'الموافقة':'الرفض')+' — '+KIND[r.kind],a==='reject'?p.no+' · الأسباب: '+notes:names(p).p+' · '+p.no,'decision',p.id);
        save();closeModal(cw);toast(a==='approve'?'تم إثبات قرار الموافقة':'تم إثبات قرار الرفض');refreshAll(w);};return;}
    if(a==='addressed'){r.addressed=true;logp(p,'أُثبتت مخاطبة الجهة بأسباب الرفض');save();toast('تم الإثبات');return refreshAll(w);}
    if(a==='addc'){const v={refDate:isoD(now()),docs:[]};
      const cw=modal('إرفاق العقد وإحالته',`<div class="annot" style="margin-bottom:14px">لا تسري على العقد مهلة قانونية، إذ اتُّخذ الإجراء القانوني في مرحلة العطاء.</div>${contractFields(v,'k')}<div class="field" style="margin:0"><label>نسخة العقد ${R}</label>${dropZone('kFiles','إرفاق نسخة العقد')}<div class="mt" id="kDocs">${docsHtml(v.docs,1)}</div></div>`,
        `<button class="btn btn-g" data-x>إلغاء</button><button class="btn btn-p" id="kOk">${I('send',16)} حفظ وإحالة إلى المدير العام</button>`);
      cw.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;v[k]=e.target.value;if(k==='value'||k==='cur')$('.vw',cw).textContent=tafqeet(String(v.value||'').replace(/\D/g,''),v.cur);});
      bindDocs('kFiles','kDocs',v.docs);
      $('#kOk',cw).onclick=()=>{const er=contractCheck(v);if(er)return toast(er,1);p.contract=contractOf(v);
        p.reviews.push({id:uid(),kind:'contract',submittedAt:now(),status:'gm',annotation:'',referred:[],depNotes:{},decision:null,addressed:false});
        logp(p,'أُرفق العقد رقم '+p.contract.number+' وأُحيل إلى المدير العام');notify('gm','ورود العقد للتهميش',names(p).p+' · '+p.no,'new',p.id);
        if(!save())return;closeModal(cw);toast('تم إرفاق العقد وإحالته إلى المدير العام');refreshAll(w);};return;}
    if(a==='addpay'){const n=p.payments.length+1,docs=[];
      const pw=modal('قيد المستخلص رقم '+n,`<div class="field"><label>قيمة المستخلص (${CURS[p.contract.cur||'LYD'].n}) ${R}</label><input class="inp" id="pV" inputmode="numeric"></div><div class="muted" id="pW" style="font-size:13px;margin:-6px 0 12px">—</div>
        <div class="f2"><div class="field"><label>الرقم الإشاري ${R}</label><input class="inp" id="pR"></div><div class="field"><label>تاريخ الورود ${R}</label><input class="inp" type="date" id="pD" value="${isoD(now())}"></div></div>
        <div class="field" style="margin:0"><label>مستندات المستخلص</label>${dropZone('yFiles','إرفاق مستندات المستخلص')}<div class="mt" id="yDocs"></div></div>`,
        `<button class="btn btn-g" data-x>إلغاء</button><button class="btn btn-p" id="pOk">حفظ وإشعار الإدارات</button>`,'sm');
      bindDocs('yFiles','yDocs',docs);
      $('#pV',pw).oninput=e=>{const v=e.target.value.replace(/\D/g,'');$('#pW',pw).textContent=v?tafqeet(v,p.contract.cur):'—';};$('#pV',pw).focus();
      $('#pOk',pw).onclick=()=>{const v=Number($('#pV',pw).value.replace(/\D/g,'')),rf=$('#pR',pw).value.trim();if(!v||!rf)return toast('يتعيّن إدخال القيمة والرقم الإشاري',1);
        if(p.payments.reduce((x,y)=>x+y.value,0)+v>p.contract.value)return toast('يتجاوز مجموع المستخلصات قيمة العقد',1);
        p.payments.push({id:uid(),n,value:v,ref:rf,refDate:$('#pD',pw).value,at:now(),by:ME.u,docs,comments:[]});logp(p,'قُيِّد المستخلص رقم '+n+' بقيمة '+money(v,p.contract.cur));
        notify(['gm','fahs'],'قيد المستخلص رقم '+n+' — '+p.no,money(v,p.contract.cur)+' · إشعار للإدارات الثلاث','pay',p.id);if(!save())return;closeModal(pw);toast('تم قيد المستخلص وإشعار الإدارات الثلاث');refreshAll(w);};}});
  $$('[data-pn]',w).forEach(b=>b.onclick=()=>{const i=$(`[data-pc="${b.dataset.pn}"]`,w),t=i.value.trim();if(!t)return toast('يتعيّن كتابة الملاحظة',1);
    const x=p.payments.find(y=>y.id===b.dataset.pn);x.comments.push({by:ME.u,text:t,at:now()});logp(p,'إبداء ملاحظة على المستخلص رقم '+x.n);notify('amina','ملاحظة على المستخلص رقم '+x.n,ME.name+' · '+p.no,'msg',p.id);save();renderPM(w);});
  const cs=$('#chatS',w);if(cs){const send=()=>{const t=$('#chatT',w).value.trim();if(!t)return;p.messages.push({by:ME.u,text:t,at:now()});logp(p,'مراسلة على الملف');
    notify(Object.values(USERS).map(u=>u.u).filter(u=>u!==ME.u&&(u!=='fahs'||visibleTo('fahs',p))),'مراسلة جديدة — '+p.no,ME.name+': '+t.slice(0,60),'msg',p.id);save();renderPM(w);renderNav();};
    cs.onclick=send;$('#chatT',w).onkeydown=e=>{if(e.key==='Enter')send();};}}
const visibleTo=(u,p)=>!['fahs','mem'].includes(USERS[u].role)||p.createdBy===u||p.reviews.some(r=>r.referred.includes('fahs'));


/* =========================================================
   الشؤون الإدارية: الأعمال اليومية والإجازات
   ========================================================= */
const DRK={visit:'زيارة ميدانية لموقع مشروع',study:'دراسة ملف',meet:'حضور اجتماع',office:'أعمال مكتبية',other:'أخرى'};
const SITE={ok:['منتظم وفق الجدول الزمني','ch-ok'],late:['متأخر عن الجدول الزمني','ch-warn'],stop:['متوقف','ch-bad']};
const DRS={pending:['بانتظار اعتماد المدير المباشر','ch-warn'],approved:['معتمد','ch-ok'],returned:['مُعاد للاستيفاء','ch-bad']};
const LVT={annual:'إجازة سنوية',emergency:'إجازة طارئة',sick:'إجازة مرضية',unpaid:'إجازة بدون مرتب',hajj:'إجازة حج أو عمرة'};
const LVS={mgr:['لدى المدير المباشر','ch-warn'],sec:['بانتظار إحالة الأمينة الإدارية','ch-info'],gm:['لدى المدير العام للاعتماد','ch-gold'],approved:['معتمدة','ch-ok'],rejected:['مرفوضة','ch-bad']};
const ANNUAL=30;
function notifyX(to,title,body,kind,extra){[].concat(to).forEach(u=>D.notifs.push(Object.assign({id:uid(),to:u,title,body,kind,at:now(),read:false},extra)));}
const myMembers=()=>Object.values(USERS).filter(u=>u.mgr===ME.u).map(u=>u.u);
const pname=pid=>{const p=D.projects.find(x=>x.id===pid);return p?names(p).p:'—';};

function seedAdmin(t,p3,p5){
  D.daily=[
    {id:uid(),by:'khaled',date:isoD(t-6*DAY),at:t-6*DAY,kind:'visit',pid:p3.id,site:'ok',progress:35,text:'تمت معاينة موقع المشروع، وتبيّن انتظام الأعمال وفق الجدول الزمني، واستكمال أعمال الأساسات للبلوكين (أ) و(ب).',docs:[fdoc('صورة الموقع — الأساسات.jpg','img')],status:'approved',review:{by:'fahs',at:t-5*DAY,note:''}},
    {id:uid(),by:'khaled',date:isoD(t-1*DAY),at:t-1*DAY,kind:'visit',pid:p3.id,site:'late',progress:38,text:'لوحظ تأخر في توريد حديد التسليح، وتوقف العمل في البلوك (ج) منذ ثلاثة أيام. يُوصى بمخاطبة الجهة المالكة.',docs:[fdoc('صورة الموقع — البلوك ج.jpg','img')],status:'pending',review:null},
    {id:uid(),by:'khaled',date:isoD(t-2*DAY),at:t-2*DAY,kind:'study',pid:p5.id,text:'دراسة مستندات العطاء ومراجعة كراسة الشروط، وإعداد مسودة الملاحظات القانونية.',docs:[],status:'approved',review:{by:'fahs',at:t-2*DAY,note:''}}];
  D.leaves=[
    {id:uid(),no:1,by:'khaled',type:'annual',from:isoD(t+10*DAY),to:isoD(t+14*DAY),days:5,reason:'ظروف عائلية',sub:'',at:t-1*DAY,status:'sec',trail:[{by:'khaled',at:t-1*DAY,act:'تقديم الطلب'},{by:'fahs',at:t-1*DAY+3600e3,act:'موافقة المدير المباشر',note:''}]},
    {id:uid(),no:2,by:'khaled',type:'emergency',from:isoD(t-20*DAY),to:isoD(t-20*DAY),days:1,reason:'مراجعة جهة حكومية',sub:'',at:t-21*DAY,status:'approved',trail:[{by:'khaled',at:t-21*DAY,act:'تقديم الطلب'},{by:'fahs',at:t-21*DAY,act:'موافقة المدير المباشر'},{by:'amina',at:t-21*DAY,act:'إحالة إلى المدير العام'},{by:'gm',at:t-20*DAY,act:'اعتماد الإجازة'}]}];
  D.lvSeq=2;
}

/* ---------- الصلاحيات ---------- */
function dailyAction(){if(ME.role==='fahs')return D.daily.filter(x=>x.status==='pending'&&userBy(x.by).mgr===ME.u);if(ME.role==='mem')return D.daily.filter(x=>x.by===ME.u&&x.status==='returned');return [];}
function leaveAction(){const L=D.leaves;if(ME.role==='fahs')return L.filter(x=>x.status==='mgr'&&userBy(x.by).mgr===ME.u);if(ME.role==='sec')return L.filter(x=>x.status==='sec');if(ME.role==='gm')return L.filter(x=>x.status==='gm');return [];}
const workDays=(a,b)=>{let n=0;for(let d=fromIso(a);d<=fromIso(b);d+=DAY){const w=new Date(d).getDay();if(w!==5&&w!==6)n++;}return n;};
const usedAnnual=u=>D.leaves.filter(x=>x.by===u&&x.type==='annual'&&['approved','gm','sec','mgr'].includes(x.status)).reduce((a,x)=>a+x.days,0);

/* ---------- لوحة العضو ---------- */
const _dash=PAGES.dash;
PAGES.dash=()=>{if(ME.role!=='mem')return _dash();
  const mine=D.daily.filter(x=>x.by===ME.u),today=mine.find(x=>x.date===isoD(now())),L=D.projects.filter(visible),ret=mine.filter(x=>x.status==='returned');
  $('#page').innerHTML=`
  <div class="card" style="background:var(--navy);color:#fff;border:none;display:flex;align-items:center;gap:16px;flex-wrap:wrap">
    <div style="flex:1;min-width:180px"><div style="opacity:.7;font-size:13px">مرحباً بكم</div><div style="font-size:22px;font-weight:800">${esc(ME.name)}</div>
      <div class="${today?'todayok':'todayno'}">${I(today?'check':'alert',14)} ${today?'قُدِّم تقرير اليوم':'لم يُقدَّم تقرير اليوم بعد'}</div></div>
    <div class="engact"><button class="btn btn-gold" data-newdr>${I('file',17)} تقرير اليوم</button><button class="btn" data-newdr="visit" style="background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.25)">${I('briefcase',17)} زيارة ميدانية</button></div></div>
  <div class="grid g4 mt">${[['تقاريري هذا الشهر',mine.filter(x=>x.date.slice(0,7)===isoD(now()).slice(0,7)).length,'var(--info-soft)','file'],['الزيارات الميدانية',mine.filter(x=>x.kind==='visit').length,'var(--primary-soft)','briefcase'],['بانتظار الاعتماد',mine.filter(x=>x.status==='pending').length,'var(--warn-soft)','hourglass'],['رصيد الإجازة السنوية',ANNUAL-usedAnnual(ME.u),'var(--gold-soft)','leave']].map(([t,v,bg,ic],i)=>`<div class="card stat" style="animation-delay:${i*.05}s"><div class="ico" style="background:${bg}">${I(ic,18)}</div><div class="k">${t}</div><div class="v" data-count="${v}">0</div></div>`).join('')}</div>
  <div class="grid g2 mt">
    <div class="card"><h3>${I('alert',18)} تقارير مُعادة للاستيفاء<span class="r">${ret.length}</span></h3>${ret.length?ret.map(drRow).join(''):emptyB('check','لا توجد تقارير مُعادة')}</div>
    <div class="card"><h3>${I('briefcase',18)} المشروعات المحالة لإدارتكم<span class="r">${L.length}</span></h3>${L.length?L.slice(0,6).map((p,i)=>`<div class="list-item" style="animation-delay:${i*30}ms" data-p="${p.id}"><div class="li-main"><b>${esc(names(p).p)}</b><small>${stage(p)[0]} · ${esc(p.no)}</small></div><span class="chip ${RST[last(p).status][1]}">${RST[last(p).status][0]}</span></div>`).join(''):emptyB('inbox','لا توجد مشروعات')}</div>
  </div>`;bindRows();bindDr();};

/* ---------- الأعمال اليومية ---------- */
let DTAB='act';
function drRow(x,i=0){const u=userBy(x.by),s=DRS[x.status];
  return `<div class="req-row" style="animation-delay:${i*35}ms" data-dr="${x.id}">${av(u,44)}
    <div style="min-width:0"><b>${esc(DRK[x.kind])}</b>${x.pid?` — ${esc(pname(x.pid))}`:''}${x.kind==='visit'&&x.site?` <span class="chip ${SITE[x.site][1]}">${SITE[x.site][0]}</span>`:''}
      <div class="muted" style="font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${ME.role!=='mem'?esc(u.name)+' · ':''}${esc(x.text)}</div></div>
    <div style="text-align:left"><span class="chip ${s[1]}">${s[0]}</span><div class="muted" style="font-size:11px;margin-top:6px">${dmy(fromIso(x.date))}${x.docs.length?' · '+x.docs.length+' مرفق':''}</div></div></div>`;}
function bindDr(){$$('[data-dr]').forEach(el=>el.onclick=()=>openDr(el.dataset.dr));$$('[data-newdr]').forEach(b=>b.onclick=()=>newDr(b.dataset.newdr||''));}
document.addEventListener('click',e=>{const b=e.target.closest('#ptools [data-newdr]');if(b)newDr('');});
PAGES.daily=()=>{let L;
  if(ME.role==='mem')L=D.daily.filter(x=>x.by===ME.u);else if(ME.role==='fahs')L=D.daily.filter(x=>userBy(x.by).mgr===ME.u);else L=D.daily.slice();
  L.sort((a,b)=>b.at-a.at);
  const tabs=ME.role==='fahs'?[['act','بانتظار اعتمادي',L.filter(x=>x.status==='pending')],['visit','الزيارات الميدانية',L.filter(x=>x.kind==='visit')],['all','الكل',L]]
    :[['all','الكل',L],['visit','الزيارات الميدانية',L.filter(x=>x.kind==='visit')],['pending','بانتظار الاعتماد',L.filter(x=>x.status==='pending')]];
  if(!tabs.find(t=>t[0]===DTAB))DTAB=tabs[0][0];const cur=tabs.find(t=>t[0]===DTAB)[2];
  $('#page').innerHTML=`${ME.role==='mem'?`<div class="req-types">${['visit','study','meet','office'].map((k,i)=>`<button class="rtype" style="animation-delay:${i*60}ms" data-newdr="${k}"><div class="e">${I({visit:'briefcase',study:'file',meet:'users',office:'pen'}[k],30)}</div><b>${DRK[k]}</b><small>${{visit:'معاينة الموقع بالصور ونسبة الإنجاز',study:'دراسة ملف عطاء أو عقد',meet:'محضر أو ملخص اجتماع',office:'أعمال إدارية ومكتبية'}[k]}</small></button>`).join('')}</div>`:''}
    <div class="tabs ${ME.role==='mem'?'mt':''}">${tabs.map(t=>`<button class="${DTAB===t[0]?'on':''}" data-dt="${t[0]}">${t[1]}${t[2].length&&t[0]!=='all'?`<span class="bd">${t[2].length}</span>`:''}</button>`).join('')}</div>
    <div class="card" style="padding:6px">${cur.length?cur.map(drRow).join(''):emptyB('file','لا توجد تقارير')}</div>`;
  $$('[data-dt]').forEach(b=>b.onclick=()=>{DTAB=b.dataset.dt;go('daily',true);});bindDr();};
function newDr(kind){if(ME.role!=='mem')return;const v={kind:kind||'visit',date:isoD(now()),site:'ok',progress:'',docs:[]};
  const L=D.projects.filter(visible);
  const body=()=>`<div class="f2"><div class="field"><label>نوع العمل ${R}</label><select class="inp" id="dK">${Object.entries(DRK).map(([k,t])=>`<option value="${k}" ${v.kind===k?'selected':''}>${t}</option>`).join('')}</select></div>
      <div class="field"><label>التاريخ ${R}</label><input class="inp" type="date" id="dD" value="${v.date}"></div></div>
    <div class="field"><label>المشروع ${v.kind==='visit'?R:'(اختياري)'}</label><select class="inp" id="dP"><option value="">— دون ربط بمشروع —</option>${L.map(p=>`<option value="${p.id}" ${v.pid===p.id?'selected':''}>${esc(names(p).p)} · ${esc(p.no)}</option>`).join('')}</select></div>
    ${v.kind==='visit'?`<div class="f2"><div class="field"><label>حالة سير الأعمال ${R}</label><select class="inp" id="dS">${Object.entries(SITE).map(([k,s])=>`<option value="${k}" ${v.site===k?'selected':''}>${s[0]}</option>`).join('')}</select></div>
      <div class="field"><label>نسبة الإنجاز التقديرية (%)</label><input class="inp" id="dG" inputmode="numeric" value="${esc(v.progress)}" placeholder="مثال: 40"></div></div>`:''}
    <div class="field"><label>${v.kind==='visit'?'نتائج المعاينة والملاحظات':'وصف العمل المنجز'} ${R}</label><textarea class="inp" id="dT" rows="4">${esc(v.text||'')}</textarea></div>
    <div class="field" style="margin:0"><label>${v.kind==='visit'?'صور الموقع والمستندات':'المرفقات'}</label>${dropZone('dF',v.kind==='visit'?'إرفاق صور الموقع':'إرفاق ملفات')}<div class="mt" id="dDocs">${docsHtml(v.docs,1)}</div></div>`;
  const w=modal(`${I('file',18)} تقرير العمل اليومي`,body(),`<button class="btn btn-g" data-x>إلغاء</button><button class="btn btn-p" id="dOk">${I('send',16)} إرسال إلى المدير المباشر</button>`);
  const grab=()=>{v.kind=$('#dK',w).value;v.date=$('#dD',w).value;v.pid=$('#dP',w).value;v.text=$('#dT',w).value;if($('#dS',w)){v.site=$('#dS',w).value;v.progress=$('#dG',w).value;}};
  const bind=()=>{bindDocs('dF','dDocs',v.docs);$('#dK',w).onchange=()=>{grab();$('.mb2',w).innerHTML=body();bind();};};bind();
  $('#dOk',w).onclick=()=>{grab();if(!v.date||fromIso(v.date)>now())return toast('تاريخ التقرير غير صحيح',1);if(v.kind==='visit'&&!v.pid)return toast('يتعيّن تحديد المشروع محل الزيارة',1);
    if(!v.text.trim())return toast('يتعيّن تدوين '+(v.kind==='visit'?'نتائج المعاينة':'وصف العمل المنجز'),1);
    const g=v.progress===''?null:Math.max(0,Math.min(100,+v.progress||0));
    const x={id:uid(),by:ME.u,date:v.date,at:now(),kind:v.kind,pid:v.pid||null,site:v.kind==='visit'?v.site:null,progress:v.kind==='visit'?g:null,text:v.text.trim(),docs:v.docs,status:'pending',review:null};
    D.daily.push(x);if(x.pid){const p=D.projects.find(y=>y.id===x.pid);logp(p,'قُدِّم تقرير '+DRK[x.kind]+' من '+ME.name);}
    notifyX(ME.mgr,'تقرير يومي بانتظار الاعتماد',ME.name+' · '+DRK[x.kind]+(x.pid?' — '+pname(x.pid):''),'new',{dr:x.id});
    if(!save()){D.daily.pop();return;}closeModal(w);toast('أُرسل التقرير إلى المدير المباشر');go(PAGE==='dash'?'dash':'daily',true);};}
function openDr(id){const x=D.daily.find(y=>y.id===id);if(!x)return;const u=userBy(x.by),s=DRS[x.status];
  const canRev=ME.role==='fahs'&&x.status==='pending'&&u.mgr===ME.u;
  const w=modal(`${I('file',18)} ${esc(DRK[x.kind])}`,`
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px"><span class="chip ${s[1]}">${s[0]}</span><span class="chip ch-n">${dLong(fromIso(x.date))}</span></div>
    <div class="card"><div class="list-item" style="cursor:default;padding:0 0 12px">${av(u,40)}<div class="li-main"><b>${esc(u.name)}</b><small>${ROLE[u.role]}</small></div></div>
      ${x.pid?`<div class="kv" style="margin-bottom:12px"><div><div class="k">المشروع</div><div class="v"><a href="#" data-openp="${x.pid}">${esc(pname(x.pid))}</a></div></div>${x.kind==='visit'?`<div><div class="k">حالة سير الأعمال</div><div class="v"><span class="chip ${SITE[x.site][1]}">${SITE[x.site][0]}</span></div></div>`:''}</div>`:''}
      ${x.kind==='visit'&&x.progress!=null?`<div style="font-size:13px" class="muted">نسبة الإنجاز التقديرية: <b style="color:var(--text)">${x.progress}%</b></div><div style="height:8px;border-radius:9px;background:var(--surface2);margin:6px 0 12px;overflow:hidden"><div style="height:100%;width:${x.progress}%;background:var(--primary)"></div></div>`:''}
      <div style="font-size:14.5px;line-height:1.9;white-space:pre-wrap">${esc(x.text)}</div>${x.docs.length?`<div class="mt">${docsHtml(x.docs)}</div>`:''}</div>
    ${x.review?`<div class="annot mt"><b>${x.status==='returned'?'سبب الإعادة':'الاعتماد'}:</b> ${esc(userBy(x.review.by).name)} · ${dmy(x.review.at)}${x.review.note?' — '+esc(x.review.note):''}</div>`:''}
    ${canRev?`<div class="field mt" style="margin-bottom:0"><label>ملاحظة المدير المباشر (إلزامية عند الإعادة)</label><textarea class="inp" id="rvN" rows="2"></textarea></div>`:''}`,
    canRev?`<button class="btn btn-bad" id="rvR">${I('undo',16)} إعادة للاستيفاء</button><button class="btn btn-ok" id="rvA">${I('check',16)} اعتماد التقرير</button>`:'');
  const lk=$('[data-openp]',w);if(lk)lk.onclick=e=>{e.preventDefault();openProject(lk.dataset.openp);};
  if(canRev){const done=(st)=>{const n=$('#rvN',w).value.trim();if(st==='returned'&&!n)return toast('يتعيّن بيان سبب الإعادة',1);
      x.status=st;x.review={by:ME.u,at:now(),note:n};notifyX(x.by,st==='approved'?'اعتُمد تقريرك اليومي':'أُعيد تقريرك اليومي للاستيفاء',DRK[x.kind]+' · '+dmy(fromIso(x.date))+(n?' — '+n:''),st==='approved'?'decision':'remind',{dr:x.id});
      save();closeModal(w);toast(st==='approved'?'تم اعتماد التقرير':'أُعيد التقرير للاستيفاء');go(PAGE,true);};
    $('#rvA',w).onclick=()=>done('approved');$('#rvR',w).onclick=()=>done('returned');}}
function pmVisits(p){const L=D.daily.filter(x=>x.pid===p.id&&x.status!=='returned').sort((a,b)=>b.at-a.at);
  return `<div class="card" style="padding:6px">${L.length?L.map(drRow).join(''):emptyB('briefcase','لا توجد زيارات ميدانية أو تقارير مرتبطة بهذا المشروع')}</div>`;}
document.addEventListener('click',e=>{const el=e.target.closest('.modal [data-dr]');if(el){e.stopPropagation();openDr(el.dataset.dr);}},true);

/* ---------- الإجازات ---------- */
let LTAB='act';
function lvSteps(x){const idx={mgr:1,sec:2,gm:3},st=x.status,upto=st==='approved'?3:st==='rejected'?idx[x.rejStage]-1:idx[st]-1,no=st==='rejected'?idx[x.rejStage]:-1;
  return `<div class="steps">${['تقديم الطلب','المدير المباشر','الأمينة الإدارية','المدير العام'].map((t,k)=>`<div class="step ${k===no?'no':k<=upto?'done':''}"><div class="c">${k===no?'✕':k<=upto?'✓':k+1}</div>${t}</div>`).join('')}</div>`;}
function lvRow(x,i=0){const u=userBy(x.by),s=LVS[x.status];
  return `<div class="req-row" style="animation-delay:${i*35}ms" data-lv="${x.id}"><div class="req-ic">${I('leave')}</div>
    <div style="min-width:0"><b>${LVT[x.type]}</b>${ME.role!=='mem'?' — '+esc(u.name):''}<div class="muted" style="font-size:13px">من ${dmy(fromIso(x.from))} إلى ${dmy(fromIso(x.to))} · ${dysW(x.days)}</div>${lvSteps(x)}</div>
    <div style="text-align:left"><span class="chip ${s[1]}">${s[0]}</span><div class="muted" style="font-size:11px;margin-top:6px">طلب رقم ${x.no} · ${dmy(x.at)}</div></div></div>`;}
PAGES.leaves=()=>{let L=ME.role==='mem'?D.leaves.filter(x=>x.by===ME.u):ME.role==='fahs'?D.leaves.filter(x=>userBy(x.by).mgr===ME.u):D.leaves.slice();L.sort((a,b)=>b.at-a.at);
  const act=leaveAction(),tabs=ME.role==='mem'?[['all','طلباتي',L]]:[['act','بحاجة إلى إجرائي',act],['open','قيد الإجراء',L.filter(x=>['mgr','sec','gm'].includes(x.status))],['all','الكل',L]];
  if(!tabs.find(t=>t[0]===LTAB))LTAB=tabs[0][0];const cur=tabs.find(t=>t[0]===LTAB)[2];
  const bal=ME.role==='mem'?`<div class="grid kpi3 mb">${[['الرصيد السنوي',ANNUAL],['المستخدم والمحجوز',usedAnnual(ME.u)],['المتبقي',ANNUAL-usedAnnual(ME.u)]].map(([t,v],i)=>`<div class="card stat" style="animation-delay:${i*.05}s"><div class="k">${t}</div><div class="v"><span data-count="${v}">0</span> <small>أيام عمل</small></div></div>`).join('')}</div>
    <div class="req-types">${Object.entries(LVT).map(([k,t],i)=>`<button class="rtype" style="animation-delay:${i*60}ms" data-newlv="${k}"><div class="e">${I(k==='sick'?'alert':k==='emergency'?'clock':'leave',30)}</div><b>${t}</b></button>`).join('')}</div>`:'';
  $('#page').innerHTML=`${bal}<div class="tabs ${bal?'mt':''}">${tabs.map(t=>`<button class="${LTAB===t[0]?'on':''}" data-lt="${t[0]}">${t[1]}${t[2].length&&t[0]!=='all'?`<span class="bd">${t[2].length}</span>`:''}</button>`).join('')}</div>
    <div class="card" style="padding:6px">${cur.length?cur.map(lvRow).join(''):emptyB('leave','لا توجد طلبات')}</div>`;
  $$('[data-lt]').forEach(b=>b.onclick=()=>{LTAB=b.dataset.lt;go('leaves',true);});
  $$('[data-lv]').forEach(el=>el.onclick=()=>openLeave(el.dataset.lv));$$('[data-newlv]').forEach(b=>b.onclick=()=>newLeave(b.dataset.newlv));};
const nextWork=()=>{let t=dayStart(now())+DAY;while([5,6].includes(new Date(t).getDay()))t+=DAY;return isoD(t);};
function newLeave(type){const nw=nextWork();const w=modal(`${I('leave',18)} طلب ${LVT[type]}`,`
  <div class="f2"><div class="field"><label>من تاريخ ${R}</label><input class="inp" type="date" id="lF" value="${nw}"></div><div class="field"><label>إلى تاريخ ${R}</label><input class="inp" type="date" id="lT" value="${nw}"></div></div>
  <div class="annot" id="lC" style="margin-bottom:14px"></div>
  <div class="field"><label>سبب الإجازة ${type==='annual'?'':R}</label><textarea class="inp" id="lR" rows="2"></textarea></div>
  <div class="field"><label>القائم بالأعمال أثناء الإجازة</label><input class="inp" id="lS" placeholder="اسم الزميل البديل (اختياري)"></div>
  ${type==='sick'?`<div class="field" style="margin:0"><label>الشهادة الطبية</label>${dropZone('lD','إرفاق الشهادة الطبية')}<div class="mt" id="lDocs"></div></div>`:''}`,
  `<button class="btn btn-g" data-x>إلغاء</button><button class="btn btn-p" id="lOk">${I('send',16)} تقديم الطلب</button>`,'sm');
  const docs=[];if(type==='sick')bindDocs('lD','lDocs',docs);
  const calc=()=>{const a=$('#lF',w).value,b=$('#lT',w).value;if(!a||!b||fromIso(b)<fromIso(a)){$('#lC',w).textContent='تاريخ النهاية يسبق تاريخ البداية';return 0;}
    const n=workDays(a,b);if(!n){$('#lC',w).textContent='المدة المحددة لا تتضمن أيام عمل';return 0;}const rem=ANNUAL-usedAnnual(ME.u);$('#lC',w).innerHTML=`مدة الإجازة: <b>${dysW(n)}</b> (تُستثنى الجمعة والسبت)${type==='annual'?` · الرصيد المتبقي بعد الطلب: <b>${dysW(Math.max(0,rem-n))}</b>`:''}`;return n;};
  $('#lF',w).oninput=calc;$('#lT',w).oninput=calc;calc();
  $('#lOk',w).onclick=()=>{const n=calc();if(!n)return toast('يتعيّن تحديد مدة صحيحة',1);if(type==='annual'&&n>ANNUAL-usedAnnual(ME.u))return toast('مدة الإجازة تتجاوز الرصيد المتبقي',1);
    const r=$('#lR',w).value.trim();if(type!=='annual'&&!r)return toast('يتعيّن بيان سبب الإجازة',1);
    D.lvSeq=(D.lvSeq||0)+1;const x={id:uid(),no:D.lvSeq,by:ME.u,type,from:$('#lF',w).value,to:$('#lT',w).value,days:n,reason:r,sub:$('#lS',w).value.trim(),docs,at:now(),status:'mgr',trail:[{by:ME.u,at:now(),act:'تقديم الطلب'}]};
    D.leaves.push(x);notifyX(ME.mgr,'طلب '+LVT[type]+' بانتظار موافقتكم',ME.name+' · '+dysW(n),'new',{lv:x.id});if(!save()){D.leaves.pop();return;}
    closeModal(w);toast('قُدِّم الطلب إلى المدير المباشر');go('leaves',true);};}
function openLeave(id){const x=D.leaves.find(y=>y.id===id);if(!x)return;const u=userBy(x.by),s=LVS[x.status];
  const can=leaveAction().includes(x),step={mgr:['موافقة المدير المباشر','sec','الأمينة الإدارية'],sec:['إحالة إلى المدير العام','gm','المدير العام'],gm:['اعتماد الإجازة','approved','']}[x.status];
  const w=modal(`${I('leave',18)} ${LVT[x.type]} — طلب رقم ${x.no}`,`
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><span class="chip ${s[1]}">${s[0]}</span></div>
    <div class="card" style="padding:12px 14px">${lvSteps(x)}</div>
    <div class="card mt kv"><div><div class="k">مقدّم الطلب</div><div class="v">${esc(u.name)}</div></div><div><div class="k">الصفة</div><div class="v">${ROLE[u.role]}</div></div>
      <div><div class="k">من تاريخ</div><div class="v">${dLong(fromIso(x.from))}</div></div><div><div class="k">إلى تاريخ</div><div class="v">${dLong(fromIso(x.to))}</div></div>
      <div><div class="k">المدة</div><div class="v">${dysW(x.days)}</div></div><div><div class="k">القائم بالأعمال</div><div class="v">${esc(x.sub||'—')}</div></div>
      ${x.reason?`<div style="grid-column:1/-1"><div class="k">السبب</div><div>${esc(x.reason)}</div></div>`:''}</div>
    ${x.docs&&x.docs.length?`<div class="card mt">${docsHtml(x.docs)}</div>`:''}
    <div class="card mt"><h3>${I('clock',18)} مسار الطلب</h3>${x.trail.map(t=>`<div class="list-item" style="cursor:default">${av(userBy(t.by),32)}<div class="li-main"><b>${esc(t.act)}</b><small>${esc(userBy(t.by).name)} · ${dmy(t.at)}${t.note?' — '+esc(t.note):''}</small></div></div>`).join('')}</div>
    ${can?`<div class="field mt" style="margin-bottom:0"><label>ملاحظة (إلزامية عند الرفض)</label><textarea class="inp" id="lvN" rows="2"></textarea></div>`:''}`,
    can?`<button class="btn btn-bad" id="lvX">${I('x',16)} رفض الطلب</button><button class="btn btn-ok" id="lvO">${I('check',16)} ${step[0]}</button>`:'');
  if(!can)return;
  $('#lvO',w).onclick=()=>{const n=$('#lvN',w).value.trim();x.trail.push({by:ME.u,at:now(),act:step[0],note:n});const prev=x.status;x.status=step[1];
    if(x.status==='approved')notifyX([x.by,'amina',userBy(x.by).mgr],'اعتُمدت '+LVT[x.type],userBy(x.by).name+' · من '+dmy(fromIso(x.from))+' إلى '+dmy(fromIso(x.to)),'decision',{lv:x.id});
    else{notifyX(step[1]==='sec'?'amina':'gm','طلب '+LVT[x.type]+' بحاجة إلى إجرائكم',userBy(x.by).name+' · '+step[0],'new',{lv:x.id});notifyX(x.by,'تقدّم طلب إجازتك',step[0],'refer',{lv:x.id});}
    save();closeModal(w);toast('تم: '+step[0]);go(PAGE,true);};
  $('#lvX',w).onclick=()=>{const n=$('#lvN',w).value.trim();if(!n)return toast('يتعيّن بيان سبب الرفض',1);x.rejStage=x.status;
    x.trail.push({by:ME.u,at:now(),act:'رفض الطلب',note:n});x.status='rejected';notifyX(x.by,'رُفض طلب '+LVT[x.type],n,'decision',{lv:x.id});save();closeModal(w);toast('تم رفض الطلب');go(PAGE,true);};}

/* =========================================================
   محاضر الاجتماعات والمذكرات (A4) والمحادثة مع المدير العام
   ========================================================= */
/* المذكرة تُعرض بخط اليد وبالحبر الأزرق؛ ويُعاد ترقيم الصفحات بعد تحميل الخط */
let _handOk=false;function ensureHand(cb){if(_handOk||!document.fonts)return;if(document.fonts.check('22px "Aref Ruqaa"')){_handOk=true;return;}document.fonts.load('22px "Aref Ruqaa"').then(()=>{_handOk=true;cb();}).catch(()=>{});}
const ORD=['أولاً','ثانياً','ثالثاً','رابعاً','خامساً','سادساً','سابعاً','ثامناً','تاسعاً','عاشراً','حادي عشر','ثاني عشر','ثالث عشر','رابع عشر','خامس عشر','سادس عشر','سابع عشر','ثامن عشر','تاسع عشر','عشرون'];
/* صلاحية فتح العطاء: يمنحها مدير الإدارة لكل عضو، لجميع الجهات أو لجهات محددة (الوزارة كاملة أو جهات بعينها) */
const permOf=u=>(D.perms&&D.perms[u])||{open:false,scope:'some',mins:[],ents:[]};
function entAllowed(u,mid,eid){if(USERS[u]&&USERS[u].role==='sec')return true;const p=permOf(u);if(!p.open)return false;if(p.scope==='all')return true;return (p.mins||[]).includes(mid)||(p.ents||[]).includes(eid);}
const allowedMins=u=>D.ministries.filter(m=>m.entities.some(e=>entAllowed(u,m.id,e.id))||(permOf(u).mins||[]).includes(m.id));
const canOpen=()=>ME.role==='sec'||(ME.role==='mem'&&permOf(ME.u).open&&(permOf(ME.u).scope==='all'||(permOf(ME.u).mins||[]).length+(permOf(ME.u).ents||[]).length>0));
function scopeText(u){const p=permOf(u);if(!p.open)return 'لا يملك صلاحية فتح العطاء';if(p.scope==='all')return 'جميع الوزارات والجهات';
  const L=[];D.ministries.forEach(m=>{if((p.mins||[]).includes(m.id))L.push(m.name+' (جميع جهاتها)');else m.entities.forEach(e=>{if((p.ents||[]).includes(e.id))L.push(e.name);});});return L.length?L.join('، '):'لم تُحدَّد جهات بعد';}
const memoUnread=()=>ME.role==='gm'?D.memos.filter(m=>m.status==='sent'&&!m.seenGm).length:ME.role==='mem'?D.memos.filter(m=>m.by===ME.u&&m.chat.some(c=>c.by!==ME.u&&c.at>(m.seenBy||0))).length:0;
function seedMemos(t){const h=D.ministries[0];D.perms={khaled:{open:true,scope:'some',mins:[h.id],ents:[]}};
  D.memos=[{id:uid(),no:1,by:'khaled',subject:'عطاء توريد وتركيب منظومة الطاقة الشمسية — مستشفى الخضراء',date:isoD(t-1*DAY),place:'مقر جهاز تنفيذ مشروعات الصحة',attendees:'مندوب الجهة المالكة، ولجنة فتح المظاريف، وممثلو الشركات المتقدمة',
    body:'انعقد الاجتماع بحضور ثلاث شركات متقدمة، وتبيّن أن إحداها لم تُرفق شهادة السداد الضريبي.\nلوحظ أن كراسة الشروط لم تحدد مدة الضمان للألواح الشمسية، ويُقترح ألا تقل عن عشر سنوات.\nقيمة العرض الأدنى تقل عن التقدير المبدئي بنسبة 18%، مما يستوجب التحقق من جدية العرض.\nيُوصى بفتح ملف العطاء في المنظومة وإحالته لإدارة فحص العقود للدراسة.',
    status:'sent',at:t-1*DAY,sentAt:t-1*DAY+3600e3,seenGm:true,seenBy:0,pid:null,
    chat:[{by:'gm',text:'اطلعت على المذكرة. يُفتح ملف العطاء ويُرفق محضر لجنة فتح المظاريف، مع إبراز ملاحظة الضمان.',at:t-20*3600e3}]}];
  D.memoSeq=1;}

/* ---------- عرض المذكرة على صفحات A4 ---------- */
function memoBlocks(m){const u=userBy(m.by),lines=String(m.body||'').split('\n').map(s=>s.trim()).filter(Boolean);
  const head=[`<div class="a4-date">التاريخ: ${dLong(fromIso(m.date||isoD(now())))}م${m.no?`<br>الرقم: م/${new Date(fromIso(m.date||isoD(now()))).getFullYear()}/${p2(m.no)}`:''}</div>`,
    `<div class="a4-to"><span>السيد/ المدير العام</span><span>المحترم</span></div>`,`<div class="a4-p">تحية طيبة، وبعد،</div>`,
    `<div class="a4-subj"><b>الموضوع:</b> محضر اجتماع بشأن ${esc(m.subject||'…')}</div>`,
    `<div class="a4-p">بالإشارة إلى الموضوع أعلاه، أُحيطكم علماً بأنه قد انعقد اجتماع بتاريخ ${dLong(fromIso(m.date||isoD(now())))}م${m.place?`، بمقر ${esc(m.place)}`:''}${m.attendees?`، بحضور ${esc(m.attendees)}`:''}، وقد أسفر عن الملاحظات الآتية:</div>`];
  const items=lines.map((l,i)=>`<div class="a4-item"><b>${ORD[i]||(i+1)+'.'}:</b> ${esc(l)}</div>`);
  const tail=[`<div class="a4-p a4-close">وتفضلوا بقبول فائق الاحترام والتقدير،</div>`,
    `<div class="a4-sign"><div>${esc(ROLE[u.role]||'')}</div><b>${esc(u.name)}</b><div class="a4-sigl">التوقيع: ............................</div></div>`];
  return [...head,...(items.length?items:['<div class="a4-p" style="color:#999">— لم تُدوَّن ملاحظات بعد —</div>']),...tail];}
function paginate(blocks){const host=document.createElement('div');host.style.cssText='position:fixed;left:-99999px;top:0;visibility:hidden';document.body.appendChild(host);
  const pages=[];let body;const np=()=>{const pg=document.createElement('div');pg.className='a4 hand';pg.innerHTML='<div class="a4-body"></div><div class="a4-foot"></div>';host.appendChild(pg);body=pg.firstChild;pages.push(pg);};np();
  const fits=()=>body.scrollHeight<=body.clientHeight+1;
  for(const html of blocks){const t=document.createElement('div');t.innerHTML=html;const el=t.firstChild;body.appendChild(el);if(fits())continue;
    if(el.classList.contains('a4-item')||el.classList.contains('a4-p')){/* تقسيم الفقرة الطويلة بين صفحتين */
      const full=el.innerHTML,words=full.split(' ');el.innerHTML='';let lo=0,hi=words.length;
      while(lo<hi){const mid=Math.ceil((lo+hi)/2);el.innerHTML=words.slice(0,mid).join(' ');if(fits())lo=mid;else hi=mid-1;}
      if(lo<3){el.remove();np();body.appendChild(el);el.innerHTML=full;if(!fits()){/* فقرة أطول من صفحة */el.innerHTML=full;}continue;}
      el.innerHTML=words.slice(0,lo).join(' ');np();const rest=el.cloneNode(false);rest.classList.add('a4-cont');rest.innerHTML=words.slice(lo).join(' ');body.appendChild(rest);}
    else{el.remove();np();body.appendChild(el);}}
  pages.forEach((p,i)=>p.lastChild.textContent=pages.length>1?`صفحة ${i+1} من ${pages.length}`:'');
  const out=pages.map(p=>p.outerHTML);host.remove();return out;}
function memoPagesHtml(m){const pg=paginate(memoBlocks(m));return {n:pg.length,html:`<div class="a4wrap">${pg.join('')}</div>`};}
function fitA4(root){$$('.a4wrap',root).forEach(w=>{const z=Math.min(1,(w.clientWidth-4)/794);w.style.setProperty('--z',z);});}
function printMemo(m){if(!_handOk&&document.fonts){document.fonts.load('22px "Aref Ruqaa"').then(()=>{_handOk=true;printMemo(m);});return;}const {html}=memoPagesHtml(m);let f=$('#printArea');if(!f){f=document.createElement('div');f.id='printArea';document.body.appendChild(f);}
  f.innerHTML=html;document.body.classList.add('printing');setTimeout(()=>{window.print();setTimeout(()=>{document.body.classList.remove('printing');f.innerHTML='';},500);},300);}

/* ---------- قائمة المحاضر ---------- */
let MEMO_ID=null;
const MST={draft:['مسودة','ch-n'],sent:['أُرسلت إلى المدير العام','ch-info']};
function memoRow(m,i=0){const u=userBy(m.by),st=m.pid?['فُتح ملف العطاء','ch-ok']:MST[m.status],unr=(ME.role==='gm'&&m.status==='sent'&&!m.seenGm)||(ME.role==='mem'&&m.chat.some(c=>c.by!==ME.u&&c.at>(m.seenBy||0)));
  return `<div class="req-row" style="animation-delay:${i*35}ms" data-memo="${m.id}"><div class="req-ic">${I('pen')}</div>
    <div style="min-width:0"><b>${esc(m.subject||'محضر بلا عنوان')}</b>${unr?' <span class="chip ch-gold">جديد</span>':''}<div class="muted" style="font-size:13px">${ME.role!=='mem'?esc(u.name)+' · ':''}اجتماع ${dmy(fromIso(m.date))}${m.place?' · '+esc(m.place):''} · ${m.chat.length} رسالة</div></div>
    <div style="text-align:left"><span class="chip ${st[1]}">${st[0]}</span><div class="muted" style="font-size:11px;margin-top:6px">${m.no?'م/'+p2(m.no):'—'} · ${dmy(m.at)}</div></div></div>`;}
PAGES.memos=()=>{let L=ME.role==='mem'?D.memos.filter(m=>m.by===ME.u):ME.role==='fahs'?D.memos.filter(m=>m.status==='sent'&&userBy(m.by).mgr===ME.u):D.memos.filter(m=>m.status==='sent');L=L.slice().sort((a,b)=>(b.sentAt||b.at)-(a.sentAt||a.at));
  $('#page').innerHTML=`${ME.role==='mem'?`<div class="card" style="background:var(--navy);color:#fff;border:none;display:flex;align-items:center;gap:16px;flex-wrap:wrap">
      <div style="flex:1;min-width:200px"><div style="font-size:18px;font-weight:800">محضر اجتماع جديد</div><div style="opacity:.75;font-size:13px;margin-top:4px;line-height:1.7">دوّن ملاحظاتك أثناء الاجتماع، وتُحفظ تلقائياً، ثم تُصاغ في مذكرة رسمية على ورق A4 تُرسل إلى المدير العام قبل فتح العطاء.</div></div>
      <button class="btn btn-gold" id="mNew">${I('pen',17)} بدء محضر</button></div>`:''}
    <div class="card ${ME.role==='mem'?'mt':''}" style="padding:6px">${L.length?L.map(memoRow).join(''):emptyB('pen',ME.role==='mem'?'لم تُدوَّن محاضر بعد':'لا توجد مذكرات واردة')}</div>`;
  const nb=$('#mNew');if(nb)nb.onclick=()=>{D.memoSeq=(D.memoSeq||0);const m={id:uid(),no:0,by:ME.u,subject:'',date:isoD(now()),place:'',attendees:'',body:'',status:'draft',at:now(),chat:[],pid:null};D.memos.push(m);save();MEMO_ID=m.id;go('memo');};
  $$('[data-memo]').forEach(el=>el.onclick=()=>{const m=D.memos.find(x=>x.id===el.dataset.memo);if(m.status==='draft'&&m.by===ME.u){MEMO_ID=m.id;go('memo');}else openMemo(m.id);});};

/* ---------- محرر المحضر (أثناء الاجتماع) ---------- */
let _ast=null;
PAGES.memo=()=>{const m=D.memos.find(x=>x.id===MEMO_ID);if(!m||m.by!==ME.u||m.status!=='draft'){go('memos');return;}
  $('#page').innerHTML=`<div class="grid memo-grid">
    <div class="card"><h3>${I('pen',18)} محضر الاجتماع<span class="r" id="asv">${I('check',14)} محفوظ</span></h3>
      <div class="field"><label>موضوع العطاء محل الاجتماع ${R}</label><input class="inp" data-m="subject" value="${esc(m.subject)}" placeholder="مثال: عطاء صيانة مستشفى الجلاء"></div>
      <div class="f2"><div class="field"><label>تاريخ الاجتماع ${R}</label><input class="inp" type="date" data-m="date" value="${esc(m.date)}"></div>
        <div class="field"><label>مكان الاجتماع</label><input class="inp" data-m="place" value="${esc(m.place)}"></div></div>
      <div class="field"><label>الحاضرون</label><input class="inp" data-m="attendees" value="${esc(m.attendees)}" placeholder="مثال: مندوب الجهة، ولجنة فتح المظاريف"></div>
      <div class="field" style="margin:0"><label>الملاحظات — كل ملاحظة في سطر مستقل ${R}</label>
        <textarea class="inp memo-box" data-m="body" rows="12" placeholder="اكتب ملاحظاتك هنا أثناء الاجتماع…&#10;كل سطر يُصاغ بنداً مستقلاً في المذكرة (أولاً، ثانياً، …)">${esc(m.body)}</textarea>
        <div class="muted" style="font-size:12px;margin-top:6px" id="mCount"></div></div></div>
    <div class="memo-side">
      <div class="card"><h3>${I('file',18)} معاينة المذكرة<span class="r" id="mPg"></span></h3><div id="mPrev"></div></div>
      <div class="memo-acts"><button class="btn btn-g" id="mDel">${I('trash',16)} حذف المسودة</button><button class="btn btn-g" id="mPrint">${I('print',16)} طباعة / PDF</button><button class="btn btn-p" id="mSend">${I('send',16)} إرسال إلى المدير العام</button></div>
    </div></div>`;
  const prev=()=>{if(!$('#mPrev'))return;ensureHand(prev);const {n,html}=memoPagesHtml(m);$('#mPrev').innerHTML=html;$('#mPg').textContent=n===1?'صفحة واحدة':n===2?'صفحتان':n+' صفحات';fitA4($('#mPrev'));
    const k=String(m.body).split('\n').filter(s=>s.trim()).length;$('#mCount').textContent=k?('عدد البنود: '+k):'';};
  prev();
  $('#page').oninput=e=>{const k=e.target.dataset.m;if(!k)return;m[k]=e.target.value;$('#asv').innerHTML='جارٍ الحفظ…';clearTimeout(_ast);
    _ast=setTimeout(()=>{m.at=now();save();const d=new Date();$('#asv')&&($('#asv').innerHTML=`${I('check',14)} حُفظ تلقائياً ${p2(d.getHours())}:${p2(d.getMinutes())}`);prev();},600);};
  $('#mPrint').onclick=()=>printMemo(m);
  $('#mDel').onclick=()=>{const w=modal('حذف المسودة','<div>سيُحذف المحضر نهائياً. هل تودّ المتابعة؟</div>',`<button class="btn btn-g" data-x>إلغاء</button><button class="btn btn-bad" id="dz">حذف</button>`,'sm');
    $('#dz',w).onclick=()=>{D.memos=D.memos.filter(x=>x.id!==m.id);save();closeModal(w);toast('حُذفت المسودة');go('memos');};};
  $('#mSend').onclick=()=>{if(!m.subject.trim())return toast('يتعيّن إدخال موضوع العطاء',1);if(!String(m.body).trim())return toast('يتعيّن تدوين ملاحظة واحدة على الأقل',1);
    const {n}=memoPagesHtml(m);const w=modal('إرسال المذكرة',`<div style="line-height:1.9">ستُرسل المذكرة (${n===1?'صفحة واحدة':n===2?'صفحتان':n+' صفحات'}) إلى <b>المدير العام</b>، وتُفتح محادثة بشأنها.<br><span class="muted" style="font-size:13px">لا يجوز تعديل المذكرة بعد إرسالها.</span></div>`,`<button class="btn btn-g" data-x>إلغاء</button><button class="btn btn-p" id="sk">${I('send',16)} إرسال</button>`,'sm');
    $('#sk',w).onclick=()=>{D.memoSeq=(D.memoSeq||0)+1;m.no=D.memoSeq;m.status='sent';m.sentAt=now();m.seenGm=false;m.seenBy=now();
      notifyX('gm','مذكرة محضر اجتماع من '+ME.name,m.subject,'new',{memo:m.id});if(ME.mgr)notifyX(ME.mgr,'مذكرة محضر اجتماع من '+ME.name,m.subject,'new',{memo:m.id});
      save();closeModal(w);toast('أُرسلت المذكرة إلى المدير العام');go('memos');openMemo(m.id);};};};

/* ---------- عرض المذكرة والمحادثة ---------- */
function openMemo(id){const m=D.memos.find(x=>x.id===id);if(!m)return;
  if(ME.role==='gm'&&!m.seenGm){m.seenGm=true;save();renderNav();}if(ME.u===m.by){m.seenBy=now();save();renderNav();}
  const w=modal(`${I('pen',18)} ${esc(m.subject)}`,'','','cmodal');w.dataset.mid=id;renderMemoM(w);}
function renderMemoM(w){ensureHand(()=>{if(document.body.contains(w))renderMemoM(w);});const m=D.memos.find(x=>x.id===w.dataset.mid),u=userBy(m.by),{n,html}=memoPagesHtml(m),st=m.pid?['فُتح ملف العطاء','ch-ok']:MST[m.status];
  const canChat=ME.role==='gm'||ME.u===m.by;
  $('.mb2',w).innerHTML=`<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px"><span class="chip ${st[1]}">${st[0]}</span><span class="chip ch-n">م/${p2(m.no)}</span><span class="muted" style="font-size:13px">${esc(u.name)} · أُرسلت ${dmy(m.sentAt)} · ${n===1?'صفحة واحدة':n===2?'صفحتان':n+' صفحات'}</span>${m.pid?` <a href="#" data-openp2="${m.pid}" style="font-size:13px">عرض ملف العطاء</a>`:''}</div>
    ${html}
    <div class="card mt"><h3>${I('msg',18)} المحادثة مع ${ME.role==='gm'?esc(u.name):'المدير العام'}<span class="r">${m.chat.length}</span></h3>
      <div class="msgs">${m.chat.map(c=>`<div class="bub ${c.by===ME.u?'me':''}"><b>${esc(userBy(c.by).name)}:</b> ${esc(c.text)}<em>${timeAgo(c.at)}</em></div>`).join('')||'<div class="muted">لم تُتبادل رسائل بعد</div>'}</div>
      ${canChat?`<div style="display:flex;gap:8px;margin-top:12px"><input class="inp" id="mcT" placeholder="${ME.role==='gm'?'التوجيه أو الرد…':'اكتب رسالة…'}"><button class="btn btn-p" id="mcS" aria-label="إرسال">${I('send',16)}</button></div>`:''}</div>`;
  fitA4(w);
  const foot=[`<button class="btn btn-g" id="mpP">${I('print',16)} طباعة / PDF</button>`];
  if(ME.u===m.by&&!m.pid&&canOpen())foot.push(`<button class="btn btn-p" id="mpO">${I('plus',16)} فتح ملف العطاء من هذا المحضر</button>`);
  let mf=$('.mf',w);if(!mf){mf=document.createElement('div');mf.className='mf';$('.modal',w).appendChild(mf);}mf.innerHTML=foot.join('');
  $('#mpP',w).onclick=()=>printMemo(m);
  const o=$('#mpO',w);if(o)o.onclick=()=>{closeModal(w);F=null;go('new');F.memoId=m.id;F.t.subject=m.subject;F.p='__new';F.pname=m.subject.replace(/^عطاء\s+/,'');go('new',true);toast('يُستكمل ملف العطاء، وسيُربط به المحضر والمحادثة');};
  const lk=$('[data-openp2]',w);if(lk)lk.onclick=e=>{e.preventDefault();openProject(lk.dataset.openp2);};
  const s=$('#mcS',w);if(s){const send=()=>{const t=$('#mcT',w).value.trim();if(!t)return;m.chat.push({by:ME.u,text:t,at:now()});if(ME.u===m.by)m.seenBy=now();
    notifyX(ME.role==='gm'?m.by:'gm',(ME.role==='gm'?'رد المدير العام على مذكرتك':'رسالة جديدة بشأن مذكرة')+' — '+m.subject,t.slice(0,70),'msg',{memo:m.id});save();renderMemoM(w);renderNav();};
    s.onclick=send;$('#mcT',w).onkeydown=e=>{if(e.key==='Enter')send();};}}
window.addEventListener('resize',()=>fitA4(document));

/* ---------- صلاحيات أعضاء الإدارة (لمدير الإدارة) ---------- */
PAGES.members=()=>{const L=Object.values(USERS).filter(u=>u.mgr===ME.u);D.perms=D.perms||{};
  $('#page').innerHTML=`<div class="annot mb">يحدّد مدير الإدارة لكل عضو أو مهندس صلاحية فتح العطاء، ونطاقها: <b>جميع الجهات</b>، أو <b>جهات محددة</b> (وزارة كاملة بجميع جهاتها الحالية واللاحقة، أو جهات بعينها). ولا يظهر للعضو عند فتح العطاء إلا ما أُذن له به.</div>
  ${L.map((u,i)=>{const p=permOf(u.u);return `<div class="card mt" style="animation-delay:${i*.05}s" data-pu="${u.u}">
    <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">${av(u,44)}<div style="flex:1;min-width:180px"><b style="font-size:16px">${esc(u.name)}</b><div class="muted" style="font-size:13px">${ROLE[u.role]} · المحاضر المرسلة: ${D.memos.filter(m=>m.by===u.u&&m.status==='sent').length} · العطاءات المفتوحة: ${D.projects.filter(x=>x.createdBy===u.u).length}</div></div>
      <label class="sw"><input type="checkbox" data-po ${p.open?'checked':''}><span></span><b>صلاحية فتح العطاء</b></label></div>
    ${p.open?`<div class="mt"><div class="seg2" role="radiogroup" aria-label="نطاق الصلاحية">
        <button type="button" role="radio" aria-checked="${p.scope!=='all'}" class="${p.scope!=='all'?'on':''}" data-ps="some">${I('key',20)}<b>جهات محددة</b><small>يفتح العطاء للجهات المختارة أدناه فقط</small></button>
        <button type="button" role="radio" aria-checked="${p.scope==='all'}" class="${p.scope==='all'?'on':''}" data-ps="all">${I('users2',20)}<b>جميع الوزارات والجهات</b><small>دون قيد على الجهة</small></button></div>
      ${p.scope!=='all'?`<div class="ptree mt">${D.ministries.map(m=>{const mon=(p.mins||[]).includes(m.id);return `<div class="ptm"><label class="chk" style="margin:0"><input type="checkbox" data-pm="${m.id}" ${mon?'checked':''}><span><b>${esc(m.name)}</b> <span class="muted" style="font-size:12px">— الوزارة كاملة</span></span></label>
        <div class="pte">${m.entities.map(e=>`<label class="chk ${mon?'dis':''}"><input type="checkbox" data-pe="${e.id}" ${mon||(p.ents||[]).includes(e.id)?'checked':''} ${mon?'disabled':''}><span>${esc(e.name)}</span></label>`).join('')||'<div class="muted" style="font-size:13px">لا توجد جهات</div>'}</div></div>`;}).join('')}</div>`:''}
      <div class="muted" style="font-size:13px;margin-top:10px"><b>النطاق الحالي:</b> ${esc(scopeText(u.u))}</div></div>`:''}</div>`;}).join('')||emptyB('users','لا يوجد أعضاء تابعون لإدارتكم')}`;
  $$('[data-pu]').forEach(card=>{const u=card.dataset.pu,p=D.perms[u]=Object.assign({open:false,scope:'some',mins:[],ents:[]},D.perms[u]);
    const done=(msg)=>{save();go('members',true);if(msg){toast(msg);notifyX(u,'تعديل صلاحية فتح العطاء',scopeText(u)+' — بقرار من '+ME.name,'refer',{});}};
    $('[data-po]',card).onchange=e=>{p.open=e.target.checked;done(p.open?'مُنحت صلاحية فتح العطاء':'سُحبت صلاحية فتح العطاء');};
    $$('[data-ps]',card).forEach(b=>b.onclick=()=>{p.scope=b.dataset.ps;done('عُدِّل نطاق الصلاحية');});
    $$('[data-pm]',card).forEach(c=>c.onchange=()=>{const id=c.dataset.pm;p.mins=(p.mins||[]).filter(x=>x!==id);if(c.checked){p.mins.push(id);const m=D.ministries.find(x=>x.id===id);p.ents=(p.ents||[]).filter(x=>!m.entities.some(e=>e.id===x));}done('عُدِّل نطاق الصلاحية');});
    $$('[data-pe]',card).forEach(c=>c.onchange=()=>{const id=c.dataset.pe;p.ents=(p.ents||[]).filter(x=>x!==id);if(c.checked)p.ents.push(id);done('عُدِّل نطاق الصلاحية');});});};

/* =========================================================
   العملات: تُقيَّد قيمة كل عقد بعملته كما وردت (دون تحويل)
   ========================================================= */
const CURS={LYD:{s:'د.ل',n:'الدينار الليبي'},USD:{s:'$',n:'الدولار الأمريكي'},EUR:{s:'€',n:'اليورو'}};
function money(v,cur){const c=CURS[cur]?cur:'LYD',n=Number(v||0).toLocaleString('en-US',{maximumFractionDigits:2});return c==='LYD'?n+' د.ل':CURS[c].s+' '+n;}
const shortN=n=>n>=1e9?(n/1e9).toFixed(1).replace(/\.0$/,'')+' مليار':n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,'')+' مليون':n>=1e3?Math.round(n/1e3)+' ألف':String(Math.round(n));
function moneyShort(v,cur){const c=CURS[cur]?cur:'LYD';return c==='LYD'?shortN(v)+' د.ل':CURS[c].s+' '+shortN(v);}
/* مجاميع منفصلة لكل عملة — لا تُجمع عملتان في رقم واحد */
function sums(list,f){const m={};list.forEach(x=>{const r=f(x);if(!r)return;m[r[1]]=(m[r[1]]||0)+r[0];});return m;}
function sumsHtml(m,short,sep){const k=['LYD','USD','EUR'].filter(c=>m[c]);return k.length?k.map(c=>short?moneyShort(m[c],c):money(m[c],c)).join(sep||' + '):'—';}

/* =========================================================
   بيانات تجريبية موسّعة للاستعلام
   ========================================================= */
function rng(seed){return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
function seedBulk(t){const R=rng(2026),pick=a=>a[Math.floor(R()*a.length)];
  const mk=(name,ents)=>{const m={id:uid(),name,entities:ents.map(([en,ps])=>({id:uid(),name:en,projects:ps.map(p=>({id:uid(),name:p}))}))};D.ministries.push(m);return m;};
  const addE=(mname,en,ps)=>{const m=D.ministries.find(x=>x.name===mname);m.entities.push({id:uid(),name:en,projects:ps.map(p=>({id:uid(),name:p}))});};
  addE('وزارة الصحة','الشركة العامة للخدمات الصحية',['تجهيز غرف العمليات — مستشفى الخضراء','توريد أجهزة غسيل الكلى','صيانة مستشفى الجلاء']);
  addE('وزارة المواصلات','مصلحة الموانئ والنقل البحري',['تعميق ميناء طرابلس البحري','رصيف الحاويات — الخمس']);
  addE('وزارة الإسكان والتعمير','جهاز تنفيذ مشروعات الإسكان',['إنشاء 500 وحدة سكنية — سبها','البنية التحتية لمخطط عين زارة']);
  mk('وزارة التربية والتعليم',[['جهاز المباني التعليمية',['إنشاء مدرسة ثانوية — عين زارة','صيانة 12 مدرسة — سوق الجمعة','تجهيز معامل الحاسوب — جنزور']],['مركز المناهج التعليمية',['طباعة الكتاب المدرسي 2027','منصة التعليم الإلكتروني']]]);
  mk('وزارة الكهرباء والطاقات المتجددة',[['الشركة العامة للكهرباء',['محطة تحويل 220 ك.ف — الكريمية','صيانة خطوط النقل — الزاوية','محطة طاقة شمسية — غدامس']]]);
  mk('وزارة الموارد المائية',[['الشركة العامة للمياه والصرف الصحي',['شبكة صرف صحي — تاجوراء','خزان مياه — ترهونة','تأهيل محطة التحلية — زوارة']]]);
  mk('وزارة الداخلية',[['إدارة المرافق والمباني',['تأهيل مقر مديرية الأمن — طرابلس','منظومة المراقبة المرئية','صيانة مراكز الشرطة']]]);
  mk('وزارة الشباب والرياضة',[['جهاز تنفيذ المنشآت الرياضية',['تأهيل الملعب البلدي — مصراتة','صالة رياضية مغطاة — الخمس']]]);
  const CO=['شركة البناء الحديث','الشركة الوطنية للإنشاءات','شركة الطرق الحديثة','شركة المدار للمقاولات','شركة الأفق الهندسية','شركة النهر للتوريدات','شركة الواحة للطاقة','مجموعة الساحل للمقاولات','شركة الجبل الأخضر للإنشاءات','شركة الرواد للتقنية'];
  const ann='يُحال إلى الإدارات المختصة للدراسة وإبداء الرأي، على أن تتولى إدارة فحص العقود رئاسة الدراسة وإصدار القرار.';
  const used=new Set(D.projects.map(p=>p.projectId));const slots=[];D.ministries.forEach(m=>m.entities.forEach(e=>e.projects.forEach(q=>{if(!used.has(q.id))slots.push([m,e,q]);})));
  const kinds=['A','A','A','A','A','A','B','B','B','C','C','C','D','D','D','E','E','F','F'];
  slots.forEach(([m,e,q],i)=>{const k=kinds[Math.floor(R()*kinds.length)];
    const age=k==='D'?2+Math.floor(R()*40):k==='C'?6+Math.floor(R()*25):20+Math.floor(R()*260),delay=R()<.25?1+Math.floor(R()*4):0;
    const ref=t-age*DAY,created=ref+delay*DAY,refDays=k==='D'?null:1+Math.floor(R()*(R()<.12?40:22));
    const value=Math.round(Math.exp(13+R()*4.2)/1000)*1000,co=pick(CO),src=R()<.2?'member':null;
    D.seq++;const p={id:uid(),no:'رصد-'+new Date(created).getFullYear()+'-'+String(D.seq).padStart(4,'0'),ministryId:m.id,entityId:e.id,projectId:q.id,createdAt:created,createdBy:src?'khaled':'amina',source:src,
      owner:e.name,location:q.name.split('—')[1]?.trim()||'',notes:'',tender:{ref:e.name.split(' ').slice(-1)[0].slice(0,2)+'/'+(1000+Math.floor(R()*8999)),refDate:isoD(ref),subject:'عطاء '+q.name.split('—')[0].trim(),notes:'',docs:[fdoc('كراسة الشروط.pdf','pdf')]},
      contract:null,reviews:[],payments:[],messages:[],log:[{at:created,by:src?'khaled':'amina',text:'فُتح ملف المشروع وقُيِّد العطاء'}],a25:true,aExp:true,al:{20:1,25:1,28:1,29:1,30:1,x:1}};
    const rv=(kind,at,o)=>Object.assign({id:uid(),kind,submittedAt:at,status:'study',annotation:ann,referred:['fahs','pay','exec'],depNotes:{},decision:null,addressed:false},o);
    const refAt=refDays?ref+(refDays-1)*DAY+3600e3*10:null;
    if(k==='D')p.reviews.push(rv('tender',created,{status:'gm',annotation:'',referred:[]}));
    else if(k==='C')p.reviews.push(rv('tender',created,{referredAt:Math.min(refAt,t-DAY)}));
    else if(k==='E')p.reviews.push(rv('tender',created,{status:'rejected',referredAt:refAt,decision:{type:'reject',notes:'عدم استيفاء الضمانات المطلوبة وفق كراسة الشروط.',by:'fahs',at:refAt+5*DAY},addressed:R()<.6}));
    else{const decAt=refAt+(4+Math.floor(R()*10))*DAY;p.reviews.push(rv('tender',created,{status:'approved',referredAt:refAt,decision:{type:'approve',notes:'لا مانع من السير في إجراءات التعاقد.',by:'fahs',at:decAt}}));
      if(k==='A'||k==='F'){const cAt=Math.min(decAt+(5+Math.floor(R()*30))*DAY,t-2*DAY);
        const cur=R()<.75?'LYD':R()<.6?'USD':'EUR',cv=cur==='LYD'?value:Math.round(value/(cur==='USD'?6.4:7.3)/100)*100;
        p.contract={cur,number:'ع/'+new Date(cAt).getFullYear()+'/'+(100+Math.floor(R()*800)),value:cv,company:co,ref:'ك/'+(2000+Math.floor(R()*7000)),refDate:isoD(cAt),addition:'',notes:'',docs:[fdoc('العقد.pdf','pdf')],addedAt:cAt};
        if(k==='F')p.reviews.push(rv('contract',cAt,{referredAt:cAt+DAY}));
        else{const ca=cAt+(3+Math.floor(R()*12))*DAY;p.reviews.push(rv('contract',cAt,{status:'approved',referredAt:cAt+DAY,decision:{type:'approve',notes:'العقد مستوفٍ للشروط القانونية.',by:'fahs',at:ca}}));
          const np=Math.floor(R()*5);let paid=0;for(let j=1;j<=np;j++){const amt=Math.round(cv*(.08+R()*.18)/100)*100;if(paid+amt>cv*.95)break;paid+=amt;const pa=Math.min(ca+j*(20+Math.floor(R()*30))*DAY,t-DAY);
            p.payments.push({id:uid(),n:j,value:amt,ref:'م/'+(3000+Math.floor(R()*6000)),refDate:isoD(pa),at:pa,by:'amina',docs:[],comments:[]});}
          if(R()<.7)D.daily.push({id:uid(),by:'khaled',date:isoD(t-Math.floor(R()*20)*DAY),at:t-Math.floor(R()*20)*DAY,kind:'visit',pid:p.id,site:pick(['ok','ok','ok','late','late','stop']),progress:Math.floor(R()*90),text:'معاينة دورية لموقع المشروع.',docs:[],status:'approved',review:{by:'fahs',at:t,note:''}});}}}
    D.projects.push(p);});}

/* =========================================================
   الاستعلام الذكي
   ========================================================= */
const norm=s=>String(s||'').toLowerCase().replace(/[ً-ٰٟـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
  .replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[،,]/g,' ').replace(/\s+/g,' ').trim();
const stripAl=w=>w.length>4&&w.startsWith('ال')?w.slice(2):w;
const GENERIC=['شركه','عامه','جهاز','اداره','مركز','تنفيذ','وزاره','مصلحه','هيئه','مشروعات','وطنيه','حديث','حديثه','مجموعه'];
const TK={ok:'ضمن المهلة',near:'قاربت على الانتهاء',over:'انتهت المهلة',ontime:'أُحيلت ضمن المهلة',late:'أُحيلت بعد انتهاء المهلة'};
const STG={tender:'مرحلة العطاء',contract:'مرحلة العقد',pay:'مرحلة المستخلصات'};
const SITEK={ok:'منتظم',late:'متأخر',stop:'متوقف',none:'دون زيارة'};
function recOf(p){const n=names(p),t=timer(p),r=last(p),stg=contractApproved(p)?'pay':p.contract?'contract':'tender';
  const tk=t.frozen?(t.over?'late':'ontime'):t.over?'over':t.el>=21?'near':'ok';
  const value=p.contract?p.contract.value:0,paid=p.payments.reduce((a,x)=>a+x.value,0);
  const vis=D.daily.filter(x=>x.pid===p.id&&x.kind==='visit'&&x.status!=='returned').sort((a,b)=>b.at-a.at)[0];
  const memo=p.memoId&&D.memos.find(m=>m.id===p.memoId);
  const text=norm([n.m,n.e,n.p,p.no,p.tender.ref,p.tender.subject,p.owner,p.location,p.contract&&[p.contract.number,p.contract.company,p.contract.ref].join(' '),
    p.payments.map(x=>x.ref).join(' '),p.reviews.map(x=>(x.annotation||'')+' '+(x.decision?x.decision.notes:'')).join(' '),p.messages.map(x=>x.text).join(' '),memo&&memo.body,vis&&vis.text,userBy(p.createdBy).name].join(' '));
  return {p,n,t,tk,stg,st:r.status,cur:p.contract?p.contract.cur||'LYD':'',value,paid,pct:value?Math.round(paid/value*100):0,co:p.contract?p.contract.company:'',ref:fromIso(p.tender.refDate),site:vis?vis.site:'none',progress:vis?vis.progress:null,
    src:p.source==='member'?'member':'sec',late:entryDelay(p)>0,memo:!!memo,text};}

let Q=null;
function qInit(){if(Q)return;Q={text:'',cur:[],mins:[],ents:[],stg:[],st:[],tk:[],site:[],co:[],src:[],vmin:'',vmax:'',dfrom:'',dto:'',flags:[],sort:'recent',view:'cards',group:'m',chips:[]};}
const PRESETS=[['انتهت المهلة',{tk:['over']}],['قاربت على الانتهاء',{tk:['near']}],['بانتظار التهميش',{st:['gm']}],['بانتظار إرفاق العقد',{flags:['awaitc']}],['لها مستخلصات',{flags:['haspay']}],['متأخرة ميدانياً',{site:['late','stop']}],['فتحها أعضاء',{src:['member']}],['قُيِّدت متأخرة',{flags:['late']}],['تتجاوز 10 ملايين',{vmin:'10000000'}]];
/* فهم عبارة البحث العربية: الأرقام والكلمات الدالة وأسماء الوزارات والجهات */
function parseQ(raw){const out={chips:[],free:[]};let s=' '+norm(raw)+' ';
  s=s.replace(/رصد\s*-?\s*\d{4}\s*-\s*\d+/g,m=>{out.free.push(m.replace(/\s/g,''));return ' ';});
  const unit=(n,u)=>{n=parseFloat(n);if(/مليار/.test(u))return n*1e9;if(/مليون|م\b/.test(u))return n*1e6;if(/الف|آلاف|ك/.test(u))return n*1e3;return n;};
  const num='(\\d+(?:\\.\\d+)?)\\s*(مليار|مليون|ملايين|الف|الاف|ك)?';
  s=s.replace(new RegExp('(?:بين)\\s*'+num+'\\s*(?:و|الى|-)\\s*'+num,'g'),(m,a,u1,b,u2)=>{out.chips.push(['vmin',unit(a,u1||u2||''),'القيمة من '+shortN(unit(a,u1||u2||''))]);out.chips.push(['vmax',unit(b,u2||''),'إلى '+shortN(unit(b,u2||''))]);return ' ';});
  s=s.replace(new RegExp('(?:فوق|اكثر من|اكبر من|اعلي من|يتجاوز|تتجاوز|>)\\s*'+num,'g'),(m,a,u)=>{const v=unit(a,u||'');out.chips.push(['vmin',v,'القيمة أكبر من '+shortN(v)]);return ' ';});
  s=s.replace(new RegExp('(?:تحت|اقل من|اصغر من|لا يتجاوز|<)\\s*'+num,'g'),(m,a,u)=>{const v=unit(a,u||'');out.chips.push(['vmax',v,'القيمة أقل من '+shortN(v)]);return ' ';});
  s=s.replace(/\b(20\d\d)\b/g,(m,y)=>{out.chips.push(['year',+y,'سنة '+y]);return ' ';});
  const KW=[[/انتهت( المهله)?|متاخره? ?(في )?المهله|منتهيه/g,['tk','over','انتهت المهلة']],[/قاربت|تقترب|قريبه من الانتهاء/g,['tk','near','قاربت على الانتهاء']],
    [/بانتظار العقد|بدون عقد|لم يرفق العقد/g,['flag','awaitc','بانتظار إرفاق العقد']],[/مرفوض(ه)?|رفض/g,['st','rejected','صدر الرفض']],[/موافق(ه)? عليه(ا)?|معتمد(ه)?|موافقه/g,['st','approved','صدرت الموافقة']],
    [/قيد الدراسه|دراسه/g,['st','study','قيد الدراسة']],[/التهميش|تهميش/g,['st','gm','قيد التهميش']],[/مستخلص(ات)?|دفعات|دفعه/g,['flag','haspay','لها مستخلصات']],
    [/متوقف(ه)?/g,['site','stop','الموقع متوقف']],[/متاخر(ه)? ميداني(ا)?|متاخر(ه)? (في )?التنفيذ/g,['site','late','التنفيذ متأخر']],[/فتحها عضو|عضو/g,['src','member','فتحها عضو']],[/محضر/g,['flag','memo','لها محضر اجتماع']],[/دولار|\$/g,['cur','USD','عقود بالدولار']],[/يورو|€/g,['cur','EUR','عقود باليورو']],[/دينار/g,['cur','LYD','عقود بالدينار']]];
  KW.forEach(([re,c])=>{if(re.test(s)){out.chips.push(c);s=s.replace(re,' ');}});
  const words=s.split(' ').filter(w=>w.length>1&&!['في','من','الى','على','عن','و','او','ذات','التي','الذي','مع','عطاء','عطاءات','مشروع','مشاريع','مشروعات','عقود','عقد','ملفات','ملف','كل','جميع','قيمه','قيمتها'].includes(w));
  const rest=[];words.forEach(w=>{const ws=stripAl(w);let hit=false;
    if(GENERIC.includes(ws)){rest.push(ws);return;}
    for(const m of D.ministries){const mn=norm(m.name).replace('وزاره ','');if(ws.length>2&&(mn.includes(ws)||norm(m.name).split(' ').some(x=>stripAl(x)===ws))){out.chips.push(['min',m.id,m.name]);hit=true;break;}
      for(const e of m.entities){if(ws.length>3&&!GENERIC.includes(ws)&&norm(e.name).split(' ').some(x=>stripAl(x)===ws)){out.chips.push(['ent',e.id,e.name]);hit=true;break;}}if(hit)break;}
    if(!hit)rest.push(ws);});
  out.free=out.free.concat(rest);return out;}
function qPass(r,except){const q=Q,h=(k,v)=>except===k||!q[k].length||q[k].includes(v);
  if(!(except==='mins'||!q.mins.length&&!q.ents.length||q.mins.includes(r.p.ministryId)||q.ents.includes(r.p.entityId)))return false;
  if(!h('cur',r.cur)||!h('stg',r.stg)||!h('st',r.st)||!h('tk',r.tk)||!h('site',r.site)||!h('co',r.co)||!h('src',r.src))return false;
  if(except!=='val'){if(q.vmin!==''&&r.value<+q.vmin)return false;if(q.vmax!==''&&(r.value>+q.vmax||!r.p.contract))return false;}
  if(q.dfrom&&r.ref<fromIso(q.dfrom))return false;if(q.dto&&r.ref>fromIso(q.dto))return false;
  for(const f of q.flags){if(f==='awaitc'&&(r.p.contract||r.p.reviews[0].status!=='approved'))return false;if(f==='haspay'&&!r.p.payments.length)return false;if(f==='late'&&!r.late)return false;if(f==='memo'&&!r.memo)return false;if(f==='hasc'&&!r.p.contract)return false;}
  for(const c of q.chips){const [k,v]=c;if(k==='vmin'&&r.value<v)return false;if(k==='vmax'&&(r.value>v||!r.p.contract))return false;if(k==='year'&&new Date(r.ref).getFullYear()!==v)return false;
    if(k==='cur'&&r.cur!==v)return false;if(k==='tk'&&r.tk!==v)return false;if(k==='st'&&r.st!==v)return false;if(k==='site'&&r.site!==v)return false;if(k==='src'&&r.src!==v)return false;if(k==='min'&&r.p.ministryId!==v)return false;if(k==='ent'&&r.p.entityId!==v)return false;
    if(k==='flag'){if(v==='awaitc'&&(r.p.contract||r.p.reviews[0].status!=='approved'))return false;if(v==='haspay'&&!r.p.payments.length)return false;if(v==='memo'&&!r.memo)return false;}}
  for(const w of q.free)if(!r.text.includes(w))return false;return true;}
function hl(s){const t=String(s||'');if(!Q||!Q.free.length)return esc(t);let out=esc(t);
  Q.free.forEach(w=>{if(w.length<2)return;const chars=[...w].map(ch=>({'ا':'[اأإآٱ]','ه':'[هة]','ي':'[يى]','و':'[وؤ]'}[ch]||ch.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))).join('[\\u064B-\\u065F\\u0640]*');
    try{out=out.replace(new RegExp('('+chars+')','g'),'<mark>$1</mark>');}catch(e){}});return out;}
function facet(all,key,except,keyOf,labels){const m=new Map();all.filter(r=>qPass(r,except)).forEach(r=>{const v=keyOf(r);if(v===''||v==null)return;m.set(v,(m.get(v)||0)+1);});
  const cur=Q[key];return [...m.entries()].concat(cur.filter(v=>!m.has(v)).map(v=>[v,0])).sort((a,b)=>b[1]-a[1]).map(([v,n])=>`<label class="fc ${cur.includes(v)?'on':''}"><input type="checkbox" data-fk="${key}" value="${esc(v)}" ${cur.includes(v)?'checked':''}><span>${esc(labels?labels[v]||v:v)}</span><em>${n}</em></label>`).join('')||'<div class="muted" style="font-size:12.5px">لا توجد قيم</div>';}

PAGES.query=()=>{qInit();const all=D.projects.filter(visible).map(recOf);const pq=parseQ(Q.text);Q.free=pq.free;Q.chips=pq.chips.filter(c=>!(Q.hidden||[]).includes(c[2]));
  const res=all.filter(r=>qPass(r));
  const S={recent:(a,b)=>b.ref-a.ref,old:(a,b)=>a.ref-b.ref,valD:(a,b)=>b.value-a.value,valA:(a,b)=>a.value-b.value,dead:(a,b)=>(a.t.frozen?1:0)-(b.t.frozen?1:0)||b.t.el-a.t.el,paid:(a,b)=>b.pct-a.pct,name:(a,b)=>a.n.p.localeCompare(b.n.p,'ar')};
  res.sort(S[Q.sort]||S.recent);
  const SV=sums(res,r=>r.p.contract&&[r.value,r.cur]),SP=sums(res,r=>r.p.contract&&[r.paid,r.cur]),tvAll=res.reduce((a,r)=>a+r.value,0),tpAll=res.reduce((a,r)=>a+r.paid,0),pctAll=res.filter(r=>r.p.contract).length?Math.round(res.filter(r=>r.p.contract).reduce((a,r)=>a+r.pct,0)/res.filter(r=>r.p.contract).length):0,ref=res.filter(r=>r.t.frozen),avgRef=ref.length?Math.round(ref.reduce((a,r)=>a+r.t.el,0)/ref.length):null,over=res.filter(r=>r.tk==='over').length;
  const active=Q.mins.length+Q.ents.length+Q.stg.length+Q.st.length+Q.tk.length+Q.site.length+Q.co.length+Q.src.length+Q.flags.length+(Q.vmin!==''?1:0)+(Q.vmax!==''?1:0)+(Q.dfrom?1:0)+(Q.dto?1:0);
  const byMin=new Map();res.forEach(r=>{const o=byMin.get(r.n.m)||{n:0,s:{}};o.n++;if(r.p.contract)o.s[r.cur]=(o.s[r.cur]||0)+r.value;byMin.set(r.n.m,o);});const mx=Math.max(1,...[...byMin.values()].map(o=>o.n));
  const stc={gm:0,study:0,approved:0,rejected:0};res.forEach(r=>stc[r.st]++);
  const months=[];for(let i=11;i>=0;i--){const d=new Date(now());d.setDate(1);d.setMonth(d.getMonth()-i);months.push([d.getFullYear(),d.getMonth()]);}
  const mc=months.map(([y,m])=>res.filter(r=>{const d=new Date(r.ref);return d.getFullYear()===y&&d.getMonth()===m;}).length),mmx=Math.max(1,...mc);
  const minTree=D.ministries.map(m=>{const cnt=all.filter(r=>qPass(r,'mins')&&r.p.ministryId===m.id).length;if(!cnt&&!Q.mins.includes(m.id))return '';
    return `<div class="ftree"><label class="fc ${Q.mins.includes(m.id)?'on':''}"><input type="checkbox" data-fk="mins" value="${m.id}" ${Q.mins.includes(m.id)?'checked':''}><span><b>${esc(m.name)}</b></span><em>${cnt}</em></label>
      ${Q.mins.includes(m.id)||m.entities.some(e=>Q.ents.includes(e.id))?`<div class="fsub">${m.entities.map(e=>{const c=all.filter(r=>qPass(r,'mins')&&r.p.entityId===e.id).length;return `<label class="fc ${Q.ents.includes(e.id)?'on':''}"><input type="checkbox" data-fk="ents" value="${e.id}" ${Q.ents.includes(e.id)?'checked':''}><span>${esc(e.name)}</span><em>${c}</em></label>`;}).join('')}</div>`:''}</div>`;}).join('');
  const panel=`<div class="fpanel" id="fpanel">
    <div class="fp-top"><b>${I('search',17)} الفلاتر</b>${active?`<button class="btn btn-g btn-s" data-qclear>مسح الفلاتر (${active})</button>`:''}<button class="btn btn-g btn-s fp-close" data-fpclose aria-label="إغلاق">✕</button></div>
    <details open><summary>الوزارة والجهة</summary>${minTree}</details>
    <details open><summary>المرحلة</summary>${facet(all,'stg','stg',r=>r.stg,STG)}</details>
    <details open><summary>حالة الملف</summary>${facet(all,'st','st',r=>r.st,{gm:'قيد التهميش',study:'قيد الدراسة',approved:'صدرت الموافقة',rejected:'صدر الرفض'})}</details>
    <details open><summary>المهلة القانونية</summary>${facet(all,'tk','tk',r=>r.tk,TK)}</details>
    <details open><summary>عملة العقد</summary>${facet(all,'cur','cur',r=>r.cur,{LYD:'الدينار الليبي (د.ل)',USD:'الدولار الأمريكي ($)',EUR:'اليورو (€)'})}</details>
    <details open><summary>قيمة العقد</summary><div class="f2"><input class="inp" data-qv="vmin" inputmode="numeric" placeholder="من" value="${Q.vmin}"><input class="inp" data-qv="vmax" inputmode="numeric" placeholder="إلى" value="${Q.vmax}"></div>
      <div class="vbk">${[[0,1e6,'أقل من مليون'],[1e6,5e6,'1 – 5 ملايين'],[5e6,2e7,'5 – 20 مليوناً'],[2e7,'','أكثر من 20 مليوناً']].map(([a,b,l])=>{const c=all.filter(r=>qPass(r,'val')&&r.p.contract&&r.value>=a&&(b===''||r.value<b)).length;return `<button class="${String(Q.vmin)===String(a)&&String(Q.vmax)===String(b===''?'':b-1)?'on':''}" data-vb="${a}|${b===''?'':b-1}">${l}<em>${c}</em></button>`;}).join('')}</div></details>
    <details><summary>تاريخ كتاب العطاء</summary><div class="f2"><input class="inp" type="date" data-qd="dfrom" value="${Q.dfrom}"><input class="inp" type="date" data-qd="dto" value="${Q.dto}"></div></details>
    <details><summary>الشركة المنفذة</summary><div class="fscroll">${facet(all,'co','co',r=>r.co)}</div></details>
    <details><summary>حالة التنفيذ الميداني</summary>${facet(all,'site','site',r=>r.site,{ok:'منتظم',late:'متأخر',stop:'متوقف',none:'دون زيارة ميدانية'})}</details>
    <details><summary>جهة فتح الملف</summary>${facet(all,'src','src',r=>r.src,{sec:'الأمينة الإدارية',member:'عضو مخوَّل'})}</details>
    <details><summary>خصائص أخرى</summary>${[['hasc','له عقد'],['haspay','له مستخلصات'],['awaitc','بانتظار إرفاق العقد'],['memo','له محضر اجتماع'],['late','قُيِّد متأخراً']].map(([k,l])=>`<label class="fc ${Q.flags.includes(k)?'on':''}"><input type="checkbox" data-fk="flags" value="${k}" ${Q.flags.includes(k)?'checked':''}><span>${l}</span></label>`).join('')}</details>
    <button class="btn btn-p btn-block fp-show" data-fpclose>عرض النتائج (${res.length})</button></div>`;
  const chips=[...Q.chips.map(c=>`<span class="qchip a">${I('check',13)} ${esc(c[2])}<button data-qhide="${esc(c[2])}" aria-label="إزالة">✕</button></span>`),...Q.free.map(w=>`<span class="qchip">${I('search',13)} «${esc(w)}»</span>`)].join('');
  const saved=qSaved();
  const card=r=>`<div class="qcard" data-p="${r.p.id}"><div class="qc-h"><div style="min-width:0"><b>${hl(r.n.p)}</b><div class="muted qc-path">${hl(r.n.m)} › ${hl(r.n.e)}</div></div><span class="chip ${r.t.ch}">${r.t.label}</span></div>
    <div class="qc-chips"><span class="chip ${stage(r.p)[1]}">${STG[r.stg]}</span><span class="chip ${RST[r.st][1]}">${RST[r.st][0]}</span>${r.site!=='none'?`<span class="chip ${SITE[r.site][1]}">الموقع: ${SITEK[r.site]}</span>`:''}${r.src==='member'?'<span class="chip ch-info">فتحه عضو</span>':''}${r.late?'<span class="chip ch-warn">قيد متأخر</span>':''}</div>
    <div class="qc-g"><div><small>قيمة العقد</small><b>${r.p.contract?money(r.value,r.cur):'—'}</b></div><div><small>الشركة المنفذة</small><b>${r.co?hl(r.co):'—'}</b></div><div><small>تاريخ الكتاب</small><b>${dmy(r.ref)}</b></div><div><small>رقم الملف</small><b>${hl(r.p.no)}</b></div></div>
    ${r.p.contract?`<div class="qc-bar"><div style="width:${r.pct}%"></div></div><div class="muted" style="font-size:12px;margin-top:4px">المصروف ${money(r.paid,r.cur)} (${r.pct}%)${r.progress!=null?' · الإنجاز الميداني '+r.progress+'%':''}</div>`:''}</div>`;
  const table=`<div class="scroll qtable"><table><thead><tr>${[['name','المشروع'],['', 'الوزارة / الجهة'],['','المرحلة'],['','الحالة'],['dead','المهلة'],['valD','قيمة العقد'],['paid','نسبة الصرف'],['','الشركة'],['recent','تاريخ الكتاب']].map(([k,l])=>`<th ${k?`data-qs="${k}" class="srt ${Q.sort===k?'on':''}"`:''}>${l}${Q.sort===k?' ▾':''}</th>`).join('')}</tr></thead><tbody>
    ${res.map(r=>`<tr data-p="${r.p.id}"><td><b>${hl(r.n.p)}</b><div class="muted" style="font-size:11.5px">${hl(r.p.no)}</div></td><td>${hl(r.n.m)}<div class="muted" style="font-size:11.5px">${hl(r.n.e)}</div></td><td><span class="chip ${stage(r.p)[1]}">${STG[r.stg]}</span></td><td><span class="chip ${RST[r.st][1]}">${RST[r.st][0]}</span></td><td><span class="chip ${r.t.ch}">${r.t.label}</span></td><td class="num">${r.p.contract?money(r.value,r.cur):'—'}</td><td class="num">${r.p.contract?r.pct+'%':'—'}</td><td>${hl(r.co||'—')}</td><td class="num">${dmy(r.ref)}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td colspan="5"><b>الإجمالي (${res.length} ملفاً)</b></td><td class="num"><b>${sumsHtml(SV,false,'<br>')}</b></td><td class="num"><b>${pctAll}%</b></td><td colspan="2"></td></tr></tfoot></table></div>`;
  const gkey={m:r=>r.n.m,e:r=>r.n.e,stg:r=>STG[r.stg],co:r=>r.co||'دون عقد',tk:r=>TK[r.tk]}[Q.group];
  const groups=new Map();res.forEach(r=>{const k=gkey(r);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r);});
  const grouped=[...groups.entries()].sort((a,b)=>b[1].length-a[1].length).map(([k,L])=>{const gv=sums(L,r=>r.p.contract&&[r.value,r.cur]);
    return `<details class="qgroup" open><summary><b>${esc(k)}</b><span class="chip ch-n">${L.length} ملفاً</span><span class="muted">القيمة ${sumsHtml(gv,true)}</span></summary><div class="qcards">${L.map(card).join('')}</div></details>`;}).join('');
  $('#page').innerHTML=`
  <div class="qhero">
    <div class="qsearch">${I('search',22)}<input id="qIn" value="${esc(Q.text)}" placeholder="ابحث بأي شيء… مثال: الصحة فوق 5 مليون انتهت المهلة" autocomplete="off" spellcheck="false" aria-label="بحث"><kbd>/</kbd>${Q.text?'<button class="qx" data-qtx aria-label="مسح">✕</button>':''}</div>
    ${chips?`<div class="qchips"><span class="muted" style="font-size:12.5px">فهمتُ:</span>${chips}</div>`:''}
    <div class="qpre">${PRESETS.map(([l],i)=>`<button data-pre="${i}">${l}</button>`).join('')}${saved.map((s,i)=>`<button class="sv" data-sv="${i}">${I('star',13)} ${esc(s.name)}<span data-svd="${i}" aria-label="حذف">✕</span></button>`).join('')}</div>
  </div>
  <div class="qkpis">
    <div><small>الملفات المطابقة</small><b data-count="${res.length}">0</b><em>من ${all.length}</em></div>
    <div><small>إجمالي قيمة العقود</small><b class="msum">${sumsHtml(SV,true,'<br>')}</b><em>${res.filter(r=>r.p.contract).length} عقداً · كل عملة على حدة</em></div>
    <div><small>إجمالي المصروف</small><b class="msum">${sumsHtml(SP,true,'<br>')}</b><em>متوسط نسبة الصرف ${pctAll}%</em></div>
    <div><small>متوسط مدة الإحالة</small><b>${avgRef!=null?avgRef:'—'}</b><em>${avgRef!=null?'يوماً من تاريخ الكتاب':'لا توجد إحالات'}</em></div>
    <div class="${over?'bad':''}"><small>انتهت مهلتها</small><b data-count="${over}">0</b><em>دون تهميش وإحالة</em></div>
  </div>
  <div class="qviz">
    <div class="card"><h3>${I('chart',17)} التوزيع حسب الوزارة<span class="r">عدد الملفات · قيمة العقود</span></h3>${[...byMin.entries()].sort((a,b)=>b[1].n-a[1].n).slice(0,7).map(([k,o])=>`<button class="hbar" data-min="${esc(k)}"><span>${esc(k.replace('وزارة ',''))}</span><i><u style="width:${Math.max(4,o.n/mx*100)}%"></u></i><em>${o.n} · ${sumsHtml(o.s,true,' + ')}</em></button>`).join('')||emptyB('chart','لا توجد بيانات')}</div>
    <div class="card"><h3>${I('dot',17)} حالة الملفات</h3><div class="sbar">${[['gm','var(--gold)','قيد التهميش'],['study','var(--info)','قيد الدراسة'],['approved','var(--ok)','موافقة'],['rejected','var(--bad)','رفض']].map(([k,c])=>stc[k]?`<i style="flex:${stc[k]};background:${c}" title="${stc[k]}"></i>`:'').join('')}</div>
      <div class="slg">${[['gm','var(--gold)','قيد التهميش'],['study','var(--info)','قيد الدراسة'],['approved','var(--ok)','صدرت الموافقة'],['rejected','var(--bad)','صدر الرفض']].map(([k,c,l])=>`<button data-stq="${k}"><i style="background:${c}"></i>${l}<b>${stc[k]}</b></button>`).join('')}</div>
      <h3 style="margin-top:16px">${I('calendar',17)} ورود العطاءات (12 شهراً)</h3><div class="spark">${mc.map((v,i)=>`<i style="height:${Math.max(4,v/mmx*100)}%" title="${MONTHS[months[i][1]]}: ${v}"><em>${v||''}</em></i>`).join('')}</div>
      <div class="spark-l"><span>${MONTHS[months[0][1]]}</span><span>${MONTHS[months[11][1]]}</span></div></div>
  </div>
  <div class="qbody">
    ${panel}
    <div class="qres">
      <div class="qbar"><button class="btn btn-g btn-s fp-open" data-fpopen>${I('search',15)} الفلاتر${active?` (${active})`:''}</button>
        <b>${res.length} نتيجة</b><div class="sp"></div>
        <select class="inp qsel" id="qSort" aria-label="الترتيب">${[['recent','الأحدث ورودا'],['old','الأقدم ورودا'],['valD','الأعلى قيمة'],['valA','الأقل قيمة'],['dead','الأقرب لانتهاء المهلة'],['paid','الأعلى صرفاً'],['name','أبجدياً']].map(([k,l])=>`<option value="${k}" ${Q.sort===k?'selected':''}>${l}</option>`).join('')}</select>
        <div class="vseg" role="group" aria-label="طريقة العرض">${[['cards','eye','بطاقات'],['table','file','جدول'],['group','users2','تجميع']].map(([k,ic,l])=>`<button class="${Q.view===k?'on':''}" data-qview="${k}" title="${l}">${I(ic,15)}<span>${l}</span></button>`).join('')}</div>
        ${Q.view==='group'?`<select class="inp qsel" id="qGroup" aria-label="التجميع حسب">${[['m','حسب الوزارة'],['e','حسب الجهة'],['stg','حسب المرحلة'],['co','حسب الشركة'],['tk','حسب المهلة']].map(([k,l])=>`<option value="${k}" ${Q.group===k?'selected':''}>${l}</option>`).join('')}</select>`:''}
        <button class="btn btn-g btn-s" id="qSave">${I('star',15)} حفظ</button><button class="btn btn-g btn-s" id="qCsv">${I('download',15)} تصدير</button><button class="btn btn-g btn-s" id="qPrint">${I('print',15)}</button></div>
      ${res.length?(Q.view==='table'?table:Q.view==='group'?grouped:`<div class="qcards">${res.map(card).join('')}</div>`):`<div class="card">${emptyB('search','لا توجد ملفات مطابقة. جرّب تخفيف الفلاتر أو تعديل عبارة البحث.')}</div>`}
    </div></div>`;
  bindQuery(res);};
function qSaved(){try{return JSON.parse(localStorage.getItem('rasd_q_'+ME.u)||'[]');}catch(e){return [];}}
function qSetSaved(L){try{localStorage.setItem('rasd_q_'+ME.u,JSON.stringify(L));}catch(e){}}
let _qt=null;
function bindQuery(res){const qi=$('#qIn');
  qi.oninput=()=>{clearTimeout(_qt);_qt=setTimeout(()=>{Q.text=qi.value;Q.hidden=[];const pos=qi.selectionStart;go('query',true);const n=$('#qIn');n.focus();try{n.setSelectionRange(pos,pos);}catch(e){}},260);};
  qi.onkeydown=e=>{if(e.key==='Escape'){Q.text='';go('query',true);}};
  const tx=$('[data-qtx]');if(tx)tx.onclick=()=>{Q.text='';Q.hidden=[];go('query',true);$('#qIn').focus();};
  $$('[data-qhide]').forEach(b=>b.onclick=()=>{Q.hidden=(Q.hidden||[]).concat(b.dataset.qhide);go('query',true);});
  $$('[data-fk]').forEach(c=>c.onchange=()=>{const k=c.dataset.fk,v=c.value,a=Q[k];const i=a.indexOf(v);if(c.checked&&i<0)a.push(v);if(!c.checked&&i>=0)a.splice(i,1);
    if(k==='mins'&&!c.checked){const m=D.ministries.find(x=>x.id===v);if(m)Q.ents=Q.ents.filter(e=>!m.entities.some(x=>x.id===e));}go('query',true);if(innerWidth<=860)$('#fpanel').classList.add('open');});
  $$('[data-qv]').forEach(i=>i.onchange=()=>{const v=i.value.replace(/[^\d.]/g,'');Q[i.dataset.qv]=v;go('query',true);});
  $$('[data-vb]').forEach(b=>b.onclick=()=>{const [a,c]=b.dataset.vb.split('|');if(String(Q.vmin)===a&&String(Q.vmax)===c){Q.vmin='';Q.vmax='';}else{Q.vmin=a;Q.vmax=c;}go('query',true);});
  $$('[data-qd]').forEach(i=>i.onchange=()=>{Q[i.dataset.qd]=i.value;go('query',true);});
  $$('[data-qclear]').forEach(b=>b.onclick=()=>{const t=Q.text;Q=null;qInit();Q.text=t;go('query',true);});
  $$('[data-pre]').forEach(b=>b.onclick=()=>{const p=PRESETS[+b.dataset.pre][1];Object.entries(p).forEach(([k,v])=>{if(Array.isArray(v))Q[k]=[...new Set(Q[k].concat(v))];else Q[k]=v;});if(p.vmin){Q.vmax='';}go('query',true);toast('طُبّق: '+PRESETS[+b.dataset.pre][0]);});
  $$('[data-sv]').forEach(b=>b.onclick=e=>{if(e.target.closest('[data-svd]')){const L=qSaved();L.splice(+e.target.closest('[data-svd]').dataset.svd,1);qSetSaved(L);go('query',true);return;}
    const s=qSaved()[+b.dataset.sv];Q=Object.assign({},JSON.parse(JSON.stringify(s.q)));go('query',true);toast('فُتح الاستعلام المحفوظ: '+s.name);});
  $$('[data-qs]').forEach(th=>th.onclick=()=>{Q.sort=th.dataset.qs;go('query',true);});
  $('#qSort').onchange=e=>{Q.sort=e.target.value;go('query',true);};const g=$('#qGroup');if(g)g.onchange=e=>{Q.group=e.target.value;go('query',true);};
  $$('[data-qview]').forEach(b=>b.onclick=()=>{Q.view=b.dataset.qview;go('query',true);});
  $$('[data-min]').forEach(b=>b.onclick=()=>{const m=D.ministries.find(x=>x.name===b.dataset.min);if(m&&!Q.mins.includes(m.id))Q.mins.push(m.id);go('query',true);});
  $$('[data-stq]').forEach(b=>b.onclick=()=>{const k=b.dataset.stq;Q.st=Q.st.includes(k)?Q.st.filter(x=>x!==k):[...Q.st,k];go('query',true);});
  $$('[data-fpopen]').forEach(b=>b.onclick=()=>$('#fpanel').classList.add('open'));$$('[data-fpclose]').forEach(b=>b.onclick=()=>$('#fpanel').classList.remove('open'));
  $$('.qres [data-p]').forEach(el=>el.onclick=()=>openProject(el.dataset.p));
  $('#qSave').onclick=()=>{const w=modal('حفظ الاستعلام',`<div class="field" style="margin:0"><label>اسم الاستعلام</label><input class="inp" id="svN" placeholder="مثال: عقود الصحة المتأخرة"></div>`,`<button class="btn btn-g" data-x>إلغاء</button><button class="btn btn-p" id="svO">حفظ</button>`,'sm');
    const i=$('#svN',w);i.focus();const ok=()=>{const n=i.value.trim();if(!n)return toast('يتعيّن إدخال اسم',1);const L=qSaved();L.push({name:n,q:JSON.parse(JSON.stringify(Q))});qSetSaved(L);closeModal(w);go('query',true);toast('حُفظ الاستعلام');};
    $('#svO',w).onclick=ok;i.onkeydown=e=>{if(e.key==='Enter')ok();};};
  $('#qCsv').onclick=()=>{const rows=[['رقم الملف','المشروع','الوزارة','الجهة','المرحلة','الحالة','المهلة','أيام المهلة','قيمة العقد','المصروف','العملة','نسبة الصرف','الشركة المنفذة','تاريخ كتاب العطاء','الرقم الإشاري']];
    res.forEach(r=>rows.push([r.p.no,r.n.p,r.n.m,r.n.e,STG[r.stg],RST[r.st][0],TK[r.tk],r.t.el,r.p.contract?r.value:'',r.p.contract?r.paid:'',r.p.contract?CURS[r.cur].n:'',r.p.contract?r.pct+'%':'',r.co,isoD(r.ref),r.p.tender.ref]));
    const csv='﻿'+rows.map(r=>r.map(x=>'"'+String(x??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='استعلام-رصد-'+isoD(now())+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);toast('صُدِّرت '+res.length+' نتيجة (تُفتح في Excel)');};
  $('#qPrint').onclick=()=>window.print();}
document.addEventListener('keydown',e=>{if(e.key==='/'&&ME&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();if(PAGE!=='query')go('query');setTimeout(()=>$('#qIn')&&$('#qIn').focus(),50);}});

/* =========================================================
   الماسح الضوئي بكاميرا الهاتف (دون أي مكتبة خارجية)
   كشف حواف الورقة ← تصحيح المنظور ← تحسين بمظهر السكانر
   ========================================================= */
const CAM_ICO='<svg class="i" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
const SCAN_MODES=[['magic','ألوان محسّنة'],['bw','سكانر أبيض وأسود'],['gray','رمادي'],['orig','الأصل']];
let SC=null;

/* ---------- أدوات الصور ---------- */
const mkCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
function loadImg(src){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src;});}
function fitCanvas(src,max){const s=Math.min(1,max/Math.max(src.width,src.height)),c=mkCanvas(Math.round(src.width*s),Math.round(src.height*s));c.getContext('2d').drawImage(src,0,0,c.width,c.height);return c;}
function rotate90(c){const r=mkCanvas(c.height,c.width),x=r.getContext('2d');x.translate(r.width,0);x.rotate(Math.PI/2);x.drawImage(c,0,0);return r;}

/* كشف الورقة: عتبة Otsu ← أكبر منطقة فاتحة ← الزوايا الأربع بالقُطرين */
function detectQuad(c){const s=fitCanvas(c,360),w=s.width,h=s.height,d=s.getContext('2d').getImageData(0,0,w,h).data,L=new Uint8Array(w*h),hist=new Array(256).fill(0);
  for(let i=0;i<w*h;i++){const v=(d[i*4]*.299+d[i*4+1]*.587+d[i*4+2]*.114)|0;L[i]=v;hist[v]++;}
  let sum=0,sumB=0,wB=0,best=0,th=128;for(let i=0;i<256;i++)sum+=i*hist[i];
  for(let t=0;t<256;t++){wB+=hist[t];if(!wB)continue;const wF=w*h-wB;if(!wF)break;sumB+=t*hist[t];const mB=sumB/wB,mF=(sum-sumB)/wF,v=wB*wF*(mB-mF)*(mB-mF);if(v>best){best=v;th=t;}}
  const lab=new Int32Array(w*h).fill(-1),q=new Int32Array(w*h);let bestN=0,bestId=-1,id=0;
  for(let i=0;i<w*h;i++){if(L[i]<=th||lab[i]!==-1)continue;let qh=0,qt=0,n=0;q[qt++]=i;lab[i]=id;
    while(qh<qt){const p=q[qh++];n++;const x=p%w,y=(p/w)|0;for(const [nx,ny] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]){if(nx<0||ny<0||nx>=w||ny>=h)continue;const k=ny*w+nx;if(lab[k]===-1&&L[k]>th){lab[k]=id;q[qt++]=k;}}}
    if(n>bestN){bestN=n;bestId=id;}id++;}
  const def=()=>{const m=.07;return [[c.width*m,c.height*m],[c.width*(1-m),c.height*m],[c.width*(1-m),c.height*(1-m)],[c.width*m,c.height*(1-m)]];};
  if(bestN<w*h*.12||bestN>w*h*.97)return def();
  let tl=[0,0,1e9],tr=[0,0,-1e9],br=[0,0,-1e9],bl=[0,0,1e9];
  for(let i=0;i<w*h;i++){if(lab[i]!==bestId)continue;const x=i%w,y=(i/w)|0;
    if(x+y<tl[2])tl=[x,y,x+y];if(x+y>br[2])br=[x,y,x+y];if(x-y>tr[2])tr=[x,y,x-y];if(x-y<bl[2])bl=[x,y,x-y];}
  const k=c.width/w;return [tl,tr,br,bl].map(p=>[p[0]*k,p[1]*k]);}

/* تصحيح المنظور: مصفوفة التحويل من المستطيل الناتج إلى الرباعي في الصورة الأصلية */
function homography(src,dst){const A=[],b=[];for(let i=0;i<4;i++){const [x,y]=src[i],[u,v]=dst[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v);}
  for(let i=0;i<8;i++){let m=i;for(let r=i+1;r<8;r++)if(Math.abs(A[r][i])>Math.abs(A[m][i]))m=r;[A[i],A[m]]=[A[m],A[i]];[b[i],b[m]]=[b[m],b[i]];
    for(let r=0;r<8;r++){if(r===i)continue;const f=A[r][i]/A[i][i];for(let c=i;c<8;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i];}}
  return b.map((v,i)=>v/A[i][i]).concat(1);}
/* تقدير النسبة الحقيقية للورقة مع تصحيح المنظور (طريقة Zhang & He لمسح السبورات) */
function trueRatio(q,w,h){const [tl,tr,br,bl]=q,u0=w/2,v0=h/2,m1=[tl[0],tl[1],1],m2=[tr[0],tr[1],1],m3=[bl[0],bl[1],1],m4=[br[0],br[1],1];
  const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const k2=dt(cr(m1,m4),m3)/dt(cr(m2,m4),m3),k3=dt(cr(m1,m4),m2)/dt(cr(m3,m4),m2);
  const n2=[k2*m2[0]-m1[0],k2*m2[1]-m1[1],k2-1],n3=[k3*m3[0]-m1[0],k3*m3[1]-m1[1],k3-1];
  if(Math.abs(n2[2])<1e-6||Math.abs(n3[2])<1e-6)return null;
  const f2=-((n2[0]*n3[0]-(n2[0]*n3[2]+n2[2]*n3[0])*u0+n2[2]*n3[2]*u0*u0)+(n2[1]*n3[1]-(n2[1]*n3[2]+n2[2]*n3[1])*v0+n2[2]*n3[2]*v0*v0))/(n2[2]*n3[2]);
  if(!(f2>0))return null;const f=Math.sqrt(f2),Ai=v=>[(v[0]-u0*v[2])/f,(v[1]-v0*v[2])/f,v[2]],a=Ai(n2),b=Ai(n3);
  const r=Math.sqrt(dt(a,a)/dt(b,b));return isFinite(r)&&r>.2&&r<5?r:null;}
function warp(c,quad){const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  let W=(dist(quad[0],quad[1])+dist(quad[3],quad[2]))/2,H=(dist(quad[0],quad[3])+dist(quad[1],quad[2]))/2;
  const tr=trueRatio(quad,c.width,c.height);if(tr)H=W/tr;
  /* إن قاربت النسبة مقاس A4 تُضبط عليه بدقة */
  const r=H/W;if(Math.abs(r-Math.SQRT2)<.12)H=W*Math.SQRT2;else if(Math.abs(1/r-Math.SQRT2)<.12)W=H*Math.SQRT2;
  const s=Math.min(1,1600/Math.max(W,H),1600/Math.min(W,H)*1.5);W=Math.round(W*s);H=Math.round(H*s);
  const Hm=homography([[0,0],[W,0],[W,H],[0,H]],quad),sd=c.getContext('2d').getImageData(0,0,c.width,c.height),S=sd.data,sw=c.width,sh=c.height;
  const out=mkCanvas(W,H),od=out.getContext('2d').createImageData(W,H),O=od.data;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const z=Hm[6]*x+Hm[7]*y+1,u=(Hm[0]*x+Hm[1]*y+Hm[2])/z,v=(Hm[3]*x+Hm[4]*y+Hm[5])/z;
    const x0=Math.floor(u),y0=Math.floor(v),o=(y*W+x)*4;if(x0<0||y0<0||x0>=sw-1||y0>=sh-1){O[o]=O[o+1]=O[o+2]=255;O[o+3]=255;continue;}
    const fx=u-x0,fy=v-y0,i00=(y0*sw+x0)*4,i10=i00+4,i01=i00+sw*4,i11=i01+4;
    for(let k=0;k<3;k++)O[o+k]=(S[i00+k]*(1-fx)+S[i10+k]*fx)*(1-fy)+(S[i01+k]*(1-fx)+S[i11+k]*fx)*fy;O[o+3]=255;}
  out.getContext('2d').putImageData(od,0,0);return out;}

/* التحسين: تقدير الإضاءة بالخلفية المموّهة ثم تقسيم الصورة عليها ← خلفية بيضاء ونص واضح */
function enhance(c,mode){if(mode==='orig')return c;const W=c.width,H=c.height,out=mkCanvas(W,H),ox=out.getContext('2d');
  const bgS=mkCanvas(Math.max(8,W>>4),Math.max(8,H>>4)),bx=bgS.getContext('2d');bx.filter='blur(6px)';bx.drawImage(c,0,0,bgS.width,bgS.height);
  const bg=mkCanvas(W,H),bgx=bg.getContext('2d');bgx.imageSmoothingQuality='high';bgx.drawImage(bgS,0,0,W,H);
  const B=bgx.getImageData(0,0,W,H).data,id=c.getContext('2d').getImageData(0,0,W,H),P=id.data;
  for(let i=0;i<P.length;i+=4){let r=Math.min(255,P[i]/Math.max(1,B[i])*240),g=Math.min(255,P[i+1]/Math.max(1,B[i+1])*240),b=Math.min(255,P[i+2]/Math.max(1,B[i+2])*240);
    const cv=v=>v>=225?255:v<=60?v*.6:((v-60)/165)**1.35*255;
    if(mode==='magic'){r=cv(r);g=cv(g);b=cv(b);}
    else{const l=r*.299+g*.587+b*.114;if(mode==='gray'){const v=cv(l);r=g=b=v;}else{const v=l>175?255:l<120?0:(l-120)/55*255;r=g=b=v;}}
    P[i]=r;P[i+1]=g;P[i+2]=b;}
  ox.putImageData(id,0,0);return out;}

/* ---------- الواجهة ---------- */
function openScanner(onDone){SC={pages:[],onDone,stream:null,raw:null,quad:null,mode:'magic',step:'cam'};
  const w=document.createElement('div');w.className='scan-wrap';w.id='scanW';$('#modalRoot').appendChild(w);MS.push(w);scStep();}
function scClose(){if(SC&&SC.stream)SC.stream.getTracks().forEach(t=>t.stop());const w=$('#scanW');if(w){const i=MS.indexOf(w);if(i>=0)MS.splice(i,1);w.remove();}SC=null;}
function scHead(t){return `<div class="sc-h"><button class="sc-x" data-scx aria-label="إغلاق">✕</button><b>${t}</b><span class="sc-n">${SC.pages.length?SC.pages.length===1?'صفحة واحدة':SC.pages.length===2?'صفحتان':SC.pages.length+' صفحات':''}</span></div>`;}
function scStrip(){return SC.pages.length?`<div class="sc-strip">${SC.pages.map((p,i)=>`<div class="sc-th"><img src="${p.prev}" alt="صفحة ${i+1}"><span>${i+1}</span><button data-scdel="${i}" aria-label="حذف">✕</button></div>`).join('')}</div>`:'';}
async function scStep(){const w=$('#scanW');if(!w||!SC)return;
  if(SC.step==='cam'){
    w.innerHTML=`${scHead('المسح الضوئي')}<div class="sc-cam"><video id="scV" playsinline autoplay muted></video><div class="sc-guide"><i></i><i></i><i></i><i></i></div>
      <div class="sc-msg" id="scMsg">ضع المستند داخل الإطار على سطح داكن، وثبّت الهاتف</div></div>${scStrip()}
      <div class="sc-bar"><label class="sc-side">${I('download',20)}<span>من الصور</span><input type="file" accept="image/*" id="scG" hidden multiple></label>
        <button class="sc-shot" id="scShot" aria-label="التقاط"></button>
        ${SC.pages.length?`<button class="sc-side" id="scFin">${I('check',20)}<span>حفظ (${SC.pages.length})</span></button>`:'<span class="sc-side"></span>'}</div>
      <input type="file" accept="image/*" capture="environment" id="scC" hidden>`;
    bindScCommon(w);
    $('#scG').onchange=async e=>{for(const f of e.target.files){const im=await loadImg(URL.createObjectURL(f));SC.raw=fitCanvas(im,2600);SC.quad=detectQuad(SC.raw);if(e.target.files.length>1){await scAddPage();}else{scStop();SC.step='adj';scStep();return;}}scStep();};
    $('#scC').onchange=async e=>{const f=e.target.files[0];if(!f)return;const im=await loadImg(URL.createObjectURL(f));SC.raw=fitCanvas(im,2600);SC.quad=detectQuad(SC.raw);SC.step='adj';scStep();};
    $('#scFin')&&($('#scFin').onclick=scFinish);
    try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw 0;
      if(!SC.stream)SC.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:2560},height:{ideal:1440}},audio:false});
      const v=$('#scV');v.srcObject=SC.stream;await v.play().catch(()=>{});
      $('#scShot').onclick=async()=>{const v=$('#scV');if(!v||!v.videoWidth)return;let c;
        try{const tr=SC.stream.getVideoTracks()[0];if(window.ImageCapture){const blob=await new ImageCapture(tr).takePhoto();c=fitCanvas(await loadImg(URL.createObjectURL(blob)),2600);}}catch(e){}
        if(!c){c=mkCanvas(v.videoWidth,v.videoHeight);c.getContext('2d').drawImage(v,0,0);}
        w.classList.add('flash');setTimeout(()=>w.classList.remove('flash'),180);SC.raw=c;SC.quad=detectQuad(c);scStop();SC.step='adj';scStep();};
    }catch(e){$('#scMsg').textContent='تعذّر تشغيل الكاميرا هنا؛ اضغط زر الالتقاط لفتح كاميرا الهاتف، أو اختر من الصور';$('#scV').style.display='none';
      $('#scShot').onclick=()=>$('#scC').click();}
    return;}
  if(SC.step==='adj'){
    w.innerHTML=`${scHead('تحديد حواف المستند')}<div class="sc-stage" id="scStage"><canvas id="scA"></canvas><svg id="scSvg"><polygon id="scPoly"/></svg>${[0,1,2,3].map(i=>`<span class="sc-hd" data-h="${i}"></span>`).join('')}</div>
      <div class="sc-msg2">اسحب الزوايا الأربع لتطابق حواف الورقة</div>
      <div class="sc-bar"><button class="sc-side" id="scRe">${I('refresh',20)}<span>إعادة التصوير</span></button><button class="sc-side" id="scRot">${I('undo',20)}<span>تدوير</span></button>
        <button class="sc-side" id="scAuto">${I('eye',20)}<span>كشف تلقائي</span></button><button class="btn btn-gold" id="scNext">${I('check',17)} متابعة</button></div>`;
    bindScCommon(w);const cv=$('#scA'),st=$('#scStage');
    const draw=()=>{const R=st.getBoundingClientRect(),s=Math.min(R.width/SC.raw.width,R.height/SC.raw.height);cv.width=Math.round(SC.raw.width*s);cv.height=Math.round(SC.raw.height*s);
      cv.getContext('2d').drawImage(SC.raw,0,0,cv.width,cv.height);SC.sc=s;const ox=(R.width-cv.width)/2,oy=(R.height-cv.height)/2;SC.off=[ox,oy];cv.style.left=ox+'px';cv.style.top=oy+'px';place();};
    const place=()=>{const [ox,oy]=SC.off,s=SC.sc;$$('.sc-hd',st).forEach((h,i)=>{h.style.left=(ox+SC.quad[i][0]*s)+'px';h.style.top=(oy+SC.quad[i][1]*s)+'px';});
      $('#scPoly').setAttribute('points',SC.quad.map(p=>(ox+p[0]*s)+','+(oy+p[1]*s)).join(' '));};
    requestAnimationFrame(draw);
    $$('.sc-hd',st).forEach(h=>{h.onpointerdown=e=>{e.preventDefault();h.setPointerCapture(e.pointerId);h.classList.add('on');const i=+h.dataset.h;
      h.onpointermove=ev=>{const R=st.getBoundingClientRect(),[ox,oy]=SC.off,s=SC.sc;SC.quad[i]=[Math.max(0,Math.min(SC.raw.width,(ev.clientX-R.left-ox)/s)),Math.max(0,Math.min(SC.raw.height,(ev.clientY-R.top-oy)/s))];place();};
      h.onpointerup=()=>{h.classList.remove('on');h.onpointermove=null;};};});
    $('#scRe').onclick=()=>{SC.step='cam';scStep();};
    $('#scRot').onclick=()=>{SC.raw=rotate90(SC.raw);SC.quad=detectQuad(SC.raw);draw();};
    $('#scAuto').onclick=()=>{SC.quad=detectQuad(SC.raw);place();toast('حُددت حواف المستند تلقائياً');};
    $('#scNext').onclick=()=>{$('#scNext').innerHTML='<span class="spin"></span>';setTimeout(()=>{SC.flat=warp(SC.raw,SC.quad);SC.step='enh';scStep();},30);};
    return;}
  if(SC.step==='enh'){
    w.innerHTML=`${scHead('تحسين الصورة')}<div class="sc-res"><img id="scR" alt="المعاينة"></div>
      <div class="sc-modes">${SCAN_MODES.map(([k,l])=>`<button class="${SC.mode===k?'on':''}" data-scm="${k}">${l}</button>`).join('')}</div>${scStrip()}
      <div class="sc-bar"><button class="sc-side" id="scBack">${I('undo',20)}<span>تعديل الحواف</span></button><button class="sc-side" id="scMore">${CAM_ICO}<span>صفحة أخرى</span></button>
        <button class="btn btn-gold" id="scSave">${I('check',17)} حفظ</button></div>`;
    bindScCommon(w);const show=()=>{SC.out=enhance(SC.flat,SC.mode);$('#scR').src=SC.out.toDataURL('image/jpeg',.9);};show();
    $$('[data-scm]').forEach(b=>b.onclick=()=>{SC.mode=b.dataset.scm;$$('[data-scm]').forEach(x=>x.classList.toggle('on',x===b));show();});
    $('#scBack').onclick=()=>{SC.step='adj';scStep();};
    $('#scMore').onclick=async()=>{await scAddPage();SC.step='cam';scStep();};
    $('#scSave').onclick=async()=>{await scAddPage();scFinish();};}}
function scStop(){if(SC&&SC.stream){SC.stream.getTracks().forEach(t=>t.stop());SC.stream=null;}}
async function scAddPage(){if(!SC.out){SC.flat=SC.flat||warp(SC.raw,SC.quad);SC.out=enhance(SC.flat,SC.mode);}
  const full=fitCanvas(SC.out,1240).toDataURL('image/jpeg',.78),prev=fitCanvas(SC.out,360).toDataURL('image/jpeg',.72);
  SC.pages.push({full,prev});SC.out=null;SC.flat=null;SC.raw=null;}
function scFinish(){const pages=SC.pages,cb=SC.onDone;scClose();if(!pages.length)return;
  const t=new Date(now()),stamp=t.getFullYear()+p2(t.getMonth()+1)+p2(t.getDate());
  cb(pages.map((p,i)=>({id:uid(),name:`مسح ضوئي ${stamp} — صفحة ${i+1}.jpg`,type:'img',scan:1,size:Math.round(p.full.length*.75),thumb:p.prev,full:p.full})));
  toast(pages.length===1?'أُضيفت صفحة ممسوحة ضوئياً':'أُضيفت '+pages.length+' صفحات ممسوحة ضوئياً');}
function bindScCommon(w){$('[data-scx]',w).onclick=()=>scClose();
  $$('[data-scdel]',w).forEach(b=>b.onclick=()=>{SC.pages.splice(+b.dataset.scdel,1);scStep();});}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&SC){e.stopImmediatePropagation();scClose();}},true);
/* ---------------- التشغيل ---------------- */
try{const th=localStorage.getItem('theme');if(th)document.documentElement.dataset.theme=th;}catch(e){}
window.addEventListener('storage',ev=>{if(ev.key===KEY&&ME){load();go(PAGE,true);}});
load();
try{const u=sessionStorage.getItem(SESSION);const x=Object.values(USERS).find(y=>y.u===u);if(x)ME=x;}catch(e){}
if(ME){PAGE=NAV()[0].id;renderShell();}else renderLogin();
