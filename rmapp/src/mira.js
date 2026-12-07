/* ===================== Mira AI (simulasi) — AI.1 … AI.6, AI.1b, S.7 ===================== */
const OCC = [['daily', 'Sehari-hari', 'sun', 'Kuliah & kerja'], ['kondangan', 'Kondangan', 'gift', 'Wedding guest'], ['wisuda', 'Wisuda', 'cap', 'Tahan lama di foto'], ['date', 'Date night', 'moon', 'Soft & romantis'], ['party', 'Party', 'spark', 'Glam & berani'], ['photoshoot', 'Photoshoot', 'cam', 'HD & matte']];
const OCCN = k => (OCC.find(o => o[0] === k) || [, 'Sehari-hari'])[1];
const LOOKS = [['natural', 'Natural'], ['softglam', 'Soft glam'], ['bold', 'Bold'], ['korean', 'Korean glow'], ['thai', 'Thailand look']];
const LOOKN = k => (LOOKS.find(l => l[0] === k) || [, ''])[1];
const NEEDS = [['Base', ['Wajah']], ['Mata', ['Mata']], ['Bibir', ['Bibir']], ['Pipi', ['Pipi']], ['Skincare', ['Skincare']]];
const MF = [['budget', 'Budget < Rp100rb', p => p.price < 100000], ['transferproof', 'Transferproof', p => p.tags.includes('transferproof')], ['tahan12', 'Tahan 12 jam', p => p.tags.includes('tahan12')], ['halal', 'Halal', p => p.tags.includes('halal')], ['noncomedo', 'Non-comedogenic', p => p.tags.includes('noncomedo')]];
const M = () => { S.mira = S.mira || {}; const m = S.mira; m.filters = m.filters || []; m.needs = m.needs || ['Base', 'Mata', 'Bibir']; m.look = m.look || 'natural'; return m; };
const logAI = (kind, extra = {}) => { S.aiSessions.push({ id: uid('ai'), user: S.session, date: new Date().toISOString(), kind, occ: M().occ || 'daily', complaint: (me()?.scan?.cond || []).slice().sort((a, b) => b[1] - a[1])[0]?.[0]?.replace('Minyak di T-zone', 'Minyak T-zone')?.replace('Pori terlihat', 'Pori besar') || 'Shade foundation', recs: 0, carted: 0, ...extra }); save(); return S.aiSessions[S.aiSessions.length - 1]; };
const mtop = (title, sub, n, fb, right = '') => `<div class="rhd"><button class="iconbtn" data-act="back" data-fb="${fb}" aria-label="Kembali">${ic('back', 18)}</button><span class="grow"><b style="font-size:17px">${title}</b><br><span class="tiny mut">${sub}</span></span>${right}</div>${n ? `<div class="segs">${[1, 2, 3].map(k => `<i class="${k <= n ? 'on' : ''}"></i>`).join('')}</div>` : ''}`;
const mbub = html => `<div class="mbubble"><span class="dotg"></span><div class="bx">${html}</div></div>`;
const nick = () => esc(me().profile?.nick || me().name.split(' ')[0]);

/* AI.1 — pertanyaan acara, selalu muncul pertama saat Mira dibuka */
route('/mira', () => {
  const m = M();
  return `<div class="phone">${mtop('Konsultasi Mira', 'Langkah 1 dari 3', 1, '#/home')}<div class="scroll pad" style="padding-top:8px">
  ${mbub(`Hai ${nick()}! Sebelum mulai, mau makeup untuk acara apa hari ini?`)}
  <p style="font-size:15px;font-weight:700;margin:20px 0 10px">Acaranya apa?</p><div class="ogrid2" style="gap:10px">${OCC.map(([k, l, i, s]) => `<button class="mopt ${m.occ === k ? 'on' : ''}" data-act="mocc" data-k="${k}"><span class="ib">${ic(i, 18)}</span><span><b>${l}</b><span>${s}</span></span>${m.occ === k ? `<i class="tick">${ic('check', 13)}</i>` : ''}</button>`).join('')}</div>
  <p style="font-size:15px;font-weight:700;margin:22px 0 10px">Mau look seperti apa?</p><div class="chips">${LOOKS.map(([k, l]) => `<button class="chip ${m.look === k ? 'on' : ''}" data-act="mlook" data-k="${k}">${m.look === k ? ic('check', 14) : ''}${l}</button>`).join('')}</div>
  <p style="font-size:15px;font-weight:700;margin:22px 0 10px">Yang mau dicari</p><div class="chips">${NEEDS.map(([k]) => `<button class="chip ${m.needs.includes(k) ? 'on' : ''}" data-act="mneed" data-k="${k}">${m.needs.includes(k) ? ic('check', 14) : ''}${k}</button>`).join('')}</div>
  <div style="height:22px"></div><button class="btn" data-act="mnext" ${m.occ ? '' : 'disabled'}>${ic('spark', 18)} Lanjut</button>
  <button class="link" style="display:block;margin:16px auto 0;font-size:13px" data-act="mskip">Lewati, langsung chat dengan Mira</button></div></div>`;
}, { role: 'customer' });
ACT.mocc = d => { M().occ = d.k; save(); rerender(); };
ACT.mlook = d => { M().look = d.k; save(); rerender(); };
ACT.mneed = d => { const n = M().needs; const i = n.indexOf(d.k); i >= 0 ? (n.length > 1 ? n.splice(i, 1) : toast('Pilih minimal satu')) : n.push(d.k); save(); rerender(); };
ACT.mnext = () => { if (!M().occ) return toast('Pilih acaranya dulu'); go(me().scan ? '#/mira/data' : '#/mira/scan?from=mira'); };
ACT.mskip = () => { U.cid = null; go('#/mira/chat'); };

