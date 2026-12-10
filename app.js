/* رصد — نسخة تجريبية للعرض فقط. كل البيانات تجريبية وتُحفظ في متصفحك (localStorage). */
'use strict';
const KEY = 'rasd_demo_v1', SESSION = 'rasd_demo_user', DAY = 86400000, LIMIT = 30;

const USERS = {
  amina: { id: 'amina', name: 'الأمينة الإدارية', title: 'إدخال العقود والتكوين', role: 'sec' },
  gm:    { id: 'gm',    name: 'المدير العام',      title: 'التهميش والإحالة',     role: 'gm' },
  fahs:  { id: 'fahs',  name: 'أ. نصرالدين سليمان', title: 'مدير إدارة فحص العقود', role: 'fahs' }
};
const DEMO_PW = '1234';
const DEPS = {
  fahs: { name: 'إدارة فحص العقود', mgr: 'أ. نصرالدين سليمان', lead: true },
  pay:  { name: 'إدارة مراجعة الدفعات', mgr: 'أ. ناصر دايرالليل' },
  exec: { name: 'إدارة متابعة تنفيذ المشروعات', mgr: 'أ. يوسف الشهوبي' }
};

/* ---------------- البيانات ---------------- */
let S, me = null, view = { page: 'home' }, form = null;

function uid() { return Math.random().toString(36).slice(2, 10); }
function now() { return Date.now() + (S ? S.dayOffset : 0) * DAY; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('تعذّر الحفظ في المتصفح'); } }

function seed() {
  const t = Date.now();
  const m = (name, ents) => ({ id: uid(), name, entities: ents.map(([en, projs]) => ({ id: uid(), name: en, projects: projs.map(p => ({ id: uid(), name: p })) })) });
  const ministries = [
    m('وزارة الصحة', [['جهاز تنفيذ مشروعات الصحة', ['صيانة مستشفى طرابلس المركزي', 'مركز صحي — سوق الجمعة']]]),
    m('وزارة المواصلات', [['مصلحة الطرق والجسور', ['إعادة رصف طريق الشط']]]),
    m('وزارة الإسكان والتعمير', [['جهاز الإسكان والمرافق', ['200 وحدة سكنية — تاجوراء']]])
  ];
  S = { v: 1, dayOffset: 0, seq: 3, ministries, contracts: [], notifs: [] };
  const [health, trans, housing] = ministries;
  const mk = (min, daysAgo, o) => Object.assign({
    id: uid(), ministryId: min.id, entityId: min.entities[0].id, createdAt: t - daysAgo * DAY, createdBy: 'amina', source: 'archive',
    owner: min.entities[0].name, addition: '', notes: '', annotation: '', referred: [], depNotes: {}, decision: null,
    payments: [], messages: [], log: [], addressed: false, a25: false, aExp: false
  }, o);
  const c1 = mk(trans, 32, { no: 'رصد-2026-0001', projectId: trans.entities[0].projects[0].id, number: 'ع/2026/091', value: 12300000, company: 'شركة الطرق الحديثة', location: 'طرابلس — طريق الشط', ref: 'م ط ج/4471', refDate: iso(t - 33 * DAY), status: 'study', referred: ['fahs', 'pay', 'exec'], annotation: 'يُحال للدراسة وإبداء الرأي، وتتولى فحص العقود إصدار القرار.' });
  const c2 = mk(health, 27, { no: 'رصد-2026-0002', projectId: health.entities[0].projects[0].id, number: 'ع/2026/118', value: 4850000, company: 'شركة البناء الحديث', location: 'طرابلس — شارع الزاوية', ref: 'ج ت ص/1290', refDate: iso(t - 28 * DAY), status: 'study', referred: ['fahs', 'pay', 'exec'], annotation: 'للدراسة العاجلة.',
    depNotes: { pay: { text: 'جدول الدفعات لا يتضمن نسبة الضمان المحتجزة. توصية: إضافة بند ضمان 5%.', by: DEPS.pay.mgr, at: t - 7 * DAY } } });
  const c3 = mk(housing, 12, { no: 'رصد-2026-0003', projectId: housing.entities[0].projects[0].id, number: 'ع/2026/140', value: 38600000, company: 'الشركة الوطنية للإنشاءات', location: 'تاجوراء', ref: 'ج إ م/7702', refDate: iso(t - 13 * DAY), status: 'approved', referred: ['fahs', 'exec'], annotation: 'يُحال لفحص العقود ومتابعة التنفيذ.',
    decision: { type: 'approve', notes: 'لا مانع من التعاقد وفق الشروط المرفقة.', by: 'fahs', at: t - 4 * DAY } });
  c3.payments.push({ id: uid(), n: 1, value: 970000, ref: 'ج إ م/7811', refDate: iso(t - 2 * DAY), at: t - 2 * DAY, by: 'amina', comments: [] });
  [c1, c2, c3].forEach(c => c.log.push({ at: c.createdAt, by: 'amina', text: 'أُضيف العقد وبدأ عدّاد المهلة' }));
  S.contracts = [c1, c2, c3];
  S.notifs.push({ id: uid(), to: 'gm', text: 'عقد جديد بانتظار تهميشك؟ أضِف عقداً من حساب الأمينة لتجربة المسار.', cid: null, at: t, read: false });
}

function load() {
  try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { S = null; }
  if (!S || S.v !== 1) { seed(); save(); }
}

/* ---------------- أدوات ---------------- */
const $ = s => document.querySelector(s);
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function iso(ms) { const d = new Date(ms); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
function dShort(ms) { const d = new Date(ms); return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
function dTime(ms) { const d = new Date(ms); let h = d.getHours(), ap = h < 12 ? 'ص' : 'م'; h = h % 12 || 12; return dShort(ms) + ' · ' + h + ':' + String(d.getMinutes()).padStart(2, '0') + ap; }
function money(v) { return Number(v || 0).toLocaleString('en-US') + ' د.ل'; }
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('show'), 2600); }
function uname(id) { return USERS[id] ? USERS[id].name : (id || ''); }

