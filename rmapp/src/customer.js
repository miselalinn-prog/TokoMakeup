/* ===================== Splash, onboarding, welcome (1.2–1.5, S.1) ===================== */
route('/splash', () => {
  timers.push(setTimeout(() => go(!S.onboarded ? '#/onboarding/1' : homeOf(me())), 1600));
  return `<div class="phone" style="overflow:hidden"><div style="position:absolute;left:-90px;top:-100px;width:280px;height:280px;border-radius:50%;background:var(--soft)"></div><div style="position:absolute;right:-30px;top:174px;width:90px;height:90px;border-radius:50%;background:var(--soft)"></div><div style="position:absolute;right:-60px;bottom:-60px;width:200px;height:200px;border-radius:50%;background:var(--soft)"></div>
  <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 32px;position:relative">
  <img src="assets/logo.png" alt="Logo Rumah MakeUp" style="width:208px">
  <h1 class="serif" style="font-size:24px;font-style:italic;margin:24px 0 12px">Cantik dimulai dari rumah.</h1><p class="mut" style="font-size:14px;margin:0">Makeup, skincare & beauty class dalam satu aplikasi.</p></div>
  <div style="position:absolute;bottom:52px;left:50%;transform:translateX(-50%);text-align:center"><div style="width:120px;height:4px;background:var(--soft2);border-radius:2px;overflow:hidden"><i style="display:block;height:100%;width:40%;background:var(--pink);animation:load 1.6s ease forwards"></i></div><p style="font-size:11px;font-weight:600;letter-spacing:.14em;color:var(--mut);margin:12px 0 0;text-transform:uppercase">by Bennymart</p></div></div>
  <style>@keyframes load{to{width:100%}}</style>`;
});
const ONB = [
  ['Belanja Makeup Lengkap', 'Ratusan produk makeup & skincare pilihan, langsung dari gudang kami ke rumahmu.', '💄', ['Stok real-time ✓', 'Harga terbaik 💗'], 'linear-gradient(160deg,#FDE7F0,#F6A8C4)'],
  ['Rekomendasi AI Personal', 'AI kami menyesuaikan produk dengan skin type, undertone, dan shade kamu.', '✨', ['92% match ✨', 'Shade pas 🎯'], 'linear-gradient(160deg,#FCE3EE,#E9A0C8)'],
  ['Ikut Beauty Class', 'Belajar langsung dari MUA profesional. Cukup daftar kelasnya dari aplikasi.', '🎓', ['Sisa 4 kuota 🔥', 'Sertifikat 🏅'], 'linear-gradient(160deg,#FCE6D8,#F4A3BB)'],
];
route('/onboarding/:n', ({ n }) => {
  const i = Math.min(2, Math.max(0, +n - 1)); const [t, d, em, pills, bg] = ONB[i];
  return `<div class="phone"><div style="padding:16px 30px 0;display:flex;flex-direction:column;min-height:100vh">
  <div style="text-align:right;height:40px"><button class="mut" style="font-size:14px;font-weight:600" data-act="onbskip">Lewati</button></div>
  <div style="height:390px;border-radius:32px;background:${bg};position:relative;overflow:hidden;display:grid;place-items:center">
   <span style="position:absolute;right:-50px;top:-40px;width:260px;height:260px;border-radius:50%;background:rgba(255,255,255,.25)"></span><span style="position:absolute;left:-40px;bottom:-30px;width:160px;height:160px;border-radius:50%;background:rgba(255,255,255,.25)"></span>
   <span style="font-size:120px;position:relative">${em}</span>
   <span style="position:absolute;top:70px;left:24px;background:#fff;border-radius:999px;padding:7px 12px;font-size:12px;font-weight:600;color:var(--pink);box-shadow:0 4px 12px rgba(194,37,92,.12)">${pills[0]}</span>
   <span style="position:absolute;bottom:40px;right:30px;background:#fff;border-radius:999px;padding:7px 12px;font-size:12px;font-weight:600;color:var(--pink);box-shadow:0 4px 12px rgba(194,37,92,.12)">${pills[1]}</span></div>
  <div class="dots" style="margin:28px 0 0">${ONB.map((_, k) => `<button class="${k === i ? 'on' : ''}" data-act="go" data-to="#/onboarding/${k + 1}" aria-label="Slide ${k + 1}"></button>`).join('')}</div>
  <h2 style="font-size:26px;font-weight:800;text-align:center;margin:22px 0 12px">${t}</h2><p class="mut" style="font-size:14px;text-align:center;line-height:1.5;margin:0 10px">${d}</p>
  <div style="flex:1"></div><button class="btn" style="height:54px;margin-bottom:56px" data-act="${i < 2 ? 'go' : 'onbskip'}" data-to="#/onboarding/${i + 2}">${i < 2 ? 'Lanjut' : 'Mulai Sekarang'}</button></div></div>`;
});
ACT.onbskip = () => { S.onboarded = true; save(); go('#/welcome'); };
route('/welcome', () => `<div class="phone" style="overflow:hidden;background:#fff"><div style="height:500px;background:linear-gradient(160deg,#E8478B,#C2255C 70%,#B8286A);position:relative;overflow:hidden">
  <span style="position:absolute;left:100px;top:-60px;width:320px;height:320px;border-radius:50%;background:rgba(255,255,255,.1)"></span>
  ${[['💄', 40, 120, 46], ['✨', 300, 100, 40], ['🪞', 300, 300, 50], ['🌸', 50, 330, 44], ['🎀', 320, 200, 34]].map(([e, x, y, s]) => `<span style="position:absolute;left:${x}px;top:${y}px;font-size:${s}px">${e}</span>`).join('')}
  <div style="position:absolute;left:50%;top:140px;transform:translateX(-50%);width:150px;height:150px;border-radius:75px;background:#fff;display:grid;place-items:center;overflow:hidden;box-shadow:0 12px 30px rgba(0,0,0,.15)"><img src="assets/logo.png" alt="Logo" style="width:124px;border-radius:62px"></div></div>
  <div style="margin-top:-76px;background:#fff;border-radius:32px 32px 0 0;position:relative;padding:32px 30px 40px;text-align:center">
  <h2 style="font-size:26px;font-weight:800;margin:0 0 12px;line-height:1.2">Selamat datang di<br>Rumah MakeUp</h2><p class="mut" style="font-size:13px;line-height:1.5;margin:0 0 26px">Belanja makeup, konsultasi dengan AI, dan ikut beauty class dalam satu aplikasi.</p>
  <button class="btn" style="height:54px" data-act="go" data-to="#/register">Daftar Akun Baru</button><div style="height:12px"></div><button class="btn out" style="height:54px" data-act="go" data-to="#/login">Masuk</button></div></div>`);