/* AI.2 — pakai scan terakhir atau scan lagi (opsional) */
const summaryBar = () => { const m = M(); return `<div class="sumbar">${ic('spark', 16)}<span class="grow">Acara: ${OCCN(m.occ)} · Look: ${LOOKN(m.look)} · ${m.needs.join(', ')}</span><a href="#/mira" style="font-weight:700">Ubah</a></div>`; };
route('/mira/data', () => {
  const u = me(); const sc = u.scan; const m = M(); if (!m.occ) { go('#/mira'); return null; } U.pick = U.pick || (sc ? 'last' : 'scan');
  const days = sc ? Math.round((Date.now() - new Date(sc.date)) / 864e5) : 0;
  return `<div class="phone">${mtop('Konsultasi Mira', 'Langkah 2 dari 3 · Data kulit', 2, '#/mira')}<div class="scroll pad" style="padding-top:8px">
  ${mbub('Mau pakai hasil scan terakhir, atau scan wajah lagi? Scan ulang bikin rekomendasi lebih akurat kalau kondisi kulitmu sedang berubah.')}
  <div class="col" style="margin-top:16px;gap:12px">${sc ? `<button class="radio2 ${U.pick === 'last' ? 'on' : ''}" data-act="mpick" data-k="last"><span class="row"><span class="radio ${U.pick === 'last' ? 'on' : ''}"></span><span><b style="font-size:15px">Pakai hasil scan terakhir</b><br><span class="tiny mut row" style="gap:4px">${ic('clock', 12)} Discan ${fshort(sc.date)} · ${days ? days + ' hari lalu' : 'hari ini'}</span></span></span>
   <span style="display:block;background:#fff;border-radius:14px;padding:12px;margin-top:12px"><span class="row"><span style="width:40px;height:40px;border-radius:20px;background:${(TONES.find(t => t[0] === sc.tone) || TONES[2])[1]};border:3px solid var(--blush);flex:none"></span><span><b style="font-size:14px">${sc.undertone} · ${sc.tone}</b><br><span class="tiny mut">Shade foundation: ${sc.toneCode} ${sc.tone}</span></span></span><span class="row" style="gap:6px;margin-top:10px;flex-wrap:wrap">${sc.cond.slice().sort((a, b) => b[1] - a[1]).slice(0, 3).map(([n, v]) => `<span class="stag">${n.replace('Minyak di T-zone', 'Minyak T-zone')}${v < 40 ? ' ringan' : ''}</span>`).join('')}</span></span></button>` : ''}
  <button class="radio2 ${U.pick === 'scan' ? 'on' : ''}" data-act="mpick" data-k="scan"><span class="row"><span class="radio ${U.pick === 'scan' ? 'on' : ''}"></span><span style="width:40px;height:40px;border-radius:12px;background:var(--soft);color:var(--pink);display:grid;place-items:center">${ic('cam', 20)}</span><span><b style="font-size:15px">Scan wajah lagi</b><br><span class="tiny mut">± 10 detik pakai kamera depan</span></span></span></button></div>
  <div class="tip" style="background:#fff;border:1px solid var(--line)">${ic('info', 16)}<span>Belum pernah scan? Mira langsung membuka Scan Wajah, atau pakai data dari Personalisasi.</span></div>
  <div style="margin-top:14px">${summaryBar()}</div></div>
  <div class="bar"><button class="btn" data-act="mdata">${U.pick === 'scan' ? ic('scan', 18) + ' Mulai Scan Wajah' : 'Lanjut ke Rekomendasi'}</button></div></div>`;
}, { role: 'customer' });
ACT.mpick = d => { U.pick = d.k; rerender(); };
ACT.mdata = () => { if (U.pick === 'scan') go('#/mira/scan?from=mira'); else { M().cid = null; M().recChat = []; save(); go('#/mira/rekomendasi'); } };

