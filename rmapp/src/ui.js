/* Helper umum: penyimpanan, format, ikon, packshot produk, toast */
const KEY = 'rmid-v4';
const DB = {
  data: null,
  load() {
    try { const raw = localStorage.getItem(KEY); this.data = raw ? JSON.parse(raw) : null; } catch (e) { this.data = null; }
    if (!this.data) this.reset(false);
    return this.data;
  },
  reset(reload = true) {
    const s = JSON.parse(JSON.stringify(window.SEED));
    this.data = { ...s, session: null, cart: [], onboarded: false, wishlist: [], notif: [], mira: null };
    this.save(); if (reload) location.hash = '#/splash';
  },
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* storage penuh/ditolak: tetap jalan di memori */ } },
};
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rp = n => 'Rp' + Math.round(n).toLocaleString('id-ID');
const nk = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '').replace('.', ',') + 'rb' : String(n);
const rpk = n => n >= 1e6 ? 'Rp' + (n / 1e6).toFixed(1).replace('.', ',') + ' jt' : rp(n);
const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const BULAN_P = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const HARI_EN = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const HARI_P = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const dparse = s => { const [y, m, d] = s.slice(0, 10).split('-').map(Number); return new Date(y, m - 1, d); };
const fdate = s => { const d = dparse(s); return `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`; };
const fdateLong = s => { const d = dparse(s); return `${HARI_P[d.getDay()]}, ${d.getDate()} ${BULAN_P[d.getMonth()]} ${d.getFullYear()}`; };
const fshort = s => { const d = dparse(s); return `${d.getDate()} ${BULAN[d.getMonth()]}`; };
const ago = iso => { const days = Math.round((Date.now() - new Date(iso)) / 864e5); return days <= 0 ? 'hari ini' : days === 1 ? 'kemarin' : days < 7 ? days + ' hari lalu' : days < 30 ? Math.round(days / 7) + ' minggu lalu' : Math.round(days / 30) + ' bulan lalu'; };
const todayISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
const uid = p => p + Math.random().toString(36).slice(2, 8);

const ICONS = {
  grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  back: '<path d="M15 18l-6-6 6-6"/>', chev: '<path d="M9 6l6 6-6 6"/>', down: '<path d="M6 9l6 6 6-6"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  home: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>', shop: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  scan: '<path d="M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2M20 16v2a2 2 0 01-2 2h-2M8 20H6a2 2 0 01-2-2v-2"/><circle cx="12" cy="11" r="3"/><path d="M8 17c1-1.5 2.4-2 4-2s3 .5 4 2"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  bell: '<path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/>', heart: '<path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 000-7.8z"/>',
  cart: '<path d="M3 4h2l2.4 11.2a2 2 0 002 1.6h7.8a2 2 0 002-1.5L21 8H6"/><circle cx="10" cy="20.5" r="1.2"/><circle cx="17" cy="20.5" r="1.2"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', star: '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', pin: '<path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>', spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>',
  cam: '<path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/>', img: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
  send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>', mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0014 0M12 17v5"/>', share: '<path d="M4 12v7a2 2 0 002 2h12a2 2 0 002-2v-7M16 6l-4-4-4 4M12 2v14"/>',
  truck: '<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/>', store: '<path d="M3 9l1-5h16l1 5M4 9v11h16V9M9 20v-6h6v6"/>',
  qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v7M14 20h3"/>', bank: '<path d="M3 10l9-6 9 6M5 10v9M9 10v9M15 10v9M19 10v9M3 21h18"/>',
  tag: '<path d="M20.6 13.4L13.4 20.6a2 2 0 01-2.8 0L3 13V3h10l7.6 7.6a2 2 0 010 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>', trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>', logout: '<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>', ticket: '<path d="M3 8a2 2 0 002-2h14a2 2 0 002 2v2a2 2 0 000 4v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 000-4z"/><path d="M13 6v12"/>',
  box: '<path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"/>', chart: '<path d="M3 3v18h18M7 14l4-4 3 3 5-6"/>', bot: '<rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 4v4M9 14h.01M15 14h.01"/>', menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  refresh: '<path d="M20 11a8 8 0 10-2.3 5.7M20 4v7h-7"/>', filter: '<path d="M3 6h18M6 12h12M10 18h4"/>', eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>', mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 7l10 7 10-7"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>', lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>', help: '<circle cx="12" cy="12" r="9"/><path d="M9.2 9a3 3 0 015.6 1c0 2-2.8 2.6-2.8 4M12 17.5h.01"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', gift: '<path d="M20 12v9H4v-9M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/>',
  cap: '<path d="M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5"/>', moon: '<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>', drop: '<path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/>',
  lips: '<path d="M3 12c3-4 6-5 9-3 3-2 6-1 9 3-3 4-6 6-9 6s-6-2-9-6z"/><path d="M3 12h18"/>', face: '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M8.5 15c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8"/>', eyeM: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/><path d="M5 6l1.5 2M12 4v2.5M19 6l-1.5 2"/>',
  brush: '<path d="M18 3l3 3-9 9-3-3zM9 12l-4 1c-2 .5-2 4-3 6 2-1 5.5-1 6-3l1-4"/>', bodyI: '<path d="M9 3h6v4l2 3v11H7V10l2-3z"/><path d="M9 7h6"/>', pkg: '<path d="M20 12v9H4v-9M2 7h20v5H2zM12 22V7"/>', newI: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 3v4M17 5h4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>', more: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>', upload: '<path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/>', dl: '<path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
};
const ic = (k, s = 20, cls = '') => `<svg class="ic ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ''}</svg>`;
const icFill = (k, s = 16, color = '#E8A33D') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path fill="${color}" d="${ICONS[k].match(/d="([^"]+)"/)[1]}"/></svg>`;
const stars = (n, s = 14) => Array.from({ length: 5 }, (_, i) => icFill('star', s, i < Math.round(n) ? '#E8A33D' : '#E6DCE0')).join('');