/* ===================== Masuk & daftar (S.3, S.4) ===================== */
route('/login', () => {
  if (me()) { go(homeOf(me())); return null; }
  const f = U.f || (U.f = { email: '', pass: '', show: false, remember: true, err: '' });
  return `<div class="phone">${topbar('', { fb: '#/welcome' })}<div class="scroll" style="padding:4px 24px 40px">
  <img src="assets/logo.png" style="width:72px" alt="Logo"><h1 class="serif" style="font-size:30px;font-weight:400;margin:14px 0 8px">Selamat datang kembali</h1><p class="mut" style="font-size:14px;margin:0 0 26px">Masuk untuk lanjut belanja dan booking beauty class.</p>
  <div class="field"><label for="em">Email atau No. HP</label><div class="input">${ic('mail', 18)}<input id="em" data-in="lf" data-k="email" value="${esc(f.email)}" placeholder="stella@email.com" autocomplete="username"></div></div>
  <div class="field"><label for="pw">Password</label><div class="input">${ic('lock', 18)}<input id="pw" type="${f.show ? 'text' : 'password'}" data-in="lf" data-k="pass" data-enter="login" value="${esc(f.pass)}" placeholder="••••••••••" autocomplete="current-password"><button data-act="lshow" aria-label="Lihat password">${ic('eye', 18)}</button></div></div>
  <div class="row between" style="margin:2px 0 22px"><button class="row" style="gap:8px;font-size:13px;font-weight:500" data-act="lrem">${check(f.remember)} Ingat saya</button><button class="link" style="font-size:13px" data-act="forgot">Lupa password?</button></div>
  ${f.err ? `<p class="err" style="margin:-10px 0 12px">${f.err}</p>` : ''}<button class="btn" data-act="login">Masuk</button>
  <p style="text-align:center;font-size:14px;color:var(--mut);margin:16px 0 30px">Belum punya akun? <a href="#/register" style="font-weight:700;color:var(--ink)">Daftar sekarang</a></p>
  <div style="border:1px dashed var(--line);border-radius:16px;padding:14px"><p class="tiny mut b" style="margin:0 0 10px;letter-spacing:.04em">AKUN DEMO · password demo123</p><div class="col" style="gap:8px">
  ${[['stella@email.com', 'Customer · Stella'], ['admin@rumahmakeup.id', 'Admin'], ['gudang@rumahmakeup.id', 'Gudang']].map(([e, l]) => `<button class="row" style="padding:8px 10px;border-radius:12px;background:var(--soft);text-align:left" data-act="demo" data-e="${e}">${ic('user', 16)}<span class="grow small"><b>${l}</b> <span class="mut">${e}</span></span>${ic('chev', 14)}</button>`).join('')}</div></div></div></div>`;
});
INP.lf = (v, el) => { U.f[el.dataset.k] = v; };
ACT.lshow = () => { U.f.show = !U.f.show; rerender(); };
ACT.lrem = () => { U.f.remember = !U.f.remember; rerender(); };
ACT.forgot = () => toast('Link reset password dikirim ke email (simulasi).');
ACT.demo = d => { U.f = U.f || {}; U.f.email = d.e; U.f.pass = 'demo123'; ACT.login(); };
ACT.login = () => {
  const f = U.f; const key = (f.email || '').trim().toLowerCase();
  const u = S.users.find(x => x.email.toLowerCase() === key || (key.replace(/\D/g, '').length > 8 && (x.phone || '').replace(/\D/g, '').endsWith(key.replace(/\D/g, ''))));
  if (!f.email || !f.pass) { f.err = 'Email dan password wajib diisi.'; return rerender(); }
  if (!u || u.password !== f.pass) { f.err = 'Email atau password salah.'; return rerender(); }
  S.session = u.id; S.onboarded = true; save(); toast(`Halo, ${u.name.split(' ')[0]}!`); go(homeOf(u));
};
route('/register', () => {
  const f = U.f || (U.f = { name: '', email: '', phone: '', pass: '', show: false, agree: false, err: {} });
  const e = f.err;
  const fld = (k, l, i, t = 'text', ph = '') => `<div class="field"><label for="r${k}">${l}</label><div class="input">${ic(i, 18)}<input id="r${k}" type="${k === 'pass' && f.show ? 'text' : t}" data-in="lf" data-k="${k}" value="${esc(f[k])}" placeholder="${ph}">${k === 'pass' ? `<button data-act="lshow" aria-label="Lihat password">${ic('eye', 18)}</button>` : ''}</div>${e[k] ? `<span class="err">${e[k]}</span>` : ''}</div>`;
  return `<div class="phone">${topbar('', { fb: '#/welcome' })}<div class="scroll" style="padding:4px 24px 40px"><h1 class="serif" style="font-size:28px;font-weight:400;margin:0 0 10px">Gabung Rumah MakeUp</h1>
  <span style="display:inline-flex;gap:8px;align-items:center;background:var(--soft);border-radius:10px;padding:7px 12px;font-size:12px;color:var(--pink);margin-bottom:16px">${ic('gift', 15)} <span>Dapat voucher <b>Rp25rb</b> untuk belanja pertama</span></span>
  ${fld('name', 'Nama lengkap', 'user', 'text', 'Stella Anindya')}${fld('email', 'Email', 'mail', 'email', 'stella@email.com')}${fld('phone', 'No. HP', 'phone', 'tel', '+62 812 3456 7890')}${fld('pass', 'Password', 'lock', 'password', 'Minimal 6 karakter')}
  <button class="row" style="text-align:left;align-items:flex-start;gap:10px;font-size:12px;color:var(--mut);margin:6px 0" data-act="agree">${check(f.agree)}<span>Saya setuju dengan <b style="color:var(--ink)">Syarat & Ketentuan</b> serta <b style="color:var(--ink)">Kebijakan Privasi</b> Rumah MakeUp.</span></button>${e.agree ? `<span class="err">${e.agree}</span>` : ''}
  <div style="height:18px"></div><button class="btn" data-act="register">Daftar</button><p style="text-align:center;font-size:14px;color:var(--mut);margin-top:14px">Sudah punya akun? <a href="#/login" style="font-weight:700;color:var(--ink)">Masuk</a></p></div></div>`;
});
ACT.agree = () => { U.f.agree = !U.f.agree; rerender(); };
ACT.register = () => {
  const f = U.f, e = {};
  if (f.name.trim().length < 3) e.name = 'Nama minimal 3 huruf.';
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Format email belum benar.'; else if (S.users.some(u => u.email.toLowerCase() === f.email.toLowerCase())) e.email = 'Email sudah terdaftar.';
  if (f.phone.replace(/\D/g, '').length < 9) e.phone = 'No. HP minimal 9 angka.';
  if (f.pass.length < 6) e.pass = 'Password minimal 6 karakter.';
  if (!f.agree) e.agree = 'Centang Syarat & Ketentuan dulu.';
  f.err = e; if (Object.keys(e).length) return rerender();
  const u = { id: uid('u'), role: 'customer', name: f.name.trim(), email: f.email.trim(), phone: f.phone, password: f.pass, points: 0, tier: 'Member Baru', profile: { nick: f.name.split(' ')[0], goals: [], concerns: [], avoid: [], prefs: [] }, scan: null, address: { label: 'Rumah', name: f.name, phone: f.phone, line: '' } };
  S.users.push(u); S.session = u.id; save(); toast('Akun berhasil dibuat! Voucher PERTAMA25 siap dipakai'); go('#/personalisasi/1');
};