/* AI.3 — scan wajah (opsional) */
route('/mira/scan', (_, q) => {
  const from = q.from || 'mira'; const st = U.st || 'idle';
  return `<div class="phone" style="background:#2A1620"><div class="camv"><video id="vid" autoplay playsinline muted></video>
  <div style="position:absolute;top:0;left:0;right:0;display:flex;gap:10px;align-items:center;padding:12px 16px;color:#fff;z-index:2"><button class="iconbtn" style="background:rgba(255,255,255,.12);border:0;color:#fff" data-act="back" data-fb="${from === 'onb' ? '#/personalisasi/2' : '#/mira/data'}" aria-label="Kembali">${ic('back', 18)}</button><span class="grow"><b style="font-size:17px">Scan Wajah</b><br><span style="font-size:12px;opacity:.75">${from === 'onb' ? 'Personalisasi · Profil Kulit' : 'Opsional · Langkah 2 dari 3'}</span></span><button class="iconbtn" style="background:rgba(255,255,255,.12);border:0;color:#fff" data-act="scanhelp" aria-label="Bantuan">${ic('help', 18)}</button></div>
  <svg id="faceil" width="220" height="300" viewBox="0 0 220 300" style="position:absolute;top:186px;opacity:.55" aria-hidden="true"><ellipse cx="110" cy="130" rx="88" ry="112" fill="#3E2533"/><path d="M10 300c10-60 50-80 100-80s90 20 100 80z" fill="#3E2533"/>${[[110, 70], [78, 110], [142, 110], [110, 150], [62, 170], [158, 170], [92, 196], [128, 196]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#E8478B"/>`).join('')}</svg>
  <div class="oval"></div>${st === 'run' ? '<div class="scanl"></div>' : ''}
  <span class="st"><i></i><span id="camst">${st === 'run' ? 'Memindai wajah… 0%' : 'Siap memindai'}</span></span>
  <div class="chk">${['Cahaya cukup', 'Wajah lurus', 'Lepas kacamata'].map((t, k) => `<span>${k === 2 ? ic('help', 12) : ic('check', 12)} ${t}</span>`).join('')}</div></div>
  <div class="camsheet"><b style="font-size:18px">${st === 'run' ? 'Tahan posisi sebentar…' : 'Posisikan wajah di dalam garis'}</b><p class="mut" style="font-size:13px;line-height:1.5;margin:8px 0 18px">Pakai kamera depan, cahaya terang dan tanpa filter. Foto hanya dipakai untuk analisis dan tidak disimpan.</p>
  ${st === 'run' ? `<div class="meter"><i id="scanp" style="width:0%"></i></div><p class="tiny mut" id="scanl" style="text-align:center;margin:10px 0 0">Mendeteksi titik wajah…</p>` : `<div class="row" style="gap:12px"><label class="btn out" style="flex:1;position:relative">${ic('img', 18)} Upload Foto<input type="file" accept="image/*" data-ch="scanup" style="position:absolute;inset:0;opacity:0" aria-label="Upload foto wajah"></label><button class="btn" style="flex:1" data-act="scango" data-from="${from}">${ic('cam', 18)} Ambil Foto</button></div>`}</div></div>`;
}, { role: 'customer', after: (_, q) => {
  const v = $('#vid'); if (!v) return;
  if (navigator.mediaDevices?.getUserMedia) navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } }).then(s => { if (!document.body.contains(v)) return s.getTracks().forEach(t => t.stop()); window._stream = s; v.srcObject = s; const f = $('#faceil'); if (f) f.style.display = 'none'; }).catch(() => { const e = $('#camst'); if (e && U.st !== 'run') e.textContent = 'Kamera tidak tersedia · mode simulasi'; });
  if (U.st === 'run') {
    const steps = ['Mendeteksi titik wajah…', 'Membaca warna kulit…', 'Menentukan undertone…', 'Menganalisis kondisi kulit…', 'Menyusun hasil…']; let p = 0;
    const t = setInterval(() => { p += 4; const b = $('#scanp'); if (b) b.style.width = p + '%'; const c = $('#camst'); if (c) c.textContent = `Memindai wajah… ${p}%`; const l = $('#scanl'); if (l) l.textContent = steps[Math.min(4, Math.floor(p / 20))]; if (p >= 100) { clearInterval(t); finishScan(q.from); } }, 110); timers.push(t);
  }
} });
ACT.scango = d => { U.st = 'run'; render(); };
INP.scanup = () => { toast('Foto diterima, menganalisis…'); U.st = 'run'; render(); };
ACT.scanhelp = () => toast('Tips: cahaya alami dari depan, wajah polos tanpa makeup, lepas kacamata.');
function finishScan(from) {
  const u = me(); const prev = u.scan; const r = (a, b) => Math.round(a + Math.random() * (b - a));
  const tone = u.profile?.tone || prev?.tone || 'Light Medium'; const und = u.profile?.undertone || prev?.undertone || 'Warm';
  u.scan = { date: new Date().toISOString(), undertone: und, tone, toneCode: UCH(und) + TCODE(tone), cond: [['Minyak di T-zone', r(50, 72)], ['Pori terlihat', r(42, 60)], ['Kusam', r(22, 40)], ['Kemerahan', r(5, 18)], ['Jerawat', r(3, 14)]], acc: r(89, 96), fromScan: true };
  logAI('scan'); save(); U.st = null;
  go(from === 'onb' ? '#/personalisasi/hasil?from=scan' : '#/mira/hasil');
}

/* AI.4 — hasil analisis wajah setelah scan ulang */
route('/mira/hasil', () => {
  const u = me(); if (!u.scan) { go('#/mira/scan'); return null; }
  return `<div class="phone">${mtop('Hasil Analisis AI', 'Langkah 2 dari 3 · Scan selesai', 2, '#/mira/data')}<div class="scroll pad" style="padding-top:8px">${hasilBody(u)}</div>
  <div class="bar"><button class="btn out" style="flex:0 0 132px" data-act="go" data-to="#/mira/scan?from=mira">${ic('refresh', 18)} Scan Ulang</button><button class="btn" style="flex:1" data-act="mtorec">Lihat Rekomendasi</button></div></div>`;
}, { role: 'customer' });
ACT.mtorec = () => { const m = M(); m.cid = null; m.recChat = []; save(); go(m.occ ? '#/mira/rekomendasi' : '#/mira'); };

/* AI.5 — 10 rekomendasi + checklist + filter lanjutan + chat di halaman rekomendasi */
const recList = () => {
  const m = M(); const cats = m.needs.flatMap(n => (NEEDS.find(x => x[0] === n) || [, []])[1]); const avoidSens = me().profile?.sensitive === 'Ya';
  let list = S.products.filter(p => p.cat !== 'Tools' && (cats.includes(p.cat) || cats.length === 0)).map(p => ({ p, s: matchScore(p, { occ: m.occ, look: m.look }) }));
  if (list.length < 10) list = list.concat(S.products.filter(p => p.cat !== 'Tools' && !list.some(x => x.p.id === p.id)).map(p => ({ p, s: matchScore(p, { occ: m.occ, look: m.look }) - 8 })));
  m.filters.forEach(k => { const f = MF.find(x => x[0] === k); list = list.filter(x => f[2](x.p)); });
  if (avoidSens) list.forEach(x => { if (!x.p.tags.includes('noncomedo')) x.s -= 3; });
  list.sort((a, b) => b.s - a.s); let top = 97; return list.slice(0, 10).map(x => { top = Math.min(top - 1 - (x.s < 85 ? 1 : 0), x.s); return { p: x.p, s: Math.max(70, top) }; });
};
const shadeLine = p => { if (!p.shades.length) return esc(p.cat); const s = p.shades.find(x => x.code === bestShade(p)); return `${['Wajah', 'Bibir'].includes(p.cat) && s.code !== s.name ? 'Shade ' + esc(s.code) + ' · ' : p.cat === 'Mata' ? 'Warna ' : 'Shade '}${esc(s.name)}`; };
route('/mira/rekomendasi', () => {
  const m = M(); if (!m.occ) { go('#/mira'); return null; } const u = me(); const list = recList();
  if (!U.sel) { U.sel = list.slice(0, 3).map(x => x.p.id); if (!U.logged) { U.ses = logAI('chat', { recs: list.length }); U.logged = 1; } }
  const sel = U.sel.filter(id => list.some(x => x.p.id === id)); const tot = sel.reduce((a, id) => a + P(id).price, 0); const allOn = list.length && sel.length === list.length;
  const chat = m.recChat || []; const row = ({ p, s }) => { const on = sel.includes(p.id); return `<div class="recrow ${on ? 'on' : ''}"><button data-act="mtog" data-id="${p.id}" aria-label="Pilih ${esc(p.name)}">${check(on)}</button><a class="im" href="#/produk/${p.id}">${packshot(p)}</a><a class="grow" href="#/produk/${p.id}" style="min-width:0"><span class="bname" style="font-size:10.5px;color:var(--ink)">${esc(p.brand)}</span><br><b style="font-size:13px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.name)}</b><span class="tiny mut">${shadeLine(p)}</span><br><b style="font-size:13px;color:var(--pink)">${rp(p.price)}</b></a><span class="pc2">${s}% cocok</span></div>`; };
  return `<div class="phone">${mtop('Rekomendasi Mira', 'Langkah 3 dari 3', 3, '#/mira/data', `<button class="iconbtn" data-act="mhist" aria-label="Riwayat chat">${ic('clock', 18)}</button>`)}<div class="scroll pad" style="padding-top:4px" data-keep="rec">
  <div class="row" style="gap:6px;flex-wrap:wrap"><span class="stag" style="background:var(--plum);color:#fff;font-size:12px;padding:4px 10px">${OCCN(m.occ)}</span><span class="stag" style="background:var(--plum);color:#fff;font-size:12px;padding:4px 10px">${LOOKN(m.look)}</span>${u.scan ? `<span class="stag" style="background:var(--plum);color:#fff;font-size:12px;padding:4px 10px">${u.scan.undertone} · ${u.scan.toneCode}</span>` : ''}<a class="link" style="margin-left:auto;font-size:13px" href="#/mira">Ubah</a></div>
  <div style="margin-top:14px">${mbub(`Aku temukan ${list.length} produk yang cocok. Centang yang mau kamu beli, nanti langsung masuk keranjang.`)}</div>
  <div class="row between" style="margin:14px 0 10px"><button class="row" style="gap:10px;font-size:13.5px;font-weight:600" data-act="mall">${check(allOn)} Pilih semua</button><span class="mut" style="font-size:12.5px">${list.length} produk</span></div>
  <div class="col" style="gap:10px">${list.slice(0, 3).map(row).join('')}
  <div class="filtq"><p style="font-size:13.5px;font-weight:700;margin:0 0 10px;display:flex;gap:8px;align-items:center"><span class="dotg" style="width:8px;height:8px;border-radius:4px;background:var(--ok)"></span>Mau aku persempit lagi biar makin pas?</p><div class="chips" style="gap:6px">${MF.map(([k, l]) => `<button class="chip s ${m.filters.includes(k) ? 'on' : ''}" data-act="mfil" data-k="${k}">${m.filters.includes(k) ? ic('check', 12) : ''}${l}</button>`).join('')}</div></div>
  ${list.slice(3).map(row).join('')}${list.length ? '' : `<div class="empty">Tidak ada produk yang memenuhi semua filter. Coba lepas salah satu filter.</div>`}</div>
  <div class="filtq" style="margin-top:14px"><p style="font-size:12.5px;font-weight:600;margin:0 0 10px">${ic('bot', 15)} Masih ragu? Tanya Mira soal produk di atas</p><div class="qchips">${['Kenapa cocok?', 'Yang lebih murah?', 'Tahan berapa jam?'].map(t => `<button data-act="rqs" data-t="${t}">${t}</button>`).join('')}</div></div>
  ${chat.length ? `<div class="col" style="gap:10px;margin-top:14px">${chat.slice(-6).map(msgHTML).join('')}${U.typing ? `<div class="bub" style="color:var(--mut)">Mira sedang mengetik…</div>` : ''}</div>${m.cid ? `<a class="link" style="display:block;text-align:center;font-size:12.5px;margin-top:10px" href="#/mira/chat/${m.cid}">Buka percakapan penuh →</a>` : ''}` : ''}
  <div class="cin" style="margin-top:14px"><button class="camb" data-act="go" data-to="#/mira/scan?from=mira" aria-label="Scan">${ic('cam', 18)}</button><div class="box2"><input id="rmsg" placeholder="Tanya Mira apa saja..." data-enter="rsend" aria-label="Pesan untuk Mira">${ic('mic', 17)}</div><button class="send" data-act="rsend" aria-label="Kirim">${ic('send', 18)}</button></div></div>
  <div class="bar"><div class="grow"><span class="mut" style="font-size:12.5px">${sel.length} produk dipilih</span><br><b style="font-size:20px;font-weight:800">${rp(tot)}</b></div><button class="btn" style="width:186px" data-act="mcart" ${sel.length ? '' : 'disabled'}>+ Keranjang (${sel.length})</button></div>
  ${U.ov === 'hist' ? histDrawer() : ''}</div>`;
}, { role: 'customer' });
ACT.mtog = d => { const i = U.sel.indexOf(d.id); i >= 0 ? U.sel.splice(i, 1) : U.sel.push(d.id); rerender(); };
ACT.mall = () => { const ids = recList().map(x => x.p.id); U.sel = U.sel.length === ids.length ? [] : ids; rerender(); };
ACT.mfil = d => { const f = M().filters; const i = f.indexOf(d.k); i >= 0 ? f.splice(i, 1) : f.push(d.k); save(); rerender(); };
ACT.mcart = () => { const list = recList(); const sel = U.sel.filter(id => list.some(x => x.p.id === id)); sel.forEach(id => addToCart(id, bestShade(P(id)))); if (U.ses) { U.ses.carted = sel.length; save(); } toast(sel.length + ' produk masuk keranjang'); go('#/cart'); };
ACT.mhist = () => { U.ov = 'hist'; U.hq = ''; rerender(); };
const rsendText = t => { const m = M(); if (!t.trim()) return; let c = S.chats.find(x => x.id === m.cid); if (!c) { c = { id: uid('c'), user: S.session, title: `Look ${OCCN(m.occ).toLowerCase()} ${LOOKN(m.look).toLowerCase()}`, date: new Date().toISOString(), msgs: [] }; S.chats.push(c); m.cid = c.id; } m.recChat = c.msgs; c.msgs.push({ from: 'user', text: t }); c.date = new Date().toISOString(); U.typing = 1; save(); rerender(); setTimeout(() => { c.msgs.push(miraReply(t, recList().map(x => x.p))); U.typing = 0; save(); if (location.hash.includes('rekomendasi')) { rerender(); window.scrollTo(0, document.body.scrollHeight); } }, 750); };
ACT.rqs = d => rsendText(d.t);
ACT.rsend = () => { const i = $('#rmsg'); const v = i.value; i.value = ''; rsendText(v); };