/* Packshot produk (ilustrasi kemasan tanpa logo) */
function packshot(p) {
  if (p.img) return `<img class="photo" src="${p.img}" alt="${esc(p.brand + ' ' + p.name)}" loading="lazy">`;
  const [t, c, b, a] = p.pack; const W = '#FFFFFF', G = '#D9B26A';
  const sh = (x, y, h) => `<rect x="${x}" y="${y}" width="4" height="${h}" rx="2" fill="${W}" opacity=".45"/>`;
  const T = {
    lip: () => `<rect x="38" y="6" width="24" height="44" rx="5" fill="${c}"/>${sh(43, 10, 34)}<rect x="35" y="48" width="30" height="7" rx="2" fill="${G}"/><rect x="33" y="54" width="34" height="58" rx="9" fill="${b}"/><rect x="40" y="62" width="20" height="42" rx="6" fill="${a}"/>${sh(43, 64, 36)}`,
    tint: () => `<rect x="40" y="12" width="20" height="40" rx="6" fill="${c}"/>${sh(44, 16, 30)}<rect x="28" y="50" width="44" height="62" rx="16" fill="${b}"/><rect x="28" y="50" width="44" height="62" rx="16" fill="${W}" opacity=".18"/>${sh(35, 58, 42)}`,
    pencil: () => `<g transform="rotate(-35 50 60)"><rect x="44" y="12" width="12" height="92" rx="3" fill="${c}"/><rect x="44" y="20" width="12" height="6" fill="${G}"/><path d="M44 104 L56 104 L50 116 Z" fill="#E9D3BD"/><path d="M47.5 111 L52.5 111 L50 116 Z" fill="${a}"/></g>`,
    cushion: () => `<ellipse cx="50" cy="40" rx="38" ry="27" fill="${c}"/><ellipse cx="50" cy="40" rx="30" ry="20" fill="#E6ECF1"/><path d="M30 34 Q42 24 58 24" stroke="${W}" stroke-width="4" stroke-linecap="round" fill="none" opacity=".9"/><rect x="12" y="84" width="76" height="14" fill="${b}"/><ellipse cx="50" cy="98" rx="38" ry="14" fill="${b}"/><ellipse cx="50" cy="84" rx="38" ry="18" fill="${b}"/><ellipse cx="50" cy="84" rx="30" ry="13" fill="${a}"/>`,
    found: () => `<rect x="43" y="14" width="14" height="18" rx="3" fill="${c}"/><rect x="55" y="16" width="18" height="6" rx="3" fill="${c}"/><rect x="36" y="30" width="28" height="12" rx="3" fill="${c}"/><rect x="28" y="40" width="44" height="72" rx="9" fill="${b}"/><rect x="36" y="64" width="28" height="24" rx="3" fill="${W}" opacity=".7"/>${sh(33, 46, 58)}`,
    jar: () => `<rect x="20" y="62" width="60" height="48" rx="12" fill="${c}"/><rect x="26" y="72" width="48" height="20" rx="4" fill="${b}" opacity=".7"/><rect x="18" y="40" width="64" height="26" rx="9" fill="${a}"/>${sh(26, 45, 14)}`,
    blush: () => `<rect x="24" y="66" width="52" height="44" rx="12" fill="${c}"/><rect x="22" y="46" width="56" height="24" rx="9" fill="${b}"/><circle cx="50" cy="88" r="12" fill="${W}" opacity=".35"/>`,
    serum: () => `<rect x="42" y="8" width="16" height="30" rx="8" fill="${c}"/><rect x="37" y="34" width="26" height="14" rx="3" fill="${c}"/><rect x="30" y="46" width="40" height="66" rx="11" fill="${b}"/><rect x="36" y="66" width="28" height="26" rx="3" fill="${a}" opacity=".85"/>${sh(35, 52, 52)}`,
    tube: () => `<rect x="26" y="10" width="48" height="10" rx="3" fill="${c}"/><path d="M28 18 L72 18 L66 90 L34 90 Z" fill="${c}"/><rect x="38" y="40" width="24" height="30" rx="3" fill="${b}" opacity=".9"/><rect x="34" y="88" width="32" height="24" rx="5" fill="${a}"/>`,
    bottle: () => `<rect x="40" y="10" width="20" height="22" rx="4" fill="${c}"/><rect x="28" y="30" width="44" height="82" rx="16" fill="${W}" stroke="#E2E2E2"/><rect x="34" y="58" width="32" height="30" rx="4" fill="${b}" opacity=".9"/>`,
    brush: () => `<g transform="rotate(-20 50 60)"><rect x="46" y="40" width="8" height="70" rx="4" fill="${c}"/><rect x="44" y="32" width="12" height="12" fill="#C9C9C9"/><path d="M42 32 C40 14 60 14 58 32 Z" fill="${b}"/></g><g transform="rotate(18 50 60)"><rect x="47" y="44" width="6" height="64" rx="3" fill="${c}" opacity=".8"/><path d="M45 44 C44 30 56 30 55 44 Z" fill="${b}"/></g>`,
  };
  return `<svg viewBox="0 0 100 120" class="pack" aria-hidden="true"><ellipse cx="50" cy="114" rx="30" ry="4" fill="#000" opacity=".08"/>${T[t]()}</svg>`;
}

function toast(msg) {
  let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.className = 'show'; clearTimeout(t._h); t._h = setTimeout(() => t.className = '', 2200);
}
function fakeQR(seed, size = 190) {
  let h = 0; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const n = 29, cell = size / n; let rects = '';
  const finder = (x, y) => `<rect x="${x * cell}" y="${y * cell}" width="${7 * cell}" height="${7 * cell}" fill="#2A1620"/><rect x="${(x + 1) * cell}" y="${(y + 1) * cell}" width="${5 * cell}" height="${5 * cell}" fill="#fff"/><rect x="${(x + 2) * cell}" y="${(y + 2) * cell}" width="${3 * cell}" height="${3 * cell}" fill="#2A1620"/>`;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if ((x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)) continue;
    h = (h * 1103515245 + 12345) >>> 0; if ((h >>> 16) % 2) rects += `<rect x="${x * cell}" y="${y * cell}" width="${cell}" height="${cell}"/>`;
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Kode QR"><rect width="${size}" height="${size}" fill="#fff"/><g fill="#2A1620">${rects}</g>${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}</svg>`;
}