/* ===================== Personalisasi S.5-1 … S.5-4 + S.5-5 Hasil ===================== */
const PERS_T = ['Tentang Kamu', 'Profil Kulit', 'Warna Kulit', 'Preferensi Produk'];
const TONES = [['Fair', '#F6E0CF'], ['Light', '#EFCFB4'], ['Light Medium', '#E4B993'], ['Medium', '#D6A478'], ['Tan', '#C08A62'], ['Medium Deep', '#A36F4B'], ['Deep', '#7E5236'], ['Very Deep', '#5A3A26']];
const TCODE = t => ({ Fair: 0, Light: 1, 'Light Medium': 2, Medium: 3, Tan: 4, 'Medium Deep': 5, Deep: 6, 'Very Deep': 7 }[t] ?? 2);
const UCH = u => (u === 'Cool' ? 'C' : u === 'Neutral' ? 'N' : 'W');
const persBar = i => `<div class="pbar"><i style="width:${i * 25}%"></i></div>`;
route('/personalisasi/:n', ({ n }) => {
  const u = me(); const p = u.profile; const i = Math.min(4, Math.max(1, +n));
  const multi = (k, arr, max) => `<div class="chips">${arr.map(v => { const on = (p[k] || []).includes(v); return `<button class="chip ${on ? 'on' : ''}" data-act="ptog" data-k="${k}" data-v="${esc(v)}" ${max ? `data-max="${max}"` : ''}>${on ? ic('check', 14) : ''}${esc(v)}</button>`; }).join('')}</div>`;
  const single = (k, arr) => `<div class="chips">${arr.map(v => `<button class="chip ${p[k] === v ? 'on' : ''}" data-act="pset" data-k="${k}" data-v="${esc(v)}">${p[k] === v ? ic('check', 14) : ''}${esc(v)}</button>`).join('')}</div>`;
  const cards3 = (k, arr) => `<div class="ogrid3">${arr.map(([v, s]) => `<button class="mini ${p[k] === v ? 'on' : ''}" data-act="pset" data-k="${k}" data-v="${v}"><b>${v}</b><span>${s}</span></button>`).join('')}</div>`;
  let body = '';
  if (i === 1) body = `<h1 class="big">Halo! Ceritakan sedikit tentang kamu</h1><p class="lead">Biar rekomendasi Mira terasa personal sejak awal. Semua bisa diubah lagi nanti di Akun.</p>
    <p class="lbl" style="margin-top:0">Mau dipanggil apa?</p><div class="input">${ic('user', 18)}<input data-in="pnick" value="${esc(p.nick || '')}" placeholder="Nama panggilan" aria-label="Nama panggilan"></div>
    <p class="lbl">Rentang usia</p>${single('age', ['< 18', '18–24', '25–34', '35–44', '45+'])}
    <p class="lbl">Tujuan pakai Rumah MakeUp <small>Boleh lebih dari satu</small></p><div class="ogrid2">${[['Makeup harian', 'Look natural untuk kuliah atau kerja', 'sun'], ['Perawatan kulit', 'Rutinitas skincare yang pas', 'drop'], ['Acara spesial', 'Kondangan, wisuda, pesta', 'spark'], ['Belajar makeup', 'Ikut Beauty Class bareng MUA', 'cap']].map(([v, s, icn]) => { const on = (p.goals || []).includes(v); return `<button class="ocard2 ${on ? 'on' : ''}" data-act="ptog" data-k="goals" data-v="${v}"><span class="ib">${ic(icn, 20)}</span><b>${v}</b><span>${s}</span>${on ? `<i class="tick">${ic('check', 13)}</i>` : ''}</button>`; }).join('')}</div>
    <p class="lbl">Level kemampuan makeup</p>${cards3('level', [['Pemula', 'Baru mulai'], ['Menengah', 'Sudah rutin'], ['Mahir', 'Bisa full look']])}`;
  if (i === 2) body = `<h1 class="big">Kenali kulitmu dulu, yuk</h1><p class="lead">Jawabanmu dipakai Mira untuk rekomendasi produk dan shade yang lebih akurat.</p>
    <button class="plum2" data-act="go" data-to="#/mira/scan?from=onb"><span class="av">${ic('scan', 24)}</span><span class="grow"><b style="font-size:15px">Scan wajah otomatis</b><small>Pakai kamera depan, sekitar 10 detik. Hasilnya lebih akurat.</small></span>${ic('chev', 20)}</button>
    ${u.scan ? `<p class="tiny" style="margin:10px 2px 0;color:var(--ok);font-weight:600">${ic('check', 13)} Scan terakhir ${fshort(u.scan.date)}: ${u.scan.undertone} · ${u.scan.tone} — <a href="#/personalisasi/hasil" class="pink">lihat hasil</a></p>` : ''}
    <div class="divider">atau isi manual</div>
    <p class="lbl">Keluhan utama <small>Pilih maks. 3</small></p>${multi('concerns', ['Jerawat', 'Pori besar', 'Kusam', 'Flek hitam', 'Garis halus', 'Kemerahan', 'Komedo'], 3)}
    <p class="lbl">Undertone kulit</p><div class="ogrid3">${[['Cool', 'Urat kebiruan', '#E9CBC4'], ['Neutral', 'Campuran', '#E5C39E'], ['Warm', 'Urat kehijauan', '#D9A36E']].map(([v, s, c]) => `<button class="mini ${p.undertone === v ? 'on' : ''}" data-act="pset" data-k="undertone" data-v="${v}"><span class="sw" style="background:${c}"></span><b>${v}</b><span>${s}</span></button>`).join('')}</div>
    <div class="tip">${ic('info', 16)}<span>Tips: lihat urat nadi di pergelangan tangan di bawah cahaya alami.</span></div>`;
  if (i === 3) { const code = UCH(p.undertone) + TCODE(p.tone || 'Light Medium');
    body = `<h1 class="big">Pilih warna kulit yang paling mirip</h1><p class="lead">Bandingkan dengan kulit di garis rahang, di bawah cahaya alami.</p>
    <div class="row" style="background:var(--soft);border-radius:14px;padding:11px 12px;gap:8px;flex-wrap:wrap"><span style="font-size:12px;font-weight:600;color:var(--mut)">Dari langkah 2:</span>${[...(p.concerns || []).slice(0, 2), p.undertone].filter(Boolean).map(t => `<span class="stag" style="background:#fff;color:var(--pink);font-weight:700">${esc(t)}</span>`).join('') || '<span class="tiny mut">belum diisi</span>'}</div>
    <p class="lbl">Warna kulit</p><div class="tones">${TONES.map(([nm, c]) => `<button class="${p.tone === nm ? 'on' : ''}" data-act="pset" data-k="tone" data-v="${nm}"><span style="background:${c}"></span>${nm}</button>`).join('')}</div>
    <div class="plum2" style="margin-top:22px"><span class="av" style="background:${(TONES.find(t => t[0] === p.tone) || TONES[2])[1]};border:3px solid #fff"></span><span class="grow"><span style="font-size:11px;font-weight:700;letter-spacing:.06em;color:var(--blush)">PERKIRAAN SHADE FOUNDATION</span><br><b style="font-size:16px">${code} · ${esc(p.tone || 'Light Medium')}</b><small>Dari warna kulit + undertone ${(p.undertone || 'warm').toLowerCase()}. Bisa kamu sesuaikan nanti di Hasil Analisis.</small></span></div>
    <p class="lbl">Hasil akhir yang kamu suka</p>${cards3('finish', [['Matte', 'Tidak mengilap'], ['Natural', 'Seperti kulit asli'], ['Dewy', 'Glowing, segar']])}
    <p class="lbl">Coverage</p>${single('coverage', ['Ringan', 'Sedang', 'Penuh'])}
    <div class="tip">${ic('info', 16)}<span>Tidak yakin? Pilih saja yang paling dekat. Kamu bisa scan wajah untuk hasil yang lebih akurat.</span></div>`; }
  if (i === 4) body = `<h1 class="big">Terakhir, apa yang perlu Mira hindari?</h1><p class="lead">Mira tidak akan merekomendasikan produk yang tidak sesuai dengan pilihanmu.</p>
    <p class="lbl" style="margin-top:0">Kulitmu sensitif?</p>${cards3('sensitive', [['Ya', 'Mudah iritasi'], ['Kadang', 'Pada produk tertentu'], ['Tidak', 'Jarang bereaksi']])}
    <p class="lbl">Hindari kandungan <small>Boleh lebih dari satu</small></p>${multi('avoid', ['Fragrance', 'Alkohol', 'Paraben', 'Silikon', 'Minyak mineral', 'Tidak ada'])}
    <p class="lbl">Preferensi produk</p>${multi('prefs', ['Halal', 'Non-comedogenic', 'Cruelty-free', 'Vegan', 'Lokal'])}
    <p class="lbl">Kisaran harga per produk</p>${single('budget', ['< Rp50rb', 'Rp50–100rb', 'Rp100–200rb', '> Rp200rb'])}
    <div class="tip">${ic('lock', 16)}<span>Data profil kulitmu hanya dipakai untuk rekomendasi dan bisa diubah atau dihapus kapan saja di Akun.</span></div>`;
  const right = `<span class="step">Langkah ${i} dari 4</span>`;
  const left = i === 1 ? `<button class="btn line" data-act="pdone">Lewati</button>` : `<button class="btn line" data-act="go" data-to="#/personalisasi/${i - 1}">Kembali</button>`;
  const nxt = i < 4 ? `<button class="btn" data-act="go" data-to="#/personalisasi/${i + 1}">Lanjut</button>` : `<button class="btn" data-act="pfinish">Lihat Hasil</button>`;
  return `<div class="phone">${topbar(PERS_T[i - 1], { fb: i > 1 ? '#/personalisasi/' + (i - 1) : '#/home', right })}${persBar(i)}<div class="scroll pad" style="padding-top:8px">${body}</div><div class="bar two">${left}${nxt}</div></div>`;
}, { role: 'customer' });
INP.pnick = v => { me().profile.nick = v; save(); };
ACT.ptog = d => { const p = me().profile; p[d.k] = p[d.k] || []; const a = p[d.k]; const i = a.indexOf(d.v); if (i >= 0) a.splice(i, 1); else { if (d.max && a.length >= +d.max) return toast(`Maksimal ${d.max} pilihan`); if (d.v === 'Tidak ada') a.length = 0; else { const j = a.indexOf('Tidak ada'); if (j >= 0) a.splice(j, 1); } a.push(d.v); } save(); rerender(); };
ACT.pset = d => { const u = me(); u.profile[d.k] = d.v; if (d.k === 'tone' || d.k === 'undertone') u.profile.toneCode = UCH(u.profile.undertone) + TCODE(u.profile.tone || 'Light Medium'); save(); rerender(); };
ACT.pdone = () => { toast('Kamu bisa lengkapi profil kapan saja di Akun'); go('#/home'); };
ACT.pfinish = () => {
  const u = me(); const p = u.profile;
  if (!u.scan || !u.scan.fromScan) { // hasil analisis dari jawaban personalisasi bila belum scan wajah
    const und = p.undertone || 'Warm', tone = p.tone || 'Light Medium'; const has = c => (p.concerns || []).includes(c);
    u.scan = { date: new Date().toISOString(), undertone: und, tone, toneCode: UCH(und) + TCODE(tone), cond: [['Minyak di T-zone', has('Komedo') || has('Jerawat') ? 58 : 40], ['Pori terlihat', has('Pori besar') ? 55 : 30], ['Kusam', has('Kusam') ? 45 : 22], ['Kemerahan', has('Kemerahan') ? 40 : 10], ['Jerawat', has('Jerawat') ? 42 : 8]], acc: 84, fromScan: false };
  }
  save(); go('#/personalisasi/hasil');
};
const condLvl = v => v >= 50 ? 'Sedang' : v >= 25 ? 'Ringan' : 'Rendah';
function hasilBody(u) {
  const sc = u.scan; const ti = TCODE(sc.tone);
  return `<div class="hcard"><span class="face"><svg width="80" height="86" viewBox="0 0 80 86" aria-hidden="true"><path d="M8 86c2-18 16-26 32-26s30 8 32 26z" fill="#D9A07F"/><rect x="31" y="48" width="18" height="16" fill="#C98F70"/><ellipse cx="40" cy="34" rx="20" ry="24" fill="#D9A07F"/><path d="M18 34c-2-20 10-28 22-28s26 6 22 28c-4-10-12-14-22-14s-18 4-22 14z" fill="#2A1620"/></svg></span>
  <span style="position:relative;z-index:1"><span class="k">KULITMU TERDETEKSI</span><h2>${sc.undertone} · ${sc.tone}</h2><p>Shade foundation yang pas: ${sc.toneCode} ${sc.tone}</p><span class="acc">${ic('spark', 12)} Akurasi analisis ${sc.acc}%</span></span></div>
  <div class="box"><h3>Warna kulit</h3><div class="swrow">${TONES.map((t, k) => `<span class="${k === ti ? 'on' : ''}" style="background:${t[1]}"></span>`).join('')}</div><div class="row between" style="font-size:12.5px;font-weight:600"><span class="pink">${sc.toneCode} · ${sc.tone}</span><span>Undertone: ${sc.undertone}</span></div></div>
  <div class="box"><h3>Kondisi kulit terdeteksi</h3>${sc.cond.map(([nm, v]) => `<div class="cond"><div class="row between"><span>${nm}</span><span>${condLvl(v)}</span></div><div class="meter ${v < 35 ? 'lite' : ''}"><i style="width:${v}%"></i></div></div>`).join('')}</div>
  <p class="mut" style="font-size:12px;text-align:center;margin:12px 10px 0">Hasil ini dipakai Mira untuk memilih produk. Kamu bisa scan ulang kapan saja.</p>`;
}
route('/personalisasi/hasil', (_, q) => {
  const u = me(); if (!u.scan) { go('#/personalisasi/4'); return null; } const mid = q.from === 'scan';
  return `<div class="phone">${topbar('Hasil Analisis AI', { fb: mid ? '#/personalisasi/2' : '#/personalisasi/4' })}<div class="pbar"><i style="width:${mid ? 50 : 100}%"></i></div><div class="scroll pad" style="padding-top:12px">${hasilBody(u)}</div>
  <div class="bar"><button class="btn out" style="flex:0 0 130px" data-act="go" data-to="#/mira/scan?from=onb">${ic('refresh', 18)} Scan Ulang</button>${mid ? `<button class="btn" style="flex:1" data-act="scansave">Lanjut Personalisasi</button>` : `<button class="btn" style="flex:1" data-act="phome">Home</button>`}</div></div>`;
}, { role: 'customer' });
ROUTES.unshift(ROUTES.pop());
ACT.scansave = () => { const u = me(); const sc = u.scan; Object.assign(u.profile, { tone: sc.tone, undertone: sc.undertone, toneCode: sc.toneCode }); const map = { 'Minyak di T-zone': 'Komedo', 'Pori terlihat': 'Pori besar', Kusam: 'Kusam', Kemerahan: 'Kemerahan', Jerawat: 'Jerawat' }; u.profile.concerns = sc.cond.filter(c => c[1] > 30).slice(0, 3).map(c => map[c[0]]); save(); toast('Hasil scan disimpan ke profil'); go('#/personalisasi/3'); };
ACT.phome = () => { toast('Profil kecantikan tersimpan ✓'); go('#/home'); };