/* Mesin balasan Mira (rule-based) */
function miraReply(text, pool) {
  const t = text.toLowerCase(); const u = me(); const sc = u.scan; const fromRec = !!pool; pool = pool && pool.length ? pool : S.products.filter(p => p.cat !== 'Tools');
  if (/kenapa cocok/.test(t) && fromRec) { const p = pool[0]; return { from: 'mira', text: `${esc(p.brand)} ${esc(p.name)} paling cocok karena ${p.base ? `shade-nya pas dengan kulit ${sc?.tone || ''} undertone ${sc?.undertone || ''}` : 'warnanya sesuai undertone kamu'}${p.tags.includes('noncomedo') ? ', non-comedogenic untuk T-zone berminyak' : ''}${p.tags.includes('tahan12') ? ', dan tahan sampai 12 jam' : ''}.`, pids: [p.id] }; }
  if (/lebih murah|murah/.test(t) && fromRec) { const l = pool.slice().sort((a, b) => a.price - b.price).slice(0, 3); return { from: 'mira', text: 'Ini pilihan yang paling hemat dari rekomendasimu:', pids: l.map(p => p.id) }; }
  if (/berapa jam|tahan berapa/.test(t)) { const l = pool.filter(p => p.tags.includes('tahan12')).slice(0, 3); return { from: 'mira', text: `Produk dengan label "Tahan 12 jam" bertahan dari pagi sampai malam. Kunci dengan setting spray supaya makin awet.`, pids: l.map(p => p.id) }; }
  const cat = /lip|bibir|lipstik|lipstick|tint/.test(t) ? 'Bibir' : /foundation|cushion|bedak|powder|base|concealer/.test(t) ? 'Wajah' : /blush|pipi/.test(t) ? 'Pipi' : /mascara|mata|eyeliner|alis|eyeshadow/.test(t) ? 'Mata' : /serum|skincare|moistur|sunscreen|toner|jerawat|pembersih/.test(t) ? 'Skincare' : '';
  const bud = (t.match(/(\d{2,3})\s*(rb|ribu|k)/) || [])[1]; const max = bud ? +bud * 1000 : /murah|budget|hemat/.test(t) ? 100000 : 1e9;
  let list = pool.filter(p => (!cat || p.cat === cat) && p.price <= max);
  if (/tahan|awet|lama/.test(t)) list = list.filter(p => p.tags.includes('tahan12'));
  if (/transfer|nempel|masker/.test(t)) list = list.filter(p => p.tags.includes('transferproof'));
  if (/minyak|berminyak|komedo|pori/.test(t)) list = list.filter(p => p.tags.includes('noncomedo'));
  if (/halal/.test(t)) list = list.filter(p => p.tags.includes('halal'));
  const occ = OCC.find(o => t.includes(o[0]) || t.includes(o[1].toLowerCase()) || (o[0] === 'party' && /pesta|pesta/.test(t)))?.[0];
  list = list.sort((a, b) => matchScore(b, { occ: occ || M().occ }) - matchScore(a, { occ: occ || M().occ })).slice(0, 3);
  const named = S.products.find(p => t.includes(p.name.toLowerCase().slice(0, 14)) || (t.includes(p.brand.toLowerCase()) && t.includes(p.name.toLowerCase().split(' ')[0])));
  if (named) { const sh = bestShade(named); const s = matchScore(named, { occ: M().occ }); return { from: 'mira', text: `${esc(named.brand)} ${esc(named.name)} ${s >= 80 ? 'cocok' : 'cukup cocok'} untukmu (${s}% match).${sc && sh !== '-' ? ` Dengan undertone ${sc.undertone} ${sc.toneCode}, aku sarankan shade <b>${esc(shadeName(named, sh))}</b>.` : ''} ${named.tags.includes('tahan12') ? 'Formulanya tahan sampai 12 jam.' : ''}`, pids: [named.id] }; }
  if (/^(hai|halo|hi|hello|pagi|siang|malam)\b/.test(t)) return { from: 'mira', text: `Hai ${nick()}! Aku bisa bantu cari produk, shade, atau tips makeup sesuai acara. Mau tanya apa?` };
  if (/shade|warna|undertone|cocok untukku/.test(t) && !list.length) list = S.products.filter(p => p.base).slice(0, 2);
  if (/ide look|look/.test(t) && occ) { const l = S.products.filter(p => p.occ.includes(occ) && p.looks.includes('bold')).slice(0, 3); return { from: 'mira', text: `Ide look ${OCCN(occ).toLowerCase()} bold: base matte tahan lama, alis tegas, eyeliner sedikit wing, lalu lip cream merah bata atau plum. Produk yang bisa kamu pakai:`, pids: l.map(p => p.id) }; }
  if (/cara|tips|gimana|bagaimana|urutan|rutinitas/.test(t) && !list.length) return { from: 'mira', text: 'Urutan dasar: skincare → primer → base (cushion/foundation) → concealer → bedak → blush → mata → bibir. Tunggu skincare meresap 2–3 menit supaya base tidak menggumpal, lalu kunci dengan setting spray.' };
  if (!list.length) return { from: 'mira', text: `Hmm, aku belum menemukan produk yang pas dengan kriteria itu${bud ? ' di bawah ' + rp(max) : ''}. Coba longgarkan budget atau sebut jenis produknya (lip cream, cushion, blush…).` };
  const why = [/minyak|berminyak|pori/.test(t) && 'kulit berminyak', cat && cat !== 'Wajah' && `kategori ${cat.toLowerCase()}`, bud && `di bawah ${rp(max)}`, /tahan|awet/.test(t) && 'tahan lama', occ && OCCN(occ).toLowerCase()].filter(Boolean).join(', ');
  return { from: 'mira', text: `Siap! ${why ? 'Untuk ' + why : 'Berdasarkan profilmu'}${sc ? ` dengan undertone ${sc.undertone.toLowerCase()}` : ''}, ini ${list.length} pilihan terbaik:`, pids: list.map(p => p.id) };
}
const msgHTML = m => m.from === 'user' ? `<div class="bub me">${esc(m.text)}</div>` : `<div><div class="bub">${m.text}</div>${(m.pids || []).length ? `<div class="mcards" style="margin-top:10px">${m.pids.map(P).filter(Boolean).map(p => `<div class="mcard"><a class="im" href="#/produk/${p.id}">${packshot(p)}<span class="mb">Match ${matchScore(p, { occ: M().occ })}%</span></a><b>${esc(p.brand)} ${esc(p.name)}</b>${p.shades.length ? `<b style="font-weight:700">Shade: ${esc(p.shades.find(s => s.code === bestShade(p)).code)}</b>` : ''}<span class="pr">${rp(p.price)}</span><button class="add" data-act="chatcart" data-id="${p.id}">+ Keranjang</button></div>`).join('')}</div>` : ''}</div>`;
ACT.chatcart = d => { addToCart(d.id, bestShade(P(d.id))); toast('Masuk keranjang'); rerender(); };