/* تفقيط المبالغ بالعربية */
const ONES = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
const TENS = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
const HUND = ['', 'مائة', 'مائتان', 'ثلاثمائة', 'أربعمائة', 'خمسمائة', 'ستمائة', 'سبعمائة', 'ثمانمائة', 'تسعمائة'];
function under1000(n) {
  const h = Math.floor(n / 100), r = n % 100, p = [];
  if (h) p.push(HUND[h]);
  if (r) p.push(r < 20 ? ONES[r] : (r % 10 ? ONES[r % 10] + ' و' + TENS[Math.floor(r / 10)] : TENS[Math.floor(r / 10)]));
  return p.join(' و');
}
function scaleWord(n, f) {
  if (n === 1) return f[0];
  if (n === 2) return f[1];
  const r = n % 100;
  if (n >= 3 && n <= 10) return under1000(n) + ' ' + f[2];
  if (n > 100 && r >= 3 && r <= 10) return under1000(n) + ' ' + f[2];
  if (r >= 11) return under1000(n) + ' ' + f[3];
  return under1000(n) + ' ' + f[0];
}
function tafqeet(v) {
  let n = Math.floor(Number(v) || 0);
  if (!n) return 'صفر دينار';
  if (n >= 1e12) return '';
  const F = [['مليار', 'ملياران', 'مليارات', 'مليار'], ['مليون', 'مليونان', 'ملايين', 'مليون'], ['ألف', 'ألفان', 'آلاف', 'ألف']];
  const parts = [], g = [Math.floor(n / 1e9), Math.floor(n / 1e6) % 1000, Math.floor(n / 1e3) % 1000, n % 1000];
  g.forEach((x, i) => { if (!x) return; parts.push(i < 3 ? scaleWord(x, F[i]) : under1000(x)); });
  return parts.join(' و') + ' دينار ليبي لا غير';
}

/* ---------------- المهلة ---------------- */
function timer(c) {
  const end = c.decision ? c.decision.at : now();
  const elapsed = Math.max(1, Math.floor((end - c.createdAt) / DAY) + 1);
  const left = LIMIT - elapsed;
  let cls = 'p-green';
  if (elapsed > LIMIT) cls = 'p-red'; else if (elapsed >= 26) cls = 'p-orange'; else if (elapsed >= 21) cls = 'p-yellow';
  const label = c.decision ? 'أُنجز في ' + elapsed + ' يوماً' : (elapsed > LIMIT ? 'منتهي · ' + elapsed : 'اليوم ' + elapsed);
  return { elapsed, left, cls, label, done: !!c.decision, deadline: c.createdAt + (LIMIT - 1) * DAY };
}

function notify(to, text, cid) { [].concat(to).forEach(u => S.notifs.push({ id: uid(), to: u, text, cid, at: now(), read: false })); }
function log(c, text) { c.log.push({ at: now(), by: me.id, text }); }

function checkDeadlines() {
  let changed = false;
  S.contracts.forEach(c => {
    if (c.decision) return;
    const t = timer(c), who = c.referred.includes('fahs') ? ['gm', 'fahs'] : ['gm'];
    if (t.elapsed >= 25 && !c.a25) { notify(who, 'تنبيه مهلة: العقد ' + c.no + ' وصل اليوم ' + t.elapsed + ' من 30', c.id); c.a25 = true; changed = true; }
    if (t.elapsed > LIMIT && !c.aExp) { notify(['gm', 'fahs', 'amina'], 'انتهت مهلة الـ30 يوماً للعقد ' + c.no + ' دون قرار', c.id); c.aExp = true; changed = true; }
  });
  if (changed) save();
}

/* ---------------- الصلاحيات ---------------- */
function visible(c) {
  if (me.role === 'fahs') return c.referred.includes('fahs');
  return true;
}
const STATUS = {
  gm: ['بانتظار تهميش المدير العام', 'p-blue'],
  study: ['قيد الدراسة', 'p-blue'],
  approved: ['موافق عليه', 'p-green'],
  rejected: ['مرفوض', 'p-red']
};
function names(c) {
  const m = S.ministries.find(x => x.id === c.ministryId) || { entities: [] };
  const e = m.entities.find(x => x.id === c.entityId) || { projects: [] };
  const p = e.projects.find(x => x.id === c.projectId) || {};
  return { m: m.name || '—', e: e.name || '—', p: p.name || '—' };
}

/* ---------------- العرض ---------------- */
function render() {
  if (!me) return renderLogin();
  checkDeadlines();
  const unread = S.notifs.filter(n => n.to === me.id && !n.read).length;
  const navs = [['home', 'الرئيسية'], ['list', 'العقود']];
  if (me.role === 'sec') navs.push(['new', '+ عقد جديد'], ['config', 'التكوين']);
  navs.push(['notifs', 'الإشعارات', unread]);
  $('#app').innerHTML = `
  <div class="banner">نسخة تجريبية — بيانات وهمية تُحفظ في هذا المتصفح فقط</div>
  <div class="layout">
    <nav class="side" aria-label="القائمة">
      <div class="brand"><div class="logo">ر</div><div><div style="color:#fff;font-weight:800;font-size:20px">رصد</div><div class="small" style="color:#9fb0c8">متابعة العقود والمشروعات</div></div></div>
      ${navs.map(([id, t, n]) => `<button class="nav ${view.page === id ? 'on' : ''}" data-go="${id}"><span>${t}</span>${n ? `<span class="cnt">${n}</span>` : ''}</button>`).join('')}
      <div class="me">
        <div style="color:#fff;font-weight:700">${esc(me.name)}</div><div style="color:#9fb0c8">${esc(me.title)}</div>
        <div class="row" style="margin-top:10px;gap:6px">
          <button class="btn sm" data-act="logout">خروج</button>
        </div>
        <div style="margin-top:14px;color:#9fb0c8">للتجربة — تقديم الوقت:</div>
        <div class="row" style="margin-top:6px;gap:6px">
          <button class="btn sm" data-act="day" data-n="1">+1 يوم</button>
          <button class="btn sm" data-act="day" data-n="5">+5 أيام</button>
          <button class="btn sm" data-act="reset">إعادة البيانات</button>
        </div>
        ${S.dayOffset ? `<div style="margin-top:6px;color:#f5ebd6">الوقت مقدَّم ${S.dayOffset} يوماً</div>` : ''}
      </div>
    </nav>
    <main class="main" id="main">${page()}</main>
  </div>`;
}