/* ===================== Beranda R.1 ===================== */
function miraPicks(u) { // pilihan Mira: dari keluhan kulit + undertone di profil
  const c = u.profile?.concerns || []; const ids = [];
  if (c.includes('Komedo') || c.includes('Pori besar') || (u.scan?.cond?.[0]?.[1] > 50)) ids.push('p19', 'p11');
  if (c.includes('Kusam') || c.includes('Flek hitam')) ids.push('p11', 'p21');
  ids.push(u.scan?.undertone === 'Cool' ? 'p10' : 'p9');
  if (c.includes('Jerawat') || c.includes('Kemerahan')) ids.push('p18'); ids.push('p12', 'p3', 'p4');
  let m = 97; return [...new Set(ids)].slice(0, 4).map(P).map((p, k) => [p, (m -= k ? 2 + (k % 2) * 2 : 1)]);
}
const CATS = [['Wajah', 'face', 'Face'], ['Mata', 'eyeM', 'Eye'], ['Bibir', 'lips', 'Lips'], ['Skincare', 'drop', 'Skincare'], ['Pipi', 'bodyI', 'Body'], ['Tools', 'brush', 'Tools'], ['Paket', 'pkg', 'Package'], ['Baru', 'newI', 'New']];
const left = p => { const t = Object.values(p.stock).reduce((a, b) => a + b, 0); return t <= 15 ? 'Almost gone' : t + ' Left'; };
function pc(p, o = {}) {
  const wl = S.wishlist.includes(p.id); const revs = S.reviews.filter(r => r.pid === p.id).length;
  return `<a class="pc" href="#/produk/${p.id}"><span class="im">${packshot(p)}${o.match ? `<span class="mt">${o.match}% Match</span>` : discount(p) ? `<span class="disc">-${discount(p)}%</span>` : ''}<button class="wl" data-act="wish" data-id="${p.id}" aria-label="Wishlist">${wl ? icFill('heart', 15, '#C2255C') : ic('heart', 15)}</button></span>
  <span class="br">${esc(p.brand)}</span><span class="nm">${esc(p.name)}</span><span class="pr">${rp(p.price)}${p.old && !o.match ? `<s>${rp(p.old)}</s>` : ''}</span><span class="rt">${icFill('star', 12)} ${o.match ? `${p.rating} (${nk(p.sold)} review)` : p.rating + ' · ' + left(p)}</span></a>`;
}
function classMini(s) {
  const t = CT(s.type); const d = dparse(s.date); const l = s.quota - s.booked;
  return `<a class="clcard" href="#/class/${s.id}"><span class="row" style="gap:12px;align-items:flex-start"><span class="datebox"><span>${HARI_EN[d.getDay()]}</span><b>${d.getDate()}</b><span>${BULAN[d.getMonth()]}</span></span><span class="grow"><b style="font-size:15px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(t.short || t.name)}</b><span class="tiny mut row" style="gap:5px;margin-top:6px">${ic('clock', 13)} ${s.start} – ${s.end}</span><span class="tiny mut row" style="gap:5px;margin-top:4px">${ic('pin', 13)} ${esc(s.location)}</span></span></span>
  <span class="row between"><span><b style="font-size:15px">${rp(s.price)}</b><br><span class="tiny ${l <= 5 ? 'pink' : 'mut'}" style="font-weight:600">${l > 0 ? l + ' Left' : 'Penuh'}</span></span><span class="btn sm" style="height:44px;padding:0 20px">Join</span></span></a>`;
}
route('/home', () => {
  const u = me(); const h = new Date().getHours(); const greet = h < 11 ? 'Good Morning' : h < 15 ? 'Good Afternoon' : h < 19 ? 'Good Evening' : 'Good Night';
  const rush = ['p1', 'p2', 'p6'].map(P).concat(S.products.filter(p => p.old && !['p1', 'p2', 'p6'].includes(p.id)));
  const recs = miraPicks(u);
  const cls = S.schedules.filter(s => s.date >= todayISO() && s.status === 'terbit').sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start)).slice(0, 5);
  const end = new Date(); end.setHours(23, 59, 59); const lf = Math.max(0, end - new Date()); const tt = [Math.floor(lf / 36e5), Math.floor(lf / 6e4) % 60, Math.floor(lf / 1e3) % 60].map(x => String(x).padStart(2, '0'));
  const revs = S.reviews.slice(0, 4);
  const unread = S.orders.filter(o => o.user === u.id && ['dikirim', 'dibayar'].includes(o.status)).length;
  return `<div class="phone"><div class="hhead"><div class="row"><span class="av">${esc(u.name[0])}</span><span class="grow"><span class="mut" style="font-size:12px">${greet},</span><br><b style="font-size:17px">${esc(u.profile?.nick || u.name.split(' ')[0])}</b></span>
  <button class="iconbtn" data-act="notif" aria-label="Notifikasi">${ic('bell')}${unread ? '<span class="dot" style="min-width:9px;height:9px;padding:0;top:9px;right:10px"></span>' : ''}</button><button class="iconbtn" data-act="go" data-to="#/wishlist" aria-label="Wishlist">${ic('heart')}</button><button class="iconbtn" data-act="go" data-to="#/cart" aria-label="Keranjang">${ic('cart')}${cartCount() ? `<span class="dot">${cartCount()}</span>` : ''}</button></div>
  <div class="search">${ic('search', 18)}<input placeholder="Search Cushion, Serum....." data-enter="search" aria-label="Cari produk"><button class="cam" data-act="go" data-to="#/mira/scan?from=mira" aria-label="Cari dengan foto">${ic('scan', 18)}</button></div></div>
  <div class="scroll pad"><div class="slides2" id="hslides">
   <div class="aimatch"><span class="k">${ic('spark', 13)} AI Beauty Match</span><h3>Bingung pilih shade? Tanya Mira.</h3><p>Ceritakan jenis kulit & undertone-mu, Mira carikan produk yang paling cocok.</p><button class="btn" data-act="go" data-to="#/mira">Mulai konsultasi ${ic('back', 16, 'flip')}</button><img class="m" src="${mira('halo')}" alt=""></div>
   <div class="aimatch" style="background:linear-gradient(135deg,#C2255C,#E8478B)"><span class="k" style="color:#fff">${ic('tag', 13)} Payday Glow Sale</span><h3>Diskon s.d. 40% lip cream favorit</h3><p>Make Over, Y.O.U, Pinkflash & lainnya. Hanya sampai tengah malam.</p><button class="btn" data-act="go" data-to="#/shop?sort=promo">Belanja sekarang ${ic('back', 16, 'flip')}</button><img class="m" src="${mira('lipstik')}" alt=""></div>
   <div class="aimatch" style="background:linear-gradient(135deg,#8F1A44,#C2255C)"><span class="k" style="color:#fff">${ic('cal', 13)} Beauty Class</span><h3>Belajar bold, daily & Thai makeup</h3><p>Langsung dari MUA profesional di Rumah MakeUp 1.</p><button class="btn" data-act="go" data-to="#/class">Lihat jadwal ${ic('back', 16, 'flip')}</button><img class="m" src="${mira('senang')}" alt=""></div></div>
  <div class="dots" style="margin:12px 0 0">${[0, 1, 2].map(k => `<button class="${k === (U.slide || 0) ? 'on' : ''}" data-act="slide" data-i="${k}" aria-label="Banner ${k + 1}"></button>`).join('')}</div>
  <div class="cats2">${CATS.map(([c, i, l]) => `<a href="#/shop?cat=${c}"><span>${ic(i, 24)}</span>${l}</a>`).join('')}</div>
  <div class="sechd" style="align-items:center"><span class="row" style="gap:10px"><h2 style="font-style:italic">Beauty Rush</h2><span class="cd" id="cdown"><b>${tt[0]}</b>:<b>${tt[1]}</b>:<b>${tt[2]}</b></span></span><a href="#/shop?sort=promo">See all</a></div>
  <div class="hs">${rush.map(p => pc(p)).join('')}</div>
  <div class="sechd"><span><h2>Beauty Class</h2><small>Learn directly with experts in our studio</small></span><a href="#/class">Schedule</a></div>
  <div class="hs">${cls.map(classMini).join('')}</div>
  <div class="sechd"><h2>Mira's choice for you</h2></div><div class="grid2">${recs.map(([p, m]) => pc(p, { match: m })).join('')}</div>
  <div class="sechd"><h2>They said</h2><button data-act="writerev">Write Review</button></div>
  <div class="hs">${revs.map(r => { const p = P(r.pid); return `<a class="revcard" href="#/review/${r.pid}"><span class="row"><span class="ini">${esc(r.name[0])}</span><span class="grow"><b style="font-size:13px">${esc(r.name)}</b><br><span class="tiny mut">${esc([r.skin, r.undertone].filter(Boolean).join(' · '))}</span></span><span class="row" style="gap:4px;font-size:13px;font-weight:700">${icFill('star', 14)} ${r.rating.toFixed(1)}</span></span><span style="font-size:13px;line-height:1.5;flex:1">${esc(r.note)}</span><span class="pchip"><img src="${p.img}" alt="">${esc(p.brand + ' ' + p.name)}</span></a>`; }).join('')}</div>
  </div>${nav('home')}${U.ov === 'notif' ? notifSheet() : ''}</div>`;
}, { role: 'customer', after: () => {
  const sl = $('#hslides'); if (sl) { sl.addEventListener('scroll', () => { const k = Math.round(sl.scrollLeft / sl.clientWidth); if (k !== U.slide) { U.slide = k; document.querySelectorAll('.dots button').forEach((b, i) => b.classList.toggle('on', i === k)); } }, { passive: true }); timers.push(setInterval(() => { const k = ((U.slide || 0) + 1) % 3; sl.scrollTo({ left: k * sl.clientWidth, behavior: 'smooth' }); }, 5000)); }
  timers.push(setInterval(() => { const end = new Date(); end.setHours(23, 59, 59); const l = Math.max(0, end - new Date()); const e = $('#cdown'); if (e) e.innerHTML = [Math.floor(l / 36e5), Math.floor(l / 6e4) % 60, Math.floor(l / 1e3) % 60].map(x => `<b>${String(x).padStart(2, '0')}</b>`).join(':'); }, 1000));
} });
ACT.slide = d => { const sl = $('#hslides'); if (sl) sl.scrollTo({ left: +d.i * sl.clientWidth, behavior: 'smooth' }); };
ACT.search = (d, el) => go('#/shop?q=' + encodeURIComponent(el.value || ''));
ACT.writerev = () => { const o = S.orders.filter(x => x.user === S.session && x.status === 'selesai').reverse().find(x => x.items.some(i => !(x.reviewed || []).includes(i.pid))); if (!o) return toast('Belum ada pesanan selesai untuk direview'); const it = o.items.find(i => !(o.reviewed || []).includes(i.pid)); go(`#/tulis-review/${o.id}/${it.pid}`); };
ACT.notif = () => { U.ov = 'notif'; rerender(); };
const notifSheet = () => { const u = me(); const ord = S.orders.filter(o => o.user === u.id).slice(-3).reverse(); return sheet(`<div class="row between"><h3 class="serif" style="font-size:22px;margin:0;font-weight:400">Notifikasi</h3><button class="iconbtn" data-act="x" aria-label="Tutup">${ic('x')}</button></div><div class="col" style="margin-top:14px">
  ${ord.map(o => `<a class="opt" href="#/pesanan/${o.id}">${ic('box', 20)}<span class="grow small"><b>Pesanan ${o.id}</b><br><span class="mut">${STATUS[o.status]}${o.resi ? ' · resi ' + esc(o.resi) : ''}</span></span></a>`).join('')}
  <a class="opt" href="#/class">${ic('cal', 20)}<span class="grow small"><b>Kelas baru minggu ini</b><br><span class="mut">Bold, Thailand & Korean Look sudah dibuka</span></span></a><a class="opt" href="#/shop?sort=promo">${ic('tag', 20)}<span class="grow small"><b>Payday Glow Sale</b><br><span class="mut">Diskon sampai 40% hari ini</span></span></a></div>`); };