/* AI.6 — riwayat chat (drawer ala GPT) */
const histDrawer = () => {
  const all = S.chats.filter(c => c.user === S.session).sort((a, b) => b.date.localeCompare(a.date)); const list = all.filter(c => !U.hq || c.title.toLowerCase().includes(U.hq.toLowerCase()));
  const grp = c => { const d = (Date.now() - new Date(c.date)) / 864e5; return d < 1 ? 'HARI INI' : d < 7 ? '7 HARI TERAKHIR' : d < 31 ? 'BULAN LALU' : 'LEBIH LAMA'; }; let last = ''; const u = me();
  return `<div class="overlay" data-act="closeov" style="justify-content:flex-start"><div class="drawer2" data-stop="1"><h2 class="serif" style="font-size:26px;font-weight:400;margin:0 0 16px">Riwayat Chat</h2>
  <button class="btn" style="height:46px" data-act="newchat">${ic('plus', 18)} Chat baru</button><div class="input" style="height:44px;margin:12px 0 4px;background:var(--soft);border:0">${ic('search', 16)}<input placeholder="Cari percakapan" value="${esc(U.hq || '')}" data-in="hq" id="hqi" aria-label="Cari percakapan"></div>
  <div style="flex:1;overflow:auto">${list.map(c => { const g = grp(c); const h = g !== last ? `<h6>${g}</h6>` : ''; last = g; return `${h}<div class="row" style="gap:2px"><a class="hi grow ${U.cid === c.id || M().cid === c.id ? 'on' : ''}" href="#/mira/chat/${c.id}">${ic('clock', 15)}<span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(c.title)}</span></a><button style="padding:6px;color:var(--mut)" data-act="delchat" data-id="${c.id}" aria-label="Hapus chat">${ic('trash', 14)}</button></div>`; }).join('') || '<p class="small mut" style="margin-top:14px">Belum ada percakapan.</p>'}</div>
  <div class="row" style="background:var(--soft);border-radius:14px;padding:10px 12px;margin-top:10px"><span class="ini" style="background:var(--blush)">${esc(u.name[0])}</span><span><b style="font-size:13.5px">${esc(u.name)}</b><br><span class="tiny mut">${all.length} percakapan tersimpan</span></span></div></div></div>`;
};
INP.hq = v => { U.hq = v; rerender(); const i = $('#hqi'); if (i) { i.focus(); i.setSelectionRange(v.length, v.length); } };
ACT.newchat = () => { U.ov = null; U.cid = null; if (location.hash.split('?')[0] === '#/mira/chat') render(); else go('#/mira/chat'); };
ACT.delchat = d => ask('Hapus percakapan ini?', () => { S.chats = S.chats.filter(c => c.id !== d.id); if (M().cid === d.id) { M().cid = null; M().recChat = []; } if (U.cid === d.id) U.cid = null; save(); toast('Percakapan dihapus'); if (location.hash.includes(d.id)) { U.ov = null; go('#/mira/chat'); } else rerender(); }, 'Hapus');