function page() {
  switch (view.page) {
    case 'list': return pageList(false);
    case 'new': return pageNew();
    case 'config': return pageConfig();
    case 'notifs': return pageNotifs();
    case 'contract': return pageContract();
    default: return pageList(true);
  }
}

function renderLogin() {
  $('#app').innerHTML = `
  <div class="login"><div class="card stack">
    <div class="row"><div class="logo">ر</div><div><h1 style="font-size:24px">رصد</h1><div class="muted small">منظومة متابعة العقود والمشروعات — نسخة تجريبية</div></div></div>
    <div class="muted small">اختر المستخدم ثم أدخل كلمة المرور التجريبية <b>${DEMO_PW}</b></div>
    <div class="stack" role="radiogroup" aria-label="المستخدم" style="gap:8px">
      ${Object.values(USERS).map(u => `<button type="button" class="acct" data-pick="${u.id}" aria-pressed="${form && form.login === u.id}" style="${form && form.login === u.id ? 'border-color:#0f6b62;background:#dcefeb' : ''}"><span><b>${esc(u.name)}</b><br><span class="small muted">${esc(u.title)}</span></span><span class="small muted" dir="ltr">${u.id}</span></button>`).join('')}
    </div>
    <label class="f">كلمة المرور<input id="pw" type="password" autocomplete="current-password" inputmode="numeric"></label>
    <button class="btn pri" data-act="login">دخول</button>
  </div></div>`;
  const pw = $('#pw'); if (pw) pw.addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
}

function pageList(home) {
  const list = S.contracts.filter(visible).sort((a, b) => {
    const da = a.decision ? 1 : 0, db = b.decision ? 1 : 0;
    return da - db || timer(b).elapsed - timer(a).elapsed;
  });
  const open = list.filter(c => !c.decision);
  const k = {
    gm: list.filter(c => c.status === 'gm').length,
    study: list.filter(c => c.status === 'study').length,
    near: open.filter(c => { const e = timer(c).elapsed; return e >= 26 && e <= LIMIT; }).length,
    exp: open.filter(c => timer(c).elapsed > LIMIT).length,
    ok: list.filter(c => c.status === 'approved').length
  };
  const greet = me.role === 'gm' ? 'السيد المدير العام' : me.name;
  const mine = me.role === 'gm' ? k.gm : me.role === 'fahs' ? k.study : 0;
  return `
  <div class="top"><div><h1 style="font-size:26px">${home ? 'مرحباً، ' + esc(greet) : 'العقود'}</h1>
    <div class="muted">${dShort(now())}${mine ? ' · لديك ' + mine + ' عقود تحتاج إجراءك' : ''}</div></div>
    ${me.role === 'sec' ? '<button class="btn pri" data-go="new">+ عقد جديد</button>' : ''}</div>
  ${home ? `<div class="kpis">
    <div class="kpi"><span class="muted small">بانتظار التهميش</span><b>${k.gm}</b></div>
    <div class="kpi"><span class="muted small">قيد الدراسة</span><b>${k.study}</b></div>
    <div class="kpi" style="border-color:#f3c99a"><span class="small" style="color:#9a3d0a">قاربت (26–30)</span><b style="color:#c2410c">${k.near}</b></div>
    <div class="kpi" style="border-color:#efb4b6"><span class="small" style="color:#9b1c22">منتهية المهلة</span><b style="color:#c0262d">${k.exp}</b></div>
    <div class="kpi"><span class="muted small">موافق عليها</span><b>${k.ok}</b></div>
  </div>` : ''}
  <div class="card" style="padding:0;overflow:hidden">
    <div class="row" style="justify-content:space-between;padding:14px 18px"><h2 style="font-size:18px">العقود — مرتبة حسب المهلة</h2>
      <div class="row small" style="gap:6px"><span class="pill p-green">1–20</span><span class="pill p-yellow">21–25</span><span class="pill p-orange">26–30</span><span class="pill p-red">منتهي</span></div></div>
    ${list.length ? `<div class="scroll"><table class="table"><thead><tr><th>المهلة</th><th>المشروع / الجهة</th><th>القيمة</th><th>الإشاري</th><th>الحالة</th></tr></thead><tbody>
    ${list.map(c => { const n = names(c), t = timer(c), s = STATUS[c.status];
      return `<tr class="click" data-open="${c.id}" tabindex="0"><td><span class="pill ${t.cls}">${t.label}</span></td>
      <td><b>${esc(n.p)}</b><div class="small muted">${esc(n.m)} › ${esc(n.e)} · ${esc(c.no)}</div></td>
      <td><b>${money(c.value)}</b></td><td class="small muted">${esc(c.ref)}</td><td><span class="pill ${s[1]}">${s[0]}</span></td></tr>`; }).join('')}
    </tbody></table></div>` : '<div class="empty">لا توجد عقود</div>'}
  </div>`;
}