/* ===================== Shop ===================== */
route('/shop', (_, q) => {
  U.cat = U.cat ?? (q.cat || 'Semua'); U.q = U.q ?? (q.q || ''); U.sort = U.sort || (q.sort === 'promo' ? 'promo' : 'pop');
  const catMap = { Semua: () => true, Baru: p => ['p16', 'p17', 'p19', 'p20', 'p21', 'p22'].includes(p.id), Paket: p => ['p1', 'p2', 'p3', 'p16'].includes(p.id) };
  let list = S.products.filter(p => (catMap[U.cat] ? catMap[U.cat](p) : p.cat === U.cat) && (p.name + ' ' + p.brand + ' ' + p.cat).toLowerCase().includes(U.q.toLowerCase()));
  if (U.sort === 'promo') list = list.filter(p => p.old);
  list.sort({ pop: (a, b) => b.sold - a.sold, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, rate: (a, b) => b.rating - a.rating, promo: (a, b) => discount(b) - discount(a) }[U.sort]);
  return `<div class="phone">${topbar('Shop', { noBack: true, right: cartBtn() })}<div class="scroll pad">
  <div class="search" style="margin-top:0">${ic('search', 18)}<input id="sq" placeholder="Cari produk atau brand" value="${esc(U.q)}" data-in="sq" aria-label="Cari"></div>
  <div class="chips x" style="margin:14px -16px 12px;padding:0 16px">${[['Semua', 'Semua'], ['Wajah', 'Face'], ['Mata', 'Eye'], ['Bibir', 'Lips'], ['Pipi', 'Body'], ['Skincare', 'Skincare'], ['Paket', 'Package'], ['Baru', 'New']].map(([c, l]) => `<button class="chip s ${U.cat === c ? 'on' : ''}" data-act="scat" data-c="${c}">${l}</button>`).join('')}</div>
  <div class="row between small" style="margin-bottom:14px"><span class="mut">${list.length} produk</span><label class="row sb" style="gap:6px">Urutkan <select data-ch="ssort" class="ddown">${[['pop', 'Terlaris'], ['promo', 'Promo'], ['low', 'Harga terendah'], ['high', 'Harga tertinggi'], ['rate', 'Rating']].map(([v, l]) => `<option value="${v}" ${U.sort === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
  ${list.length ? `<div class="grid2">${list.map(p => pc(p)).join('')}</div>` : `<div class="empty"><img src="${mira('halo')}" alt=""><p>Produk tidak ditemukan.<br>Coba kata kunci lain atau tanya Mira.</p><button class="btn sm" data-act="go" data-to="#/mira/chat">Tanya Mira</button></div>`}</div>${nav('shop')}</div>`;
}, { role: 'customer', after: () => { const i = $('#sq'); if (i && U._focus) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); U._focus = false; } } });
INP.sq = v => { U.q = v; U._focus = true; rerender(); };
ACT.scat = d => { U.cat = d.c; rerender(); };
INP.ssort = v => { U.sort = v; rerender(); };

/* ===================== Detail produk R.4 ===================== */
const revStats = pid => { const p = P(pid); const rs = S.reviews.filter(r => r.pid === pid); const total = Math.max(rs.length, Math.round(p.sold / 4)); const dist = [5, 4, 3, 2, 1].map(n => { const own = rs.filter(r => r.rating === n).length; const base = { 5: .78, 4: .14, 3: .05, 2: .02, 1: .01 }[n] * (total - rs.length); return Math.round(base) + own; }); const withPhoto = rs.filter(r => r.after).length + Math.round(total * .24); return { total, dist, withPhoto }; };
route('/produk/:id', ({ id }) => {
  const p = P(id); if (!p) { go('#/shop'); return null; }
  U.shade = U.shade || bestShade(p); U.qty = U.qty || 1; U.tab = U.tab || 'desc'; U.rf = U.rf || 'all';
  const u = me(); const stock = p.stock[U.shade] ?? 0; const st = revStats(id);
  let revs = S.reviews.filter(r => r.pid === id); if (U.rf === 'photo') revs = revs.filter(r => r.after);
  const pair = (p.pair ? p.pair.map(P) : []).concat(S.products.filter(x => !(p.pair || []).includes(x.id)).filter(x => x.id !== id && x.cat !== p.cat && x.cat !== 'Tools').sort((a, b) => (b.looks.filter(l => p.looks.includes(l)).length - a.looks.filter(l => p.looks.includes(l)).length) || b.sold - a.sold)).slice(0, 5);
  const wl = S.wishlist.includes(id); const gal = p.gallery || [p.img];
  const tagL = { transferproof: 'Transferproof', tahan12: 'Tahan 12 jam', halal: 'Halal', noncomedo: 'Non-comedogenic' };
  return `<div class="phone"><div class="gal"><div class="tr" id="gtr">${gal.map(g => `<img src="${g}" alt="${esc(p.name)}">`).join('')}</div>
  <div class="tb"><button class="iconbtn" data-act="back" data-fb="#/shop" aria-label="Kembali">${ic('back')}</button><span class="grow"></span><button class="iconbtn" data-act="share" aria-label="Bagikan">${ic('share')}</button><button class="iconbtn" data-act="wish" data-id="${id}" aria-label="Wishlist" style="color:var(--pink)">${wl ? icFill('heart', 20, '#C2255C') : ic('heart')}</button>${cartBtn().replace('class="iconbtn"', 'class="iconbtn" style="border:0;background:rgba(255,255,255,.9);width:44px;height:44px"')}</div><span class="cnt" id="gcnt">[1/${gal.length}]</span></div>
  <div class="scroll pad"><p class="bname" style="margin:16px 0 6px">${esc(p.brand)}</p><h1 class="serif" style="font-size:26px;font-weight:400;margin:0 0 10px;line-height:1.15">${esc(p.name)}</h1>
  <p class="small mut row" style="gap:6px;margin:0 0 10px">${icFill('star', 15)} <b style="color:var(--ink)">${p.rating}</b> · ${st.total.toLocaleString('id-ID')} review · ${nk(p.sold)} terjual</p>
  <p class="row" style="gap:8px;margin:0"><span style="font-size:24px;font-weight:800;color:var(--pink)">${rp(p.price)}</span>${p.old ? `<s class="mut" style="font-size:14px">${rp(p.old)}</s><span class="badge">-${discount(p)}%</span>` : ''}</p>
  ${u.scan && p.cat !== 'Tools' ? `<div class="mmatch"><span class="pct">${matchScore(p)}%</span><span><b style="font-size:14px">Cocok untuk kulitmu</b><br><span style="font-size:12px;opacity:.85">Mira menyarankan ${p.shades.length ? 'shade <b>' + esc(p.shades.find(s => s.code === bestShade(p)).name) + '</b>' : 'produk ini'} untuk undertone ${u.scan.undertone.toLowerCase()}-mu.</span></span></div>` : ''}
  ${p.shades.length ? `<div class="row between" style="margin:22px 0 12px"><b style="font-size:15px">${p.cat === 'Skincare' ? 'Varian' : 'Shade'}: ${esc(p.shades.find(s => s.code === U.shade)?.name || '')}</b><button class="link" style="font-size:13px" data-act="go" data-to="#/mira/scan?from=mira">Try virtual</button></div><div class="sw48">${p.shades.map(s => `<button class="${s.code === U.shade ? 'on' : ''}" style="background:${s.hex}" data-act="shade" data-c="${s.code}" aria-label="Shade ${esc(s.name)}" title="${esc(s.code + ' ' + s.name)}"></button>`).join('')}</div>` : ''}
  <div class="row between" style="border:1px solid var(--line);border-radius:16px;padding:12px 14px;margin:20px 0"><span><span style="font-size:14px;font-weight:600">Jumlah</span><br><span class="tiny ${stock < 5 ? 'pink b' : 'mut'}">Stok ${stock}</span></span><div class="qty"><button data-act="pq" data-d="-1" aria-label="Kurangi">${ic('minus', 16)}</button><b>${U.qty}</b><button class="p" data-act="pq" data-d="1" aria-label="Tambah">${ic('plus', 16)}</button></div></div>
  <div class="seg2">${[['desc', 'Description'], ['how', 'How to Use'], ['ingr', 'Ingredients']].map(([k, l]) => `<button class="${U.tab === k ? 'on' : ''}" data-act="ptab" data-t="${k}">${l}</button>`).join('')}</div>
  <div style="padding:14px 2px;line-height:1.6;font-size:14px">${U.tab === 'desc' ? `${esc(p.desc)}<div class="chips" style="margin-top:12px">${p.tags.map(t => `<span class="tag">${tagL[t]}</span>`).join('')}</div>` : U.tab === 'how' ? `<ol class="steps" style="padding:0;margin:4px 0">${p.howto.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : `${esc(p.ingr)}`}</div>
  <div class="sechd" style="margin-top:12px"><h2>Review</h2><button data-act="writerev2" data-id="${id}">Write a review</button></div>
  <div class="rsum"><span style="text-align:center"><span class="bg">${p.rating}</span><br><span class="tiny mut">5 out of<br>${st.total.toLocaleString('id-ID')} review</span></span><span class="grow col" style="gap:6px">${st.dist.map((c, k) => `<span class="rbar"><span>${5 - k}</span><i><b style="width:${c / Math.max(...st.dist) * 100}%"></b></i><span style="text-align:right">${nk(c)}</span></span>`).join('')}</span></div>
  <div class="chips" style="margin:14px 0 4px"><button class="chip s ${U.rf === 'all' ? 'on' : ''}" data-act="prf" data-f="all">All</button><button class="chip s ${U.rf === 'photo' ? 'on' : ''}" data-act="prf" data-f="photo">With photo (${st.withPhoto})</button></div>
  ${revs.slice(0, 3).map(r => `<div class="ritem"><div class="row"><span class="ini">${esc(r.name[0])}</span><span class="grow"><b style="font-size:13px">${esc(r.name)}</b><br><span class="tiny mut">${esc([r.skin, r.undertone, r.shade ? 'Shade ' + shadeName(P(r.pid), r.shade) : ''].filter(Boolean).join(' · '))}</span></span><span class="tiny mut">${ago(r.date)}</span></div><div style="margin:10px 0 6px">${stars(r.rating, 14)}</div><p style="font-size:13px;line-height:1.5;margin:0">${esc(r.note)}</p>${r.after || r.photos ? `<div class="rph">${[...(r.photos || []), r.after].filter(Boolean).slice(0, 3).map(x => `<img src="${x}" alt="Foto review">`).join('')}</div>` : ''}</div>`).join('') || `<p class="small mut" style="margin:14px 0">Belum ada review dengan foto.</p>`}
  <p style="text-align:center;margin:16px 0"><a class="link" style="font-size:13px" href="#/review/${id}">See all reviews</a></p>
  ${pair.length ? `<div class="sechd" style="margin-top:6px"><h2>Complete your look</h2></div><div class="hs">${pair.map(x => `<a class="pc" style="flex-basis:128px" href="#/produk/${x.id}"><span class="im" style="height:128px">${packshot(x)}</span><span class="br">${esc(x.brand)}</span><span class="nm">${esc(x.name)}</span><span class="pr">${rp(x.price)}</span></a>`).join('')}</div>` : ''}</div>
  <div class="bar actbar"><button class="iconbtn" data-act="go" data-to="#/mira/chat?ask=${encodeURIComponent('Apakah ' + p.brand + ' ' + p.name + ' cocok untukku?')}" aria-label="Tanya Mira">${ic('bot')}</button><button class="btn out" style="flex:1;height:48px;font-size:14px" data-act="addcart" data-id="${id}">+ Keranjang</button><button class="btn" style="flex:1;height:48px;font-size:14px" data-act="buynow" data-id="${id}">Beli Sekarang</button></div></div>`;
}, { role: 'customer', after: () => { const t = $('#gtr'); if (t) t.addEventListener('scroll', () => { const c = $('#gcnt'); if (c) c.textContent = `[${Math.round(t.scrollLeft / t.clientWidth) + 1}/${t.children.length}]`; }, { passive: true }); } });
ACT.shade = d => { U.shade = d.c; rerender(); };
ACT.pq = d => { U.qty = Math.max(1, Math.min(20, U.qty + +d.d)); rerender(); };
ACT.ptab = d => { U.tab = d.t; rerender(); };
ACT.prf = d => { U.rf = d.f; rerender(); };
ACT.writerev2 = d => { const o = S.orders.find(x => x.user === S.session && x.status === 'selesai' && x.items.some(i => i.pid === d.id) && !(x.reviewed || []).includes(d.id)); if (o) go(`#/tulis-review/${o.id}/${d.id}`); else toast('Review bisa ditulis setelah pesanan produk ini selesai'); };
ACT.share = () => { const url = location.href; (navigator.clipboard?.writeText(url) || Promise.reject()).then(() => toast('Link produk disalin'), () => toast('Link: ' + url)); };
ACT.addcart = d => { const p = P(d.id); if ((p.stock[U.shade] ?? 0) < U.qty) return toast('Stok tidak cukup'); addToCart(d.id, U.shade, U.qty); toast(`${p.brand} masuk keranjang`); rerender(); };
ACT.buynow = d => { const p = P(d.id); if ((p.stock[U.shade] ?? 0) < U.qty) return toast('Stok tidak cukup'); S.cart.forEach(c => c.sel = false); addToCart(d.id, U.shade, U.qty); S.cart.find(c => c.pid === d.id && c.shade === U.shade).sel = true; save(); go('#/checkout'); };

/* ===================== Lihat review R.5 (Filter → Foto → Catatan → Rating) ===================== */
function revCard(r) {
  const p = P(r.pid);
  return `<article class="rrev"><div class="row" style="align-items:flex-start"><span class="ini" style="width:34px;height:34px">${esc(r.name[0])}</span><span class="grow"><span class="row between"><b style="font-size:13.5px">${esc(r.name)}</b><span class="tiny mut">${ago(r.date)}</span></span><span class="row" style="gap:6px;margin-top:5px;flex-wrap:wrap">${[r.undertone, r.shade ? shadeName(p, r.shade).replace(' · ', ' ') : '', OCCN2[r.occ]].filter(Boolean).map(t => `<span class="stag">${esc(t)}</span>`).join('')}</span></span></div>
  ${r.before || r.after ? `<p class="k">2. Foto</p><div class="ba">${r.before ? `<div class="ph"><img src="${r.before}" alt="Foto sebelum"><b>BEFORE</b></div>` : ''}${r.after ? `<div class="ph"><img src="${r.after}" alt="Foto sesudah"><b class="a">AFTER</b></div>` : ''}</div>` : ''}
  <p class="k">${r.before || r.after ? 3 : 2}. Catatan</p><p style="font-size:13px;line-height:1.55;margin:0">${esc(r.note)}</p>
  <p class="k">${r.before || r.after ? 4 : 3}. Rating</p><div class="row between"><span class="row" style="gap:6px">${stars(r.rating, 17)} <b style="font-size:13px">${r.rating.toFixed(1)}</b></span><button style="font-size:12px;font-weight:600;color:var(--mut)" data-act="helpful" data-id="${r.id}">Membantu (${r.help})</button></div></article>`;
}
const OCCN2 = { kondangan: 'Kondangan', daily: 'Sehari-hari', wisuda: 'Wisuda', party: 'Party', date: 'Date', photoshoot: 'Photoshoot' };
ACT.helpful = d => { const r = S.reviews.find(x => x.id === d.id); r.help++; save(); rerender(); };
route('/review/:pid', ({ pid }) => {
  const p = P(pid); U.rf = U.rf || 'Before–After'; U.rs = U.rs || 'foto'; U.rsh = U.rsh ?? '';
  const st = revStats(pid); let list = S.reviews.filter(r => r.pid === pid);
  const subKey = ['Undertone', 'Acara', 'Kondisi kulit'].includes(U.rf) ? U.rf : p.shades.length ? 'Shade' : null; const sub = { Undertone: ['Warm', 'Neutral', 'Cool'], Acara: ['kondangan', 'daily', 'wisuda', 'party'], 'Kondisi kulit': ['Berminyak', 'Kering', 'Kombinasi', 'Normal'], Shade: p.shades.map(s => s.code) }[subKey];
  if (U.rf === 'Before–After') list = list.filter(r => r.before && r.after);
  if (sub && U.rsh) list = list.filter(r => subKey === 'Undertone' ? r.undertone === U.rsh : subKey === 'Acara' ? r.occ === U.rsh : subKey === 'Shade' ? r.shade === U.rsh : r.skin === U.rsh);
  list.sort(U.rs === 'baru' ? (a, b) => b.date.localeCompare(a.date) : U.rs === 'foto' ? (a, b) => (!!b.after - !!a.after) || b.date.localeCompare(a.date) : (a, b) => b.help - a.help);
  return `<div class="phone"><div class="rhd"><button class="iconbtn" data-act="back" data-fb="#/produk/${pid}" aria-label="Kembali">${ic('back', 18)}</button><span><b style="font-size:17px">Review Produk</b><br><span class="tiny mut">${st.total.toLocaleString('id-ID')} review · ${st.withPhoto} dengan foto</span></span></div><div class="scroll pad">
  <a class="row" style="background:var(--soft);border-radius:16px;padding:10px 12px" href="#/produk/${pid}"><span class="thumb" style="width:52px;height:52px">${packshot(p)}</span><span class="grow"><span class="bname" style="font-size:10.5px">${esc(p.brand)}</span><br><b style="font-size:13px">${esc(p.name)}</b><br><span class="tiny row" style="gap:4px;font-weight:600">${icFill('star', 13)} ${p.rating} rata-rata</span></span></a>
  <p style="font-size:14px;font-weight:700;color:var(--pink);margin:16px 0 10px">1. Filter kategori</p><div class="chips">${['Semua', 'Before–After', 'Shade', 'Undertone', 'Acara', 'Kondisi kulit'].map(f => `<button class="chip s ${U.rf === f ? 'on' : ''}" data-act="rvf" data-f="${f}">${U.rf === f && f !== 'Semua' ? ic('check', 13) : ''}${f}</button>`).join('')}</div>
  <div class="row" style="gap:8px;margin:12px 0 14px;flex-wrap:wrap">${sub ? `<select class="ddown" data-ch="rsh" aria-label="Sub filter"><option value="">${subKey}: Semua</option>${sub.map(v => `<option value="${v}" ${U.rsh === v ? 'selected' : ''}>${subKey}: ${subKey === 'Shade' ? esc(shadeName(p, v).replace(' · ', ' ')) : OCCN2[v] || v}</option>`).join('')}</select>` : ''}<select class="ddown" data-ch="rsort" aria-label="Urutkan">${[['foto', 'Foto terbaru'], ['baru', 'Terbaru'], ['bantu', 'Paling membantu']].map(([v, l]) => `<option value="${v}" ${U.rs === v ? 'selected' : ''}>Urutkan: ${l}</option>`).join('')}</select></div>
  ${list.map(revCard).join('') || `<div class="empty"><p>Belum ada review untuk filter ini.</p></div>`}</div>
  <div class="bar"><button class="btn" data-act="writerev2" data-id="${pid}">${ic('edit', 18)} Tulis Review</button></div></div>`;
}, { role: 'customer' });
ACT.rvf = d => { U.rf = d.f; U.rsh = ''; rerender(); };
INP.rsh = v => { U.rsh = v; rerender(); };
INP.rsort = v => { U.rs = v; rerender(); };

/* ===================== Tulis review S.10 (Produk → Filter → Foto → Catatan → Rating) ===================== */
route('/tulis-review/:oid/:pid', ({ oid, pid }) => {
  const p = P(pid); const o = S.orders.find(x => x.id === oid); if (!o) { go('#/pesanan'); return null; } const it = o.items.find(i => i.pid === pid);
  const f = U.f || (U.f = { occ: '', und: me().scan?.undertone || '', before: '', after: '', note: '', rating: 0, err: '' });
  const up = k => `<label class="upl">${f[k] ? `<img src="${f[k]}" alt="Foto ${k}"><b style="position:absolute;top:8px;left:8px;background:${k === 'after' ? 'var(--pink)' : 'rgba(42,22,32,.75)'};color:#fff;font-size:10px;letter-spacing:.06em;border-radius:999px;padding:3px 9px">${k.toUpperCase()}</b>` : `<span class="ib">${ic('cam', 22)}</span><b>Tambah foto ${k.toUpperCase()}</b><span>${k === 'before' ? 'sebelum' : 'setelah'} pemakaian</span>`}<input type="file" accept="image/*" data-ch="rphoto" data-k="${k}" aria-label="Upload foto ${k}"></label>`;
  const dt = new Date(o.date); dt.setDate(dt.getDate() + 3);
  return `<div class="phone"><div class="rhd"><button class="iconbtn" data-act="back" data-fb="#/pesanan/${oid}" aria-label="Kembali">${ic('back', 18)}</button><span><b style="font-size:17px">Tulis Review</b><br><span class="tiny mut">Dapat +50 poin dengan foto before–after</span></span></div><div class="scroll pad">
  <p class="nstep" style="margin-top:6px"><i>1</i>Produk</p><div class="row" style="background:var(--soft);border-radius:16px;padding:10px 12px"><span class="thumb" style="width:56px;height:56px">${packshot(p)}</span><span class="grow"><span class="bname" style="font-size:10.5px">${esc(p.brand)}</span><br><b style="font-size:13px">${esc(p.name)}</b><br><span class="tiny mut">${it.shade !== '-' ? 'Shade ' + esc(shadeName(p, it.shade).replace(' · ', ' ')) + ' · ' : ''}Diterima ${dt.getDate()} ${BULAN[dt.getMonth()]}</span></span></div>
  <p class="nstep"><i>2</i>Filter kategori review</p><p class="small mut" style="margin:0 0 8px">Acara</p><div class="chips">${['Sehari-hari', 'Kondangan', 'Wisuda', 'Party'].map(v => `<button class="chip s ${f.occ === v ? 'on' : ''}" data-act="rset" data-k="occ" data-v="${v}">${f.occ === v ? ic('check', 13) : ''}${v}</button>`).join('')}</div>
  <p class="small mut" style="margin:14px 0 8px">Undertone</p><div class="chips">${['Cool', 'Neutral', 'Warm'].map(v => `<button class="chip s ${f.und === v ? 'on' : ''}" data-act="rset" data-k="und" data-v="${v}">${f.und === v ? ic('check', 13) : ''}${v}</button>`).join('')}</div>
  <p class="nstep"><i>3</i>Foto before & after</p><div class="ba">${up('before')}${up('after')}</div><p class="small mut" style="margin:10px 0 0;font-size:12px">Tips: foto di cahaya yang sama untuk before dan after supaya hasilnya terlihat jelas.</p>
  <p class="nstep"><i>4</i>Catatan</p><div style="border:2px solid var(--pink);border-radius:16px;padding:12px 14px"><textarea style="width:100%;border:0;outline:0;resize:none;min-height:80px;font-size:13.5px;line-height:1.55;background:transparent" maxlength="500" data-in="rnote" placeholder="Ceritakan pengalamanmu: warna, ketahanan, kenyamanan…" aria-label="Catatan">${esc(f.note)}</textarea><p class="tiny mut" style="text-align:right;margin:4px 0 0" id="rcount">${f.note.length}/500</p></div>
  <p class="nstep"><i>5</i>Rating</p><div class="row" style="gap:8px">${[1, 2, 3, 4, 5].map(n => `<button data-act="rrate" data-n="${n}" aria-label="${n} bintang">${icFill('star', 36, n <= f.rating ? '#E8A33D' : '#F6C9D7')}</button>`).join('')}<b class="pink" style="font-size:14px;margin-left:4px">${['', 'Kurang', 'Biasa', 'Oke', 'Suka', 'Suka banget!'][f.rating]}</b></div>
  ${f.err ? `<p class="err" style="margin-top:12px">${f.err}</p>` : ''}</div><div class="bar"><button class="btn" data-act="rsubmit" data-oid="${oid}" data-pid="${pid}">Kirim Review</button></div></div>`;
}, { role: 'customer' });
ACT.rset = d => { U.f[d.k] = U.f[d.k] === d.v ? '' : d.v; rerender(); };
ACT.rrate = d => { U.f.rating = +d.n; rerender(); };
INP.rnote = v => { U.f.note = v; const c = $('#rcount'); if (c) c.textContent = v.length + '/500'; };
INP.rphoto = (v, el) => { const file = el.files[0]; if (!file) return; const k = el.dataset.k; const img = new Image(); const rd = new FileReader(); rd.onload = () => { img.onload = () => { const c = document.createElement('canvas'); const s = 480 / Math.max(img.width, img.height); c.width = img.width * Math.min(1, s); c.height = img.height * Math.min(1, s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); U.f[k] = c.toDataURL('image/jpeg', .8); rerender(); }; img.src = rd.result; }; rd.readAsDataURL(file); };
ACT.rsubmit = d => {
  const f = U.f; if (!f.occ || !f.und) { f.err = 'Pilih kategori acara dan undertone dulu.'; return rerender(); } if (f.note.trim().length < 10) { f.err = 'Catatan minimal 10 karakter.'; return rerender(); } if (!f.rating) { f.err = 'Pilih rating dulu.'; return rerender(); }
  const u = me(); const o = S.orders.find(x => x.id === d.oid); const it = o.items.find(i => i.pid === d.pid);
  S.reviews.unshift({ id: uid('r'), pid: d.pid, name: u.name.split(' ')[0] + ' ' + ((u.name.split(' ')[1] || '')[0] || '') + '.', skin: u.profile?.concerns?.includes('Komedo') ? 'Berminyak' : 'Normal', occ: { Kondangan: 'kondangan', 'Sehari-hari': 'daily', Wisuda: 'wisuda', Party: 'party' }[f.occ], undertone: f.und, shade: it.shade !== '-' ? it.shade : '', before: f.before, after: f.after, note: f.note.trim(), rating: f.rating, help: 0, date: new Date().toISOString() });
  o.reviewed = [...(o.reviewed || []), d.pid]; u.points = (u.points || 0) + (f.before && f.after ? 50 : 10); save();
  toast(f.before && f.after ? 'Review terkirim! +50 poin' : 'Review terkirim! +10 poin'); U.rf = 'Semua'; go('#/review/' + d.pid);
};
