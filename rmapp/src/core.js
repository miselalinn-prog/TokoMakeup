/* Inti aplikasi: state, router, aksi, komponen bersama */
const S = DB.load();
let U = {};               // state sementara per layar
const timers = [];
const ACT = {};           // aksi klik: data-act="nama"
const INP = {};           // aksi input/change: data-in="nama"
const ROUTES = [];
const route = (pat, fn, opt = {}) => ROUTES.push({ re: new RegExp('^' + pat.replace(/:(\w+)/g, '([^/]+)') + '$'), keys: (pat.match(/:(\w+)/g) || []).map(k => k.slice(1)), fn, opt });
const go = h => { if (location.hash === h) render(); else location.hash = h; };
const back = fb => { if (history.length > 1 && U._from !== 'direct') history.back(); else go(fb || '#/home'); };
const me = () => S.users.find(u => u.id === S.session);
const P = id => S.products.find(p => p.id === id);
const CT = id => S.classTypes.find(c => c.id === id);
const SC = id => S.schedules.find(s => s.id === id);
const save = () => DB.save();
const cartCount = () => S.cart.reduce((a, c) => a + c.qty, 0);

function render() {
  timers.splice(0).forEach(t => { clearInterval(t); clearTimeout(t); });
  if (window._stream) { window._stream.getTracks().forEach(t => t.stop()); window._stream = null; }
  const raw = location.hash.slice(1) || '/splash';
  const [path, qs] = raw.split('?');
  const q = Object.fromEntries(new URLSearchParams(qs || ''));
  if (U._path !== path) U = { _path: path };
  for (const r of ROUTES) {
    const m = path.match(r.re); if (!m) continue;
    const params = Object.fromEntries(r.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]));
    const u = me();
    if (r.opt.role && (!u || u.role !== r.opt.role)) { if (!u) return go('#/login'); return go(homeOf(u)); }
    const html = r.fn(params, q);
    if (html == null) return;
    document.getElementById('app').innerHTML = html;
    document.title = 'RumahMakeupID';
    if (r.opt.after) r.opt.after(params, q);
    if (!U._kept) window.scrollTo(0, 0);
    U._kept = false;
    return;
  }
  go('#/home');
}
const homeOf = u => !u ? '#/login' : u.role === 'admin' ? '#/admin' : u.role === 'gudang' ? '#/gudang' : '#/home';
const rerender = () => { U._kept = true; const y = window.scrollY; const sc = [...document.querySelectorAll('[data-keep]')].map(e => [e.dataset.keep, e.scrollTop]); render(); window.scrollTo(0, y); sc.forEach(([k, t]) => { const e = document.querySelector(`[data-keep="${k}"]`); if (e) e.scrollTop = t; }); };

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const fn = ACT[el.dataset.act]; if (!fn) return;
  e.preventDefault(); fn(el.dataset, el, e);
});
document.addEventListener('input', e => { const el = e.target.closest('[data-in]'); if (el && INP[el.dataset.in]) INP[el.dataset.in](el.value, el, e); });
document.addEventListener('change', e => { const el = e.target.closest('[data-ch]'); if (el && INP[el.dataset.ch]) INP[el.dataset.ch](el.value, el, e); });
document.addEventListener('keydown', e => { if (e.key === 'Enter') { const el = e.target.closest('[data-enter]'); if (el && ACT[el.dataset.enter]) { e.preventDefault(); ACT[el.dataset.enter](el.dataset, el, e); } } });
window.addEventListener('hashchange', render);