/* ---------- إضافة عقد ---------- */
function pageNew() {
  if (me.role !== 'sec') return '<div class="empty">هذه الصفحة للأمينة الإدارية</div>';
  if (!form || !form.nc) form = { nc: true, m: S.ministries[0]?.id || '', e: '', p: '' };
  const m = S.ministries.find(x => x.id === form.m);
  const ents = m ? m.entities : [];
  if (!ents.find(x => x.id === form.e)) form.e = ents[0]?.id || '';
  const e = ents.find(x => x.id === form.e);
  const projs = e ? e.projects : [];
  if (form.p !== '__new' && !projs.find(x => x.id === form.p)) form.p = projs[0]?.id || '__new';
  const v = k => esc(form[k] || '');
  const r = '<span class="req">*</span>';
  return `
  <div class="top"><div><h1 style="font-size:24px">إضافة مشروع / عقد جديد</h1><div class="muted">يبدأ عدّاد المهلة (30 يوماً) لحظة الحفظ</div></div></div>
  <div class="twocol"><div class="a stack">
    <section class="card stack"><h2 style="font-size:17px">1. الجهة والمشروع</h2>
      <div class="grid">
        <label class="f"><span>الوزارة ${r}</span><select data-f="m">${S.ministries.map(x => `<option value="${x.id}" ${x.id === form.m ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>
        <label class="f"><span>الجهة ${r}</span><select data-f="e">${ents.map(x => `<option value="${x.id}" ${x.id === form.e ? 'selected' : ''}>${esc(x.name)}</option>`).join('') || '<option value="">— أضف جهة من التكوين —</option>'}</select></label>
        <label class="f"><span>المشروع ${r}</span><select data-f="p">${projs.map(x => `<option value="${x.id}" ${x.id === form.p ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}<option value="__new" ${form.p === '__new' ? 'selected' : ''}>+ مشروع جديد…</option></select></label>
      </div>
      ${form.p === '__new' ? `<label class="f"><span>اسم المشروع الجديد ${r}</span><input data-f="pname" value="${v('pname')}"></label>` : ''}
    </section>
    <section class="card stack"><h2 style="font-size:17px">2. بيانات العقد</h2>
      <div class="grid">
        <label class="f"><span>رقم العقد ${r}</span><input data-f="number" value="${v('number')}"></label>
        <label class="f"><span>قيمة العقد (د.ل) ${r}</span><input data-f="value" inputmode="numeric" value="${v('value')}"></label>
        <label class="f"><span>الشركة المنفذة ${r}</span><input data-f="company" value="${v('company')}"></label>
        <label class="f">الجهة المالكة<input data-f="owner" value="${v('owner')}"></label>
        <label class="f">الموقع<input data-f="location" value="${v('location')}"></label>
        <label class="f">الإضافة<input data-f="addition" value="${v('addition')}" placeholder="يُحدَّد لاحقاً"></label>
      </div>
      <div class="small muted" id="valWords">${form.value ? esc(tafqeet(String(form.value).replace(/[^\d]/g, ''))) : ''}</div>
      <label class="f">ملاحظات<textarea data-f="notes">${v('notes')}</textarea></label>
    </section>
    <section class="card stack"><h2 style="font-size:17px">3. المرجع</h2>
      <div class="grid">
        <label class="f"><span>الرقم الإشاري للجهة ${r}</span><input data-f="ref" value="${v('ref')}"></label>
        <label class="f"><span>تاريخ وصول الكتاب ${r}</span><input type="date" data-f="refDate" value="${v('refDate') || iso(now())}"></label>
      </div>
      <div class="small muted">رفع صورة العقد متاح في النسخة النهائية (تُحفظ مشفرة على الخادم).</div>
    </section>
  </div>
  <aside class="b stack">
    <div class="card stack" style="gap:8px"><div class="muted small" style="font-weight:700">معاينة المهلة</div>
      <div class="row" style="align-items:baseline;gap:8px"><span style="font-size:42px;font-weight:800;color:#15803d">30</span><span>يوماً متبقية</span></div>
      <div class="small muted">تبدأ ${dShort(now())} · تنتهي ${dShort(now() + (LIMIT - 1) * DAY)}</div></div>
    <div class="card small">بعد الحفظ يُرسَل إشعار إلى <b>المدير العام</b> للتهميش والإحالة.</div>
    <button class="btn pri" data-act="saveContract" style="min-height:50px">حفظ وتحويل للمدير العام</button>
    <button class="btn" data-go="home">إلغاء</button>
  </aside></div>`;
}

function saveContract() {
  const need = ['number', 'value', 'company', 'ref'];
  const miss = need.filter(k => !String(form[k] || '').trim());
  if (!form.m || !form.e) return toast('اختر الوزارة والجهة');
  if (form.p === '__new' && !String(form.pname || '').trim()) return toast('اكتب اسم المشروع الجديد');
  if (miss.length) return toast('أكمل الحقول الإجبارية (*)');
  const val = Number(String(form.value).replace(/[^\d.]/g, ''));
  if (!val) return toast('قيمة العقد غير صحيحة');
  const ent = S.ministries.find(x => x.id === form.m).entities.find(x => x.id === form.e);
  let pid = form.p;
  if (pid === '__new') { pid = uid(); ent.projects.push({ id: pid, name: form.pname.trim() }); }
  S.seq += 1;
  const c = { id: uid(), no: 'رصد-' + new Date(now()).getFullYear() + '-' + String(S.seq).padStart(4, '0'),
    ministryId: form.m, entityId: form.e, projectId: pid, number: form.number.trim(), value: val, company: form.company.trim(),
    owner: (form.owner || ent.name).trim(), location: (form.location || '').trim(), addition: (form.addition || '').trim(), notes: (form.notes || '').trim(),
    ref: form.ref.trim(), refDate: form.refDate || iso(now()), createdAt: now(), createdBy: me.id, source: 'archive', status: 'gm',
    annotation: '', referred: [], depNotes: {}, decision: null, payments: [], messages: [], log: [], addressed: false, a25: false, aExp: false };
  S.contracts.push(c);
  log(c, 'أُضيف العقد وبدأ عدّاد المهلة، وحُوِّل إلى المدير العام');
  notify('gm', 'عقد جديد بانتظار تهميشك: ' + names(c).p + ' (' + c.no + ')', c.id);
  save(); form = null; toast('تم الحفظ والتحويل للمدير العام');
  go('contract', c.id);
}

/* ---------- التكوين ---------- */
function pageConfig() {
  if (me.role !== 'sec') return '<div class="empty">التكوين للأمينة الإدارية</div>';
  return `<div class="top"><div><h1 style="font-size:24px">التكوين — الوزارات والجهات والمشاريع</h1><div class="muted">وزارة › جهة › مشروع</div></div>
    <button class="btn pri" data-act="addMin">+ وزارة</button></div>
  <div class="stack">${S.ministries.map(m => `<section class="card stack" style="gap:10px">
    <div class="row" style="justify-content:space-between"><h2 style="font-size:18px">${esc(m.name)}</h2><button class="btn sm" data-act="addEnt" data-m="${m.id}">+ جهة</button></div>
    ${m.entities.map(e => `<div class="dep"><div class="row" style="justify-content:space-between"><b>${esc(e.name)}</b><button class="btn sm" data-act="addProj" data-m="${m.id}" data-e="${e.id}">+ مشروع</button></div>
      <ul class="tree small" style="margin:0;padding-inline-start:20px">${e.projects.map(p => `<li>${esc(p.name)}</li>`).join('') || '<li class="muted">لا توجد مشاريع</li>'}</ul></div>`).join('') || '<div class="muted small">لا توجد جهات</div>'}
  </section>`).join('')}</div>`;
}

function askName(title, cb) {
  modal(`<h2 style="font-size:19px">${esc(title)}</h2><label class="f">الاسم<input id="mName"></label>
    <div class="row"><button class="btn pri" id="mOk">حفظ</button><button class="btn" data-act="close">إلغاء</button></div>`);
  const i = $('#mName'); i.focus();
  const ok = () => { const v = i.value.trim(); if (!v) return toast('اكتب الاسم'); cb(v); closeModal(); save(); render(); toast('تمت الإضافة'); };
  $('#mOk').onclick = ok; i.onkeydown = e => { if (e.key === 'Enter') ok(); };
}

/* ---------- الإشعارات ---------- */
function pageNotifs() {
  const list = S.notifs.filter(n => n.to === me.id).sort((a, b) => b.at - a.at);
  return `<div class="top"><h1 style="font-size:24px">الإشعارات</h1>${list.some(n => !n.read) ? '<button class="btn" data-act="readAll">تعليم الكل كمقروء</button>' : ''}</div>
  <div class="card">${list.length ? list.map(n => `<div class="notif ${n.read ? '' : 'unread'}" data-notif="${n.id}" tabindex="0">
    <span class="pill ${n.read ? 'p-gray' : 'p-blue'}" style="height:fit-content">${n.read ? 'مقروء' : 'جديد'}</span>
    <div><b>${esc(n.text)}</b><div class="small muted">${dTime(n.at)}</div></div></div>`).join('') : '<div class="empty">لا توجد إشعارات</div>'}</div>`;
}

/* ---------- ملف العقد ---------- */
function pageContract() {
  const c = S.contracts.find(x => x.id === view.id);
  if (!c || !visible(c)) return '<div class="empty">العقد غير موجود أو ليس لديك صلاحية عرضه</div>';
  const n = names(c), t = timer(c), s = STATUS[c.status];
  const tab = view.tab || 'study';
  const ring = Math.min(1, t.elapsed / LIMIT) * 170;
  const col = { 'p-green': ['#dcf3e3', '#15803d', '#0f5f2c'], 'p-yellow': ['#fdf0d8', '#b45309', '#8a4107'], 'p-orange': ['#ffedd5', '#c2410c', '#9a3d0a'], 'p-red': ['#fbe3e3', '#c0262d', '#9b1c22'] }[t.cls];
  const st = (k) => ({ add: 'done', gm: c.status === 'gm' ? 'now' : 'done', study: c.status === 'gm' ? '' : c.status === 'study' ? 'now' : 'done',
    dec: c.status === 'approved' ? 'done' : c.status === 'rejected' ? 'bad' : '', pay: c.payments.length ? 'done' : c.status === 'approved' ? 'now' : '' })[k];
  const step = (k, i, label, sub) => `<div class="step"><span class="dot ${st(k)}">${st(k) === 'done' ? '✓' : st(k) === 'bad' ? '✕' : i}</span><b style="font-weight:${st(k) === 'now' ? 800 : 500}">${label}</b><span class="small muted">${sub}</span></div>`;
  const leftTxt = t.done ? t.label : t.left > 1 ? 'بقي ' + t.left + ' يوماً' : t.left === 1 ? 'بقي يوم واحد' : t.left === 0 ? 'اليوم آخر يوم' : 'متأخر ' + (-t.left) + ' يوماً';
  return `
  <button class="btn sm" data-go="list" style="margin-bottom:12px">› العودة للعقود</button>
  <header class="card row" style="justify-content:space-between;gap:18px;margin-bottom:14px">
    <div class="stack" style="gap:6px;min-width:0">
      <div class="small muted">${esc(n.m)} › ${esc(n.e)}</div>
      <h1 style="font-size:24px">${esc(n.p)}</h1>
      <div class="row" style="gap:6px"><span class="pill ${s[1]}">${s[0]}</span><span class="pill p-gray">${esc(c.no)}</span><span class="pill p-gray">المصدر: المحفوظات · ${esc(uname(c.createdBy))}</span></div>
    </div>
    <div class="timer" style="background:${col[0]}">
      <svg width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="مضى ${t.elapsed} يوماً من 30"><circle cx="32" cy="32" r="27" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="7"/><circle cx="32" cy="32" r="27" fill="none" stroke="${col[1]}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${ring} 170" transform="rotate(-90 32 32)"/><text x="32" y="38" text-anchor="middle" font-size="18" font-weight="800" fill="${col[2]}">${t.elapsed}</text></svg>
      <div><div style="font-weight:800;font-size:18px;color:${col[2]}">${leftTxt}</div><div class="small" style="color:${col[2]}">أُضيف ${dShort(c.createdAt)} · المهلة حتى ${dShort(t.deadline)}</div></div>
    </div>
  </header>
  <section class="card steps" style="margin-bottom:14px" aria-label="مسار العقد">
    ${step('add', 1, 'الإضافة', dShort(c.createdAt))}${step('gm', 2, 'تهميش المدير العام', c.status === 'gm' ? 'بانتظار' : 'تم')}
    ${step('study', 3, 'دراسة الإدارات', c.referred.length ? c.referred.length + ' إدارات' : '—')}${step('dec', 4, 'قرار فحص العقود', c.decision ? (c.decision.type === 'approve' ? 'موافقة' : 'رفض') : 'بانتظار')}
    ${step('pay', 5, 'الدفعات', c.payments.length + ' دفعة')}
  </section>
  <div class="twocol"><div class="a stack">
    <div class="tabs" role="tablist">${[['study', 'الدراسة والقرار'], ['pay', 'الدفعات (' + c.payments.length + ')'], ['chat', 'المحادثة (' + c.messages.length + ')'], ['log', 'سجل التدقيق']].map(([k, l]) => `<button class="tab ${tab === k ? 'on' : ''}" role="tab" aria-selected="${tab === k}" data-tab="${k}">${l}</button>`).join('')}</div>
    ${tab === 'study' ? tabStudy(c) : tab === 'pay' ? tabPay(c) : tab === 'chat' ? tabChat(c) : tabLog(c)}
  </div>
  <aside class="b stack">
    <section class="card kv">
      <div><div class="k">رقم العقد</div><div class="v">${esc(c.number)}</div></div>
      <div><div class="k">القيمة</div><div class="v">${money(c.value)}</div></div>
      <div style="grid-column:1/-1"><div class="k">بالحروف</div><div class="small">${esc(tafqeet(c.value))}</div></div>
      <div><div class="k">الشركة المنفذة</div><div class="v">${esc(c.company)}</div></div>
      <div><div class="k">الجهة المالكة</div><div class="v">${esc(c.owner)}</div></div>
      <div><div class="k">الإشاري</div><div class="v">${esc(c.ref)}</div></div>
      <div><div class="k">تاريخ الوصول</div><div class="v">${esc(c.refDate)}</div></div>
      <div><div class="k">الموقع</div><div class="v">${esc(c.location || '—')}</div></div>
      <div><div class="k">الإضافة</div><div class="v">${esc(c.addition || '—')}</div></div>
      ${c.notes ? `<div style="grid-column:1/-1"><div class="k">ملاحظات</div><div class="small">${esc(c.notes)}</div></div>` : ''}
    </section>
  </aside></div>`;
}

function tabStudy(c) {
  let h = '';
  if (c.status === 'gm') {
    if (me.role === 'gm') {
      h += `<section class="card stack"><h2 style="font-size:18px">التهميش والإحالة</h2>
        <label class="f">نص التهميش<textarea id="annot" placeholder="مثال: يُحال للدراسة وإبداء الرأي…">يُحال إلى الإدارات المختصة للدراسة وإبداء الرأي، على أن تتولى إدارة فحص العقود رئاسة الدراسة وإصدار القرار.</textarea></label>
        <div class="small muted" style="font-weight:700">الإدارات المحال إليها</div>
        ${Object.entries(DEPS).map(([k, d]) => `<label class="chk"><input type="checkbox" class="dep-chk" value="${k}" checked ${d.lead ? 'disabled' : ''}><span><b>${d.name}</b> · ${d.mgr}${d.lead ? ' <span class="pill p-blue">ترأس الدراسة — إلزامية</span>' : ''}</span></label>`).join('')}
        <button class="btn navy" data-act="refer">تهميش وإحالة</button></section>`;
    } else h += `<section class="card empty">العقد بانتظار تهميش المدير العام وإحالته.</section>`;
    return h;
  }
  h += `<div class="note"><b>تهميش المدير العام:</b> ${esc(c.annotation || '—')}</div>`;
  h += c.referred.map(k => {
    const d = DEPS[k];
    if (k === 'fahs') {
      const dec = c.decision;
      return `<div class="dep lead"><div class="row" style="justify-content:space-between"><b>${d.name} · ${d.mgr}</b>
        <span class="pill ${dec ? (dec.type === 'approve' ? 'p-green' : 'p-red') : 'p-blue'}">${dec ? (dec.type === 'approve' ? 'موافقة' : 'رفض') + ' · ' + dShort(dec.at) : 'ترأس الدراسة · لم يصدر القرار'}</span></div>
        ${dec ? `<div class="small"><b>${dec.type === 'approve' ? 'الملاحظات' : 'سبب الرفض'}:</b> ${esc(dec.notes)}</div>` :
        me.role === 'fahs' ? `<label class="f">الملاحظات / سبب الرفض<textarea id="decNotes" placeholder="الملاحظات والتوصيات… (سبب الرفض إجباري)"></textarea></label>
          <div class="row"><button class="btn ok" data-act="decide" data-t="approve">موافقة</button><button class="btn bad" data-act="decide" data-t="reject">رفض</button></div>` : ''}
      </div>`;
    }
    const dn = c.depNotes[k];
    return `<div class="dep"><div class="row" style="justify-content:space-between"><b>${d.name} · ${d.mgr}</b><span class="pill ${dn ? 'p-green' : 'p-gray'}">${dn ? 'ردّت · ' + dShort(dn.at) : 'بانتظار الرد'}</span></div>
      ${dn ? `<div class="small">${esc(dn.text)}</div>` : '<div class="small muted">لا يوجد حساب لهذه الإدارة في النسخة التجريبية.</div>'}</div>`;
  }).join('');
  if (c.status === 'rejected') {
    h += `<section class="card stack" style="gap:8px"><b>بعد الرفض</b>
      ${c.addressed ? '<div class="pill p-green" style="width:fit-content">تمت مخاطبة الجهة</div>' :
        me.role === 'gm' ? '<div class="small muted">المطلوب: مخاطبة الجهة بسبب الرفض.</div><button class="btn navy" data-act="addressed">تسجيل: تمت مخاطبة الجهة</button>' : '<div class="small muted">بانتظار مخاطبة المدير العام للجهة.</div>'}</section>`;
  }
  return `<section class="card stack">${h}</section>`;
}

function tabPay(c) {
  if (c.status !== 'approved') return '<section class="card empty">الدفعات تُفتح بعد موافقة إدارة فحص العقود.</section>';
  const paid = c.payments.reduce((a, p) => a + p.value, 0);
  return `<section class="card stack">
    <div class="row" style="justify-content:space-between"><h2 style="font-size:18px">الدفعات (المستخلصات)</h2>${me.role === 'sec' ? '<button class="btn pri" data-act="addPay">+ دفعة جديدة</button>' : ''}</div>
    <div class="row small"><span>المصروف: <b>${money(paid)}</b> من ${money(c.value)} (${Math.round(paid / c.value * 100)}%)</span><span>المتبقي: <b>${money(c.value - paid)}</b></span></div>
    ${c.payments.map(p => `<div class="dep"><div class="row" style="justify-content:space-between"><b>الدفعة رقم ${p.n}</b><b>${money(p.value)}</b></div>
      <div class="small">${esc(tafqeet(p.value))}</div>
      <div class="small muted">الإشاري: ${esc(p.ref)} · وصلت ${esc(p.refDate)} · أدخلتها ${esc(uname(p.by))}</div>
      ${p.comments.map(m => `<div class="msg small"><b>${esc(uname(m.by))}:</b> ${esc(m.text)}</div>`).join('')}
      ${me.role !== 'sec' ? `<div class="row" style="gap:8px"><input class="payc" data-p="${p.id}" placeholder="ملاحظة على الدفعة…" style="flex:1"><button class="btn sm" data-act="payNote" data-p="${p.id}">إضافة</button></div>` : ''}
    </div>`).join('') || '<div class="empty">لا توجد دفعات بعد</div>'}
  </section>`;
}

function tabChat(c) {
  return `<section class="card stack">
    ${c.messages.map(m => `<div class="msg ${m.by === me.id ? 'mine' : ''}"><b>${esc(uname(m.by))}:</b> ${esc(m.text)}<div class="small muted">${dTime(m.at)}</div></div>`).join('') || '<div class="muted small">لا توجد رسائل بعد</div>'}
    <label class="f">رسالة جديدة<textarea id="chatText"></textarea></label>
    <button class="btn pri" data-act="send" style="width:fit-content">إرسال</button></section>`;
}

function tabLog(c) {
  return `<section class="card stack small" style="gap:6px">${c.log.slice().reverse().map(l => `<div><span class="muted">${dTime(l.at)}</span> · <b>${esc(uname(l.by))}</b> · ${esc(l.text)}</div>`).join('')}
  <div class="muted" style="margin-top:8px">في النسخة النهائية: السجل لا يُحذف ولا يُعدَّل، ويحفظ عنوان الجهاز (IP).</div></section>`;
}

/* ---------------- الأحداث ---------------- */
function go(p, id) { view = { page: p, id }; if (p !== 'new') form = null; render(); window.scrollTo(0, 0); }
function cur() { return S.contracts.find(x => x.id === view.id); }

function modal(html) { $('#modal').innerHTML = `<div class="modal-bg" data-bg="1"><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`; }
function closeModal() { $('#modal').innerHTML = ''; }

function doLogin() {
  if (!form || !form.login) return toast('اختر المستخدم');
  if ($('#pw').value !== DEMO_PW) return toast('كلمة المرور غير صحيحة');
  me = USERS[form.login]; form = null;
  try { sessionStorage.setItem(SESSION, me.id); } catch (e) {}
  view = { page: 'home' }; render();
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-go],[data-act],[data-open],[data-tab],[data-pick],[data-notif],[data-bg]');
  if (!el) return;
  if (el.dataset.bg && e.target === el) return closeModal();
  if (el.dataset.pick) { form = { login: el.dataset.pick }; renderLogin(); $('#pw').focus(); return; }
  if (el.dataset.go) return go(el.dataset.go);
  if (el.dataset.open) return go('contract', el.dataset.open);
  if (el.dataset.tab) { view.tab = el.dataset.tab; return render(); }
  if (el.dataset.notif) {
    const n = S.notifs.find(x => x.id === el.dataset.notif); n.read = true; save();
    return n.cid ? go('contract', n.cid) : render();
  }
  const a = el.dataset.act, c = cur();
  switch (a) {
    case 'login': return doLogin();
    case 'logout': me = null; form = null; try { sessionStorage.removeItem(SESSION); } catch (x) {} return render();
    case 'close': return closeModal();
    case 'day': S.dayOffset += Number(el.dataset.n); save(); toast('تم تقديم الوقت ' + el.dataset.n + ' يوم'); return render();
    case 'reset':
      modal(`<h2 style="font-size:19px">إعادة البيانات التجريبية؟</h2><div>سيتم مسح كل ما أدخلته في هذا المتصفح والرجوع للبيانات الأولى.</div>
        <div class="row"><button class="btn bad" data-act="doReset">إعادة</button><button class="btn" data-act="close">إلغاء</button></div>`); return;
    case 'doReset': closeModal(); seed(); save(); view = { page: 'home' }; toast('تمت إعادة البيانات'); return render();
    case 'saveContract': return saveContract();
    case 'addMin': return askName('وزارة جديدة', v => S.ministries.push({ id: uid(), name: v, entities: [] }));
    case 'addEnt': { const m = S.ministries.find(x => x.id === el.dataset.m); return askName('جهة جديدة تحت ' + m.name, v => m.entities.push({ id: uid(), name: v, projects: [] })); }
    case 'addProj': { const en = S.ministries.find(x => x.id === el.dataset.m).entities.find(x => x.id === el.dataset.e); return askName('مشروع جديد تحت ' + en.name, v => en.projects.push({ id: uid(), name: v })); }
    case 'readAll': S.notifs.forEach(n => { if (n.to === me.id) n.read = true; }); save(); return render();
    case 'refer': {
      const deps = ['fahs', ...[...document.querySelectorAll('.dep-chk:checked')].map(x => x.value).filter(x => x !== 'fahs')];
      const txt = $('#annot').value.trim();
      if (!txt) return toast('اكتب نص التهميش');
      c.annotation = txt; c.referred = deps; c.status = 'study';
      log(c, 'تهميش وإحالة إلى: ' + deps.map(d => DEPS[d].name).join('، '));
      notify('fahs', 'أُحيل إليكم عقد للدراسة وإصدار القرار: ' + names(c).p + ' (' + c.no + ')', c.id);
      notify('amina', 'هَمَّش المدير العام العقد ' + c.no + ' وأحاله للإدارات', c.id);
      save(); toast('تمت الإحالة'); return render();
    }
    case 'decide': {
      const t = el.dataset.t, notes = $('#decNotes').value.trim();
      if (t === 'reject' && !notes) return toast('سبب الرفض إجباري');
      const go2 = () => {
        c.decision = { type: t, notes: notes || 'بدون ملاحظات', by: me.id, at: now() }; c.status = t === 'approve' ? 'approved' : 'rejected';
        log(c, (t === 'approve' ? 'موافقة' : 'رفض') + ' إدارة فحص العقود');
        notify(['gm', 'amina'], (t === 'approve' ? 'وافقت' : 'رفضت') + ' إدارة فحص العقود على العقد ' + c.no + (t === 'reject' ? ' — مطلوب مخاطبة الجهة' : ''), c.id);
        save(); closeModal(); toast(t === 'approve' ? 'تم تسجيل الموافقة' : 'تم تسجيل الرفض'); render();
      };
      modal(`<h2 style="font-size:19px">تأكيد ${t === 'approve' ? 'الموافقة' : 'الرفض'}</h2><div>${t === 'approve' ? 'ستُفتح الدفعات بعد الموافقة ويُشعَر المدير العام.' : 'سيُشعَر المدير العام لمخاطبة الجهة بسبب الرفض.'}</div>
        <div class="row"><button class="btn ${t === 'approve' ? 'ok' : 'bad'}" id="mOk">تأكيد</button><button class="btn" data-act="close">إلغاء</button></div>`);
      $('#mOk').onclick = go2; return;
    }
    case 'addressed': c.addressed = true; log(c, 'سُجِّلت مخاطبة الجهة بسبب الرفض'); save(); toast('تم التسجيل'); return render();
    case 'send': {
      const t = $('#chatText').value.trim(); if (!t) return toast('اكتب الرسالة');
      c.messages.push({ by: me.id, text: t, at: now() }); log(c, 'رسالة في المحادثة');
      notify(Object.keys(USERS).filter(u => u !== me.id && (u !== 'fahs' || c.referred.includes('fahs'))), 'رسالة جديدة من ' + me.name + ' على العقد ' + c.no, c.id);
      save(); return render();
    }
    case 'addPay': {
      const n = c.payments.length + 1;
      modal(`<h2 style="font-size:19px">الدفعة رقم ${n}</h2>
        <label class="f"><span>قيمة الدفعة (د.ل) <span class="req">*</span></span><input id="pV" inputmode="numeric"></label>
        <div class="small muted" id="pW">—</div>
        <label class="f"><span>الرقم الإشاري <span class="req">*</span></span><input id="pR"></label>
        <label class="f"><span>تاريخ الوصول <span class="req">*</span></span><input id="pD" type="date" value="${iso(now())}"></label>
        <div class="row"><button class="btn pri" id="mOk">حفظ وإشعار الإدارات</button><button class="btn" data-act="close">إلغاء</button></div>`);
      $('#pV').oninput = e => { const v = e.target.value.replace(/[^\d]/g, ''); $('#pW').textContent = v ? tafqeet(v) : '—'; };
      $('#mOk').onclick = () => {
        const v = Number($('#pV').value.replace(/[^\d]/g, '')), r = $('#pR').value.trim();
        if (!v || !r) return toast('أدخل القيمة والإشاري');
        const paid = c.payments.reduce((x, p) => x + p.value, 0);
        if (paid + v > c.value) return toast('مجموع الدفعات يتجاوز قيمة العقد');
        c.payments.push({ id: uid(), n, value: v, ref: r, refDate: $('#pD').value, at: now(), by: me.id, comments: [] });
        log(c, 'إدخال الدفعة رقم ' + n + ' بقيمة ' + money(v));
        notify(['gm', 'fahs'], 'دفعة جديدة رقم ' + n + ' (' + money(v) + ') على العقد ' + c.no, c.id);
        save(); closeModal(); toast('تم حفظ الدفعة وإشعار الإدارات'); render();
      };
      $('#pV').focus(); return;
    }
    case 'payNote': {
      const inp = document.querySelector('.payc[data-p="' + el.dataset.p + '"]'), t = inp.value.trim(); if (!t) return toast('اكتب الملاحظة');
      const p = c.payments.find(x => x.id === el.dataset.p); p.comments.push({ by: me.id, text: t, at: now() });
      log(c, 'ملاحظة على الدفعة رقم ' + p.n); notify('amina', me.name + ' أضاف ملاحظة على الدفعة رقم ' + p.n + ' — ' + c.no, c.id);
      save(); return render();
    }
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#modal').innerHTML) closeModal();
  if (e.key === 'Enter' && e.target.matches('[data-open],[data-notif]')) e.target.click();
});
document.addEventListener('input', e => {
  const f = e.target.dataset && e.target.dataset.f; if (!f || !form) return;
  form[f] = e.target.value;
  if (f === 'value') { const w = $('#valWords'); const d = e.target.value.replace(/[^\d]/g, ''); if (w) w.textContent = d ? tafqeet(d) : ''; }
});
document.addEventListener('change', e => {
  const f = e.target.dataset && e.target.dataset.f; if (!f || !form) return;
  form[f] = e.target.value;
  if (f === 'm' || f === 'e' || f === 'p') { if (f === 'm') { form.e = ''; form.p = ''; } if (f === 'e') form.p = ''; render(); }
});
window.addEventListener('storage', ev => { if (ev.key === KEY) { load(); if (me) render(); } });

load();
try { const u = sessionStorage.getItem(SESSION); if (u && USERS[u]) me = USERS[u]; } catch (e) {}
render();