/* AI.1b & S.7 — chat langsung dengan Mira */
route('/mira/chat(?:/([^/]+))?', (p, q) => {
  const cid = location.hash.split('?')[0].split('/')[3]; if (cid) U.cid = cid; const c = S.chats.find(x => x.id === U.cid);
  if (q.hist && U.ov === undefined) U.ov = 'hist';
  if (q.ask && !U.asked) { U.asked = 1; setTimeout(() => chatSend(q.ask), 50); }
  const u = me(); const sc = u.scan;
  const head = `<div class="chathd"><button class="iconbtn" data-act="back" data-fb="#/mira" aria-label="Kembali">${ic('back', 18)}</button>${miraAv(40)}<span class="grow"><b style="font-size:16px">Mira</b><br><span class="tiny mut row" style="gap:5px"><i style="width:7px;height:7px;border-radius:4px;background:var(--ok);display:inline-block"></i>AI Beauty Advisor · online</span></span><button class="iconbtn" data-act="mhist" aria-label="Riwayat chat">${ic('clock', 18)}</button><button class="iconbtn" style="border:0" data-act="chatmenu" aria-label="Menu">${ic('more', 18)}</button></div>
  <div class="prof">Profil kamu: ${sc ? `<b>${sc.undertone}</b><b>${sc.toneCode}</b><span>· scan terakhir ${fshort(sc.date).replace(/ \d{4}$/, '')}</span>` : '<span>belum scan wajah</span>'}<a class="pink b" style="margin-left:auto" href="#/personalisasi/2">Ubah</a></div>`;
  const empty = `<div style="text-align:center;margin:40px 0 24px"><span style="width:12px;height:12px;border-radius:6px;background:var(--ok);display:inline-block"></span><h2 class="serif" style="font-size:24px;font-weight:400;margin:14px 10px 10px;line-height:1.25">Hai ${nick()}! Ada yang bisa aku bantu?</h2><p class="mut" style="font-size:13px;line-height:1.5;margin:0 14px">Tanya apa saja soal makeup & skincare. Aku pakai data scan terakhirmu supaya jawabannya pas.</p></div>
  <p style="font-size:14px;font-weight:700;margin:0 0 10px">Coba tanyakan</p><div class="qgrid">${[['drop', 'BASE', 'Foundation untuk T-zone berminyak'], ['lips', 'BIBIR', 'Lip cream transferproof di bawah 100rb'], ['face', 'SHADE', 'Shade apa yang cocok untuk undertone warm?'], ['spark', 'LOOK', 'Ide look kondangan yang bold']].map(([i, k, t]) => `<button data-act="cqs" data-t="${t}"><span class="k"><i>${ic(i, 16)}</i>${k}</span><b>${t}</b></button>`).join('')}</div>
  <div class="row" style="gap:8px;margin-top:14px"><button class="chip s" style="border-color:var(--pink);color:var(--pink)" data-act="go" data-to="#/mira/scan?from=mira">${ic('cam', 14)} Scan wajah lagi</button><label class="chip s" style="border-color:var(--pink);color:var(--pink);position:relative">${ic('img', 14)} Tanya pakai foto<input type="file" accept="image/*" data-ch="chatphoto" style="position:absolute;inset:0;opacity:0" aria-label="Kirim foto"></label></div>`;
  const now = new Date(); const tl = `Hari ini · ${String(now.getHours()).padStart(2, '0')}.${String(now.getMinutes()).padStart(2, '0')}`;
  return `<div class="phone">${head}<div class="scroll pad" id="chatbox" style="padding-top:12px">${c ? `<div style="text-align:center;margin-bottom:12px"><span class="stag" style="font-size:11px">${new Date(c.date).toDateString() === now.toDateString() ? tl : fdate(c.date)}</span></div><div class="col" style="gap:12px">${c.msgs.map(msgHTML).join('')}${U.typing ? `<div class="bub" style="color:var(--mut)">Mira sedang mengetik…</div>` : ''}</div>${c.msgs.length && c.msgs[c.msgs.length - 1].from === 'mira' ? `<div class="qchips" style="margin-top:14px">${['Yang lebih murah?', 'Tahan berapa jam?', 'Makeup Untuk Pesta'].map(t => `<button data-act="cqs" data-t="${t}">${t}</button>`).join('')}</div>` : ''}` : empty}</div>
  <div class="bar"><div class="cin" style="width:100%"><label class="camb" style="position:relative" aria-label="Kirim foto">${ic('cam', 18)}<input type="file" accept="image/*" data-ch="chatphoto" style="position:absolute;inset:0;opacity:0"></label><div class="box2"><input id="cmsg" placeholder="Tanya Mira apa saja..." data-enter="csend" aria-label="Pesan untuk Mira"><button data-act="mic" aria-label="Pesan suara">${ic('mic', 17)}</button></div><button class="send" data-act="csend" aria-label="Kirim">${ic('send', 18)}</button></div></div>
  ${U.ov === 'hist' ? histDrawer() : ''}</div>`;
}, { role: 'customer', after: () => { if (U.cid) window.scrollTo(0, document.body.scrollHeight); } });
function chatSend(t, extra) {
  if (!t || !t.trim()) return; let c = S.chats.find(x => x.id === U.cid);
  if (!c) { c = { id: uid('c'), user: S.session, title: t.length > 38 ? t.slice(0, 38) + '…' : t, date: new Date().toISOString(), msgs: [{ from: 'mira', text: `Hai ${nick()}! Aku Mira. ${me().scan ? 'Aku sudah tahu profil kulitmu, jadi tinggal ceritakan kamu lagi cari apa ya.' : 'Mau cari apa hari ini?'}` }] }; S.chats.push(c); U.cid = c.id; logAI('chat'); history.replaceState(null, '', '#/mira/chat/' + c.id); U._path = '/mira/chat/' + c.id; }
  c.msgs.push({ from: 'user', text: t }); c.date = new Date().toISOString(); U.typing = 1; save(); rerender(); window.scrollTo(0, document.body.scrollHeight);
  setTimeout(() => { const r = extra || miraReply(t); c.msgs.push(r); const ses = S.aiSessions[S.aiSessions.length - 1]; if (r.pids && ses) ses.recs += r.pids.length; U.typing = 0; save(); if (location.hash.includes('/mira/chat')) { rerender(); window.scrollTo(0, document.body.scrollHeight); } }, 800);
}
ACT.cqs = d => chatSend(d.t);
ACT.csend = () => { const i = $('#cmsg'); const v = i.value; i.value = ''; chatSend(v); };
ACT.mic = () => toast('Pesan suara belum tersedia di versi web — ketik pertanyaanmu ya');
ACT.chatmenu = () => ask('Mulai percakapan baru? Percakapan ini tetap tersimpan di Riwayat Chat.', () => { U.cid = null; go('#/mira/chat'); render(); }, 'Chat baru');
INP.chatphoto = () => { const sc = me().scan; chatSend('📷 Foto wajah dikirim', { from: 'mira', text: `Terima kasih fotonya! Dari foto, kulitmu terlihat ${sc ? sc.undertone.toLowerCase() + ' ' + sc.tone.toLowerCase() : 'warm light medium'} dengan sedikit minyak di T-zone. Ini base yang aku sarankan:`, pids: S.products.filter(p => p.base).slice(0, 3).map(p => p.id) }); };