/* ---------- komponen bersama ---------- */
const topbar = (title, o = {}) => `<header class="topbar ${o.dark ? 'darkbar' : ''}">${o.noBack ? '' : `<button class="iconbtn" data-act="back" data-fb="${o.fb || '#/home'}" aria-label="Kembali">${ic('back')}</button>`}<h1>${title}${o.sub ? `<small>${o.sub}</small>` : ''}</h1>${o.right || ''}</header>`;
ACT.back = d => back(d.fb);
ACT.go = d => go(d.to);
const cartBtn = () => `<button class="iconbtn" data-act="go" data-to="#/cart" aria-label="Keranjang">${ic('cart')}${cartCount() ? `<span class="dot">${cartCount()}</span>` : ''}</button>`;
const nav = on => `<nav class="nav">${[['home', 'home', 'Home'], ['shop', 'shop', 'Shop'], ['mira', 'scan', 'Mira AI'], ['class', 'cal', 'Class'], ['akun', 'user', 'Profile']].map(([r, i, l]) => r === 'mira' ? `<a href="#/mira" class="mid"><span class="fab">${ic(i, 24)}</span>${l}</a>` : `<a href="#/${r}" class="${on === r ? 'on' : ''}">${ic(i, 22)}${l}</a>`).join('')}</nav>`;
const mira = (pose = 'senang') => `assets/mira-${pose}.svg`;
const miraAv = (s = 40, on = true) => `<span class="avatar ${on ? 'on' : ''}" style="width:${s}px;height:${s}px"><img src="${mira()}" alt="Mira"></span>`;
const check = on => `<span class="check ${on ? 'on' : ''}">${on ? ic('check', 15) : ''}</span>`;
const discount = p => p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
function pcard(p, o = {}) {
  const wl = S.wishlist.includes(p.id);
  return `<a class="pcard" href="#/produk/${p.id}"><div class="pimg">${packshot(p)}${discount(p) ? `<span class="badge disc">-${discount(p)}%</span>` : ''}<button class="iconbtn" style="position:absolute;top:8px;right:8px;width:32px;height:32px;color:${wl ? 'var(--pink)' : 'var(--mut)'}" data-act="wish" data-id="${p.id}" aria-label="Wishlist">${wl ? icFill('heart', 16, '#C2255C') : ic('heart', 16)}</button></div>
  <div class="info"><span class="brand">${esc(p.brand)}</span><span class="pname">${esc(p.name)}</span><span class="price">${rp(p.price)}${p.old ? `<span class="old">${rp(p.old)}</span>` : ''}</span><span class="tiny mut row" style="gap:4px">${icFill('star', 12)} ${p.rating} · ${p.sold >= 1000 ? (p.sold / 1000).toFixed(1).replace('.', ',') + 'rb' : p.sold} terjual</span>${o.match ? `<span class="match" style="align-self:flex-start;margin-top:4px">${o.match}% cocok</span>` : ''}</div></a>`;
}
ACT.wish = d => { const i = S.wishlist.indexOf(d.id); if (i >= 0) { S.wishlist.splice(i, 1); toast('Dihapus dari wishlist'); } else { S.wishlist.push(d.id); toast('Ditambahkan ke wishlist'); } save(); rerender(); };
function addToCart(pid, shade, qty = 1, sel = true) {
  const p = P(pid); const ex = S.cart.find(c => c.pid === pid && c.shade === shade);
  if (ex) ex.qty += qty; else S.cart.push({ pid, shade, qty, sel });
  save(); return p;
}
function matchScore(p, ctx = {}) {
  const u = me(); const prof = u && u.profile || {}; const sc = u?.scan; let s = 80 + (p.rating - 4.5) * 10;
  if (ctx.occ && p.occ.includes(ctx.occ)) s += 6;
  if (ctx.look && p.looks.includes(ctx.look)) s += 5;
  if (p.tags.includes('noncomedo') && (sc?.cond?.[0]?.[1] > 50 || (prof.concerns || []).includes('Komedo'))) s += 4;
  if ((prof.prefs || []).includes('Halal') && p.tags.includes('halal')) s += 3;
  if (p.tags.includes('transferproof') || p.tags.includes('tahan12')) s += 2;
  if (p.shades.length && sc) s += 3;
  if (p.base && sc && !p.shades.some(x => /02|W02|Ivory|Natural|Medium/.test(x.code + ' ' + x.name))) s -= 8;
  return Math.max(62, Math.min(98, Math.round(s)));
}
function bestShade(p) { const u = me(); if (!p.shades.length) return '-'; if (p.base && u?.scan) { const f = p.shades.find(x => /02|W02|Ivory|Natural/.test(x.code + ' ' + x.name)); if (f) return f.code; } return p.shades[0].code; }
const shadeName = (p, code) => { const s = p.shades.find(x => x.code === code); return s ? `${s.code}${s.name !== s.code ? ' · ' + s.name : ''}` : ''; };
const sheet = inner => `<div class="overlay" data-act="closeov"><div class="sheet" data-stop="1">${inner}</div></div>`;
ACT.closeov = (d, el, e) => { if (e.target === el || e.target.closest('[data-act="closeov"]') === el && !e.target.closest('[data-stop]')) { U.ov = null; rerender(); } };
ACT.x = () => { U.ov = null; rerender(); };
/* dialog konfirmasi di dalam aplikasi (pengganti confirm() bawaan browser) */
function ask(msg, yes, ok = 'Ya, lanjutkan') {
  let d = document.getElementById('askdlg'); if (d) d.remove();
  d = document.createElement('div'); d.id = 'askdlg'; d.className = 'overlay'; d.style.alignItems = 'center'; d.style.zIndex = 90;
  d.innerHTML = `<div class="modal" style="width:min(380px,90vw)"><p style="margin:0 0 18px;line-height:1.5">${msg}</p><div class="row" style="justify-content:flex-end;gap:10px"><button class="btn out sm" id="askno">Batal</button><button class="btn sm" id="askyes">${ok}</button></div></div>`;
  document.body.appendChild(d);
  d.addEventListener('click', e => { if (e.target === d || e.target.id === 'askno') d.remove(); if (e.target.id === 'askyes') { d.remove(); yes(); } });
}
