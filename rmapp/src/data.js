/* RumahMakeupID — data awal (seed). Semua data disimpan di localStorage browser. */
window.SEED = (function () {
  const sh = (code, name, hex) => ({ code, name, hex });
  const products = [
    { id: 'p1', brand: 'Make Over', name: 'Powerstay Transferproof Matte Lip Cream', cat: 'Bibir', price: 73500, old: 105000, rating: 4.8, sold: 5120,
      pack: ['lip', '#1E1E1E', '#2B2B2B', '#B5485D'], tags: ['transferproof', 'tahan12', 'halal'], looks: ['bold', 'softglam', 'natural'], occ: ['kondangan', 'wisuda', 'party', 'daily', 'date'],
      shades: [sh('B03', 'Hype', '#C8836F'), sh('B02', 'Lucky', '#C47A7E'), sh('B01', 'No. 1', '#B5615A'), sh('B04', 'Fearless', '#9E3B32'), sh('B06', 'Powerfull', '#A3212F'), sh('B07', 'Amplify', '#B0636B'), sh('B09', 'Popular', '#9C4E58'), sh('P19', 'Plum Red', '#8C2140')],
      desc: 'Lip cream matte transferproof dengan aplikator lip-sculpt untuk membentuk, mengisi, dan mempertegas warna bibir. Ringan dan tahan hingga 14 jam.',
      howto: ['Pastikan bibir bersih dan kering.', 'Bentuk garis bibir dengan ujung runcing aplikator.', 'Ratakan ke seluruh bibir dengan sisi datar aplikator.', 'Tunggu 1–2 menit sampai set dan matte.'],
      ingr: 'Isododecane, Bis-Hydroxylauryl Dimethicone/IPDI Copolymer, Trisiloxane, Trimethylsiloxysilicate, Hydrated Silica, … (daftar lengkap di kemasan)' },
    { id: 'p2', brand: 'Skintific', name: 'Cover All Perfect Cushion SPF 35', cat: 'Wajah', price: 118300, old: 169000, rating: 4.9, sold: 8120,
      pack: ['cushion', '#F4F4F4', '#E9E9E9', '#EBCFB8'], tags: ['tahan12', 'noncomedo'], looks: ['natural', 'softglam', 'bold', 'korean'], occ: ['kondangan', 'wisuda', 'daily', 'photoshoot', 'date', 'party'], base: true,
      shades: [sh('01', 'Vanilla', '#EED3BC'), sh('02', 'Ivory', '#E9C6A6'), sh('03', 'Petal', '#E2B896'), sh('04', 'Beige', '#D6A982')],
      desc: 'Cushion dengan coverage tinggi tapi tetap ringan, dilengkapi SPF 35 dan hasil akhir semi-matte yang tahan seharian.',
      howto: ['Tekan puff ke dalam cushion.', 'Tepuk mulai dari tengah wajah ke luar.', 'Tambahkan lapisan tipis di area yang butuh coverage lebih.'],
      ingr: 'Water, Cyclopentasiloxane, Titanium Dioxide, Niacinamide, Ceramide NP, … (daftar lengkap di kemasan)' },
    { id: 'p3', brand: 'Wardah', name: 'Colorfit Matte Foundation', cat: 'Wajah', price: 85000, rating: 4.7, sold: 3410,
      pack: ['found', '#CFC8BF', '#D9A97F'], tags: ['halal', 'tahan12', 'noncomedo'], looks: ['natural', 'softglam', 'bold'], occ: ['kondangan', 'wisuda', 'daily', 'photoshoot', 'party'], base: true,
      shades: [sh('W01', 'Light', '#EBCBAE'), sh('W02', 'Light Medium', '#E4B993'), sh('W03', 'Medium', '#D6A478'), sh('W04', 'Tan', '#C08A62')],
      desc: 'Foundation matte dengan formula ringan, oil control, dan coverage medium-to-full. Cocok untuk kulit dengan T-zone berminyak.',
      howto: ['Aplikasikan setelah skincare dan primer.', 'Ratakan dengan beauty sponge yang lembap.', 'Set dengan bedak tabur tipis.'],
      ingr: 'Aqua, Cyclopentasiloxane, Titanium Dioxide, Glycerin, … (daftar lengkap di kemasan)' },
    { id: 'p4', brand: 'Emina', name: 'Cheeklit Cream Blush', cat: 'Pipi', price: 38000, rating: 4.6, sold: 2900,
      pack: ['blush', '#F48FB1', '#F7B6C8'], tags: ['halal'], looks: ['natural', 'softglam', 'korean'], occ: ['daily', 'date', 'kondangan', 'wisuda'],
      shades: [sh('01', 'Pink Dew', '#F08AA6'), sh('02', 'Peach', '#F3A27F'), sh('03', 'Rose', '#D9707E')],
      desc: 'Cream blush yang mudah dibaurkan untuk rona pipi natural dan segar.', howto: ['Ambil sedikit dengan jari.', 'Tepuk di tulang pipi, baurkan ke arah pelipis.'], ingr: 'Isododecane, Dimethicone, Mica, … (daftar lengkap di kemasan)' },
    { id: 'p5', brand: 'Pixy', name: 'Lip Liner', cat: 'Bibir', price: 25000, rating: 4.5, sold: 1800,
      pack: ['pencil', '#B5485D', 0, '#8E2F45'], tags: ['halal', 'tahan12'], looks: ['bold', 'softglam'], occ: ['kondangan', 'party', 'wisuda'],
      shades: [sh('01', 'Brick Red', '#8E3A34'), sh('02', 'Nude Rose', '#B0676B')],
      desc: 'Pensil bibir bertekstur lembut untuk garis bibir yang tegas dan rapi.', howto: ['Gambar garis bibir mengikuti bentuk alami.', 'Isi sedikit ke dalam bibir sebelum lip cream.'], ingr: 'Hydrogenated Vegetable Oil, Mica, … (daftar lengkap di kemasan)' },
    { id: 'p6', brand: 'Wardah', name: 'EyeXpert Eyebrow Pencil', cat: 'Mata', price: 21000, old: 35000, rating: 4.7, sold: 6400,
      pack: ['pencil', '#3B2A22', 0, '#5A4034'], tags: ['halal', 'tahan12'], looks: ['natural', 'bold', 'softglam', 'thai', 'korean'], occ: ['daily', 'kondangan', 'wisuda', 'party', 'photoshoot', 'date'],
      shades: [sh('01', 'Dark Brown', '#4A3326'), sh('02', 'Brown', '#6B4A36')],
      desc: 'Pensil alis dengan sikat spoolie, mudah dibentuk dan tahan lama.', howto: ['Sisir alis dengan spoolie.', 'Isi bagian yang kosong dengan goresan tipis.'], ingr: 'Synthetic Wax, Mica, Iron Oxides, … (daftar lengkap di kemasan)' },
    { id: 'p7', brand: 'Emina', name: 'Bare With Me Mineral Loose Powder', cat: 'Wajah', price: 42000, rating: 4.6, sold: 4100,
      pack: ['jar', '#FFFFFF', '#F3D9C4', '#F9C6D3'], tags: ['halal', 'noncomedo'], looks: ['natural', 'softglam', 'korean'], occ: ['daily', 'wisuda', 'kondangan', 'photoshoot'], base: true,
      shades: [sh('01', 'Natural', '#EBCFB4'), sh('02', 'Light', '#F3DCC6')],
      desc: 'Bedak tabur mineral yang ringan untuk mengunci makeup dan mengontrol minyak.', howto: ['Tepuk tipis dengan puff atau kuas setelah foundation.'], ingr: 'Talc, Mica, Silica, … (daftar lengkap di kemasan)' },
    { id: 'p8', brand: 'Hanasui', name: 'Mattedorable Lip Cream', cat: 'Bibir', price: 35000, rating: 4.5, sold: 3900,
      pack: ['lip', '#F7B6C8', '#FFFFFF', '#C2255C'], tags: ['halal', 'transferproof'], looks: ['bold', 'softglam'], occ: ['party', 'kondangan', 'date'],
      shades: [sh('04', 'Merah Bata', '#A3423A'), sh('07', 'Rosy', '#C46A78')],
      desc: 'Lip cream matte dengan warna intens dan harga terjangkau.', howto: ['Aplikasikan dari tengah bibir ke luar.', 'Diamkan hingga set.'], ingr: 'Isododecane, Dimethicone, … (daftar lengkap di kemasan)' },
    { id: 'p9', brand: 'Barenbliss', name: 'Peach Makes Perfect Lip Tint', cat: 'Bibir', price: 79000, rating: 4.7, sold: 2600,
      pack: ['tint', '#F4C2C2', '#F08A7A'], tags: ['halal'], looks: ['korean', 'natural', 'softglam'], occ: ['daily', 'date', 'wisuda'],
      shades: [sh('01', 'Peach Coral', '#F08A7A'), sh('02', 'Rosy Peach', '#E7787C')],
      desc: 'Lip tint ringan dengan hasil glowy ala Korea.', howto: ['Oles di bagian dalam bibir.', 'Baurkan dengan jari untuk efek gradasi.'], ingr: 'Water, Glycerin, Peach Extract, … (daftar lengkap di kemasan)' },
    { id: 'p10', brand: 'Y.O.U', name: 'Rouge Velvet Matte Lip Cream', cat: 'Bibir', price: 31200, old: 39000, rating: 4.4, sold: 1500,
      pack: ['lip', '#D9C3B0', '#EFE4DA', '#B0566E'], tags: ['transferproof'], looks: ['natural', 'softglam'], occ: ['daily', 'wisuda', 'date'],
      shades: [sh('01', 'Nude Rose', '#B87C7E'), sh('03', 'Berry', '#93404F')],
      desc: 'Lip cream velvet matte yang nyaman dipakai seharian.', howto: ['Aplikasikan satu lapis tipis, tambah lapisan kedua jika perlu.'], ingr: 'Isododecane, … (daftar lengkap di kemasan)' },
    { id: 'p11', brand: 'Somethinc', name: '5% Niacinamide + Moisture Sabi Beet Serum', cat: 'Skincare', price: 99000, rating: 4.8, sold: 9100,
      pack: ['serum', '#1A1A1A', '#F3F1EE', '#E9E4DC'], tags: ['noncomedo', 'halal'], looks: [], occ: [],
      shades: [], desc: 'Serum niacinamide 5% untuk mencerahkan kulit kusam dan menyamarkan pori.', howto: ['Teteskan 2–3 tetes setelah toner.', 'Tepuk lembut ke seluruh wajah.'], ingr: 'Water, Niacinamide, Beta Vulgaris Root Extract, … (daftar lengkap di kemasan)' },
    { id: 'p12', brand: 'Skintific', name: '5X Ceramide Barrier Moisture Gel', cat: 'Skincare', price: 139000, rating: 4.9, sold: 11200,
      pack: ['jar', '#FFFFFF', '#CFE3F2', '#E3EAF0'], tags: ['noncomedo'], looks: [], occ: [], shades: [],
      desc: 'Pelembap gel dengan 5 jenis ceramide untuk memperkuat skin barrier.', howto: ['Ambil seukuran biji jagung, ratakan ke wajah.'], ingr: 'Water, Ceramide NP, Ceramide AP, … (daftar lengkap di kemasan)' },
    { id: 'p13', brand: 'Anessa', name: 'Perfect UV Sunscreen Skincare Milk SPF 50+', cat: 'Skincare', price: 289000, old: 329000, rating: 4.9, sold: 7400,
      pack: ['tube', '#FFF4CC', '#FFE08A', '#F2B705'], tags: ['tahan12'], looks: [], occ: ['daily', 'wisuda', 'photoshoot'], shades: [],
      desc: 'Sunscreen milk SPF 50+ PA++++ yang tahan air dan keringat, ringan di kulit.', howto: ['Kocok sebelum dipakai.', 'Aplikasikan merata sebagai langkah terakhir skincare pagi.'], ingr: 'Dimethicone, Water, Zinc Oxide, Alcohol, … (daftar lengkap di kemasan)' },
    { id: 'p14', brand: 'Cetaphil', name: 'Gentle Skin Cleanser', cat: 'Skincare', price: 115000, rating: 4.8, sold: 5300,
      pack: ['bottle', '#2E5AAC', '#DCE7F7'], tags: ['noncomedo'], looks: [], occ: [], shades: [],
      desc: 'Pembersih wajah lembut untuk semua jenis kulit, termasuk sensitif.', howto: ['Basahi wajah, pijat lembut, bilas.'], ingr: 'Water, Glycerin, Cetearyl Alcohol, … (daftar lengkap di kemasan)' },
    { id: 'p15', brand: 'Luxcrime', name: 'Perfecting Cover Cushion', cat: 'Wajah', price: 139000, rating: 4.7, sold: 2700,
      pack: ['cushion', '#F6D6E0', '#F2C9D6', '#E6C3A6'], tags: ['tahan12'], looks: ['natural', 'korean', 'softglam'], occ: ['daily', 'date', 'wisuda'], base: true,
      shades: [sh('Ivory', 'Ivory', '#EAC9AC'), sh('Medium', 'Medium', '#D7A884')],
      desc: 'Cushion dengan efek blur pori dan hasil natural.', howto: ['Tepuk puff merata ke wajah.'], ingr: 'Water, Cyclopentasiloxane, … (daftar lengkap di kemasan)' },
    { id: 'p16', brand: 'BLP', name: 'Lip Liner', cat: 'Bibir', price: 105000, rating: 4.8, sold: 3300,
      pack: ['pencil', '#C9787A', 0, '#A8636A'], tags: ['tahan12', 'halal'], looks: ['natural', 'softglam', 'bold'], occ: ['daily', 'wisuda', 'kondangan', 'date'],
      shades: [sh('01', 'Nude Brown', '#A86D5E'), sh('02', 'Rosewood', '#9C5A5E')],
      desc: 'Lip liner creamy dengan hasil matte untuk bibir terlihat lebih penuh.', howto: ['Gambar garis bibir sedikit di luar garis alami.', 'Isi sedikit ke dalam bibir sebelum lip cream.'], ingr: 'Hydrogenated Polyisobutene, Mica, … (daftar lengkap di kemasan)' },
    { id: 'p17', brand: 'Pinkflash', name: 'Dewy Blush Stick', cat: 'Pipi', price: 33150, old: 39000, rating: 4.6, sold: 4800,
      pack: ['blush', '#F7B6C8', '#F48FB1'], tags: ['halal'], looks: ['korean', 'natural', 'softglam'], occ: ['daily', 'date', 'photoshoot'],
      shades: [sh('P01', 'Pink', '#F28AA0'), sh('C02', 'Coral', '#F39A86')],
      desc: 'Blush stick dewy yang praktis untuk pipi segar merona.', howto: ['Usapkan 2–3 titik di pipi.', 'Baurkan dengan jari atau sponge.'], ingr: 'Isododecane, Mica, … (daftar lengkap di kemasan)' },
    { id: 'p18', brand: 'Derma Angel', name: 'Acne Patch Day', cat: 'Skincare', price: 27000, rating: 4.7, sold: 6900,
      pack: ['jar', '#E6F4F8', '#BFE3EE'], tags: ['noncomedo'], looks: [], occ: [], shades: [sh('12P', '12 Patch', '#BFE3EE'), sh('24P', '24 Patch', '#9FD3E3')],
      desc: 'Acne patch tipis tak terlihat untuk dipakai siang hari, membantu jerawat cepat kempes.', howto: ['Bersihkan area jerawat.', 'Tempel patch dan biarkan 6–8 jam.'], ingr: 'Hydrocolloid, Tea Tree Oil, … (daftar lengkap di kemasan)' },
    { id: 'p19', brand: 'Innisfree', name: 'No Sebum Mineral Powder', cat: 'Wajah', price: 92000, rating: 4.8, sold: 21000,
      pack: ['jar', '#BFE7E4', '#FFFFFF'], tags: ['noncomedo'], looks: ['natural', 'korean'], occ: ['daily', 'wisuda', 'photoshoot'], shades: [],
      desc: 'Bedak tabur mineral untuk mengontrol minyak dan menjaga makeup tetap matte.', howto: ['Tepuk tipis di area T-zone setelah base.'], ingr: 'Silica, Mineral Water, Mint Extract, … (daftar lengkap di kemasan)' },
    { id: 'p20', brand: 'Skintific', name: 'All Day Protect Tinted Serum Sunscreen SPF 50', cat: 'Skincare', price: 109000, rating: 4.7, sold: 5200,
      pack: ['tube', '#F2C9A8', '#1E7AC8'], tags: ['noncomedo'], looks: ['natural'], occ: ['daily'], shades: [],
      desc: 'Tinted serum sunscreen yang meratakan warna kulit sekaligus melindungi dari UV.', howto: ['Aplikasikan dua ruas jari ke wajah sebelum makeup.'], ingr: 'Water, Niacinamide, Zinc Oxide, … (daftar lengkap di kemasan)' },
    { id: 'p21', brand: 'Anua', name: 'Niacinamide 10% + TXA 4% Serum', cat: 'Skincare', price: 239000, rating: 4.8, sold: 3100,
      pack: ['serum', '#E8475B', '#FFFFFF'], tags: ['noncomedo'], looks: [], occ: [], shades: [],
      desc: 'Serum pencerah dengan niacinamide 10% dan tranexamic acid untuk noda hitam.', howto: ['Teteskan 2–3 tetes setelah toner, pagi dan malam.'], ingr: 'Water, Niacinamide, Tranexamic Acid, … (daftar lengkap di kemasan)' },
    { id: 'p22', brand: 'Glad2Glow', name: 'Blur Peach Cushion SPF 30', cat: 'Wajah', price: 69000, old: 89000, rating: 4.6, sold: 4300,
      pack: ['cushion', '#F6C2C9', '#EBCFB8'], tags: ['noncomedo', 'halal'], looks: ['natural', 'korean'], occ: ['daily', 'date'], base: true,
      shades: [sh('01', 'Light', '#EFD2B8'), sh('02', 'Natural', '#E4BC98')],
      desc: 'Cushion ringan dengan efek blur dan hasil akhir satin.', howto: ['Tepuk puff merata ke wajah.'], ingr: 'Water, Cyclopentasiloxane, Peach Extract, … (daftar lengkap di kemasan)' },
  ];
  Object.assign(products[0], { pair: ['p16', 'p2', 'p17'] }); Object.assign(products[1], { pair: ['p19', 'p1', 'p4'] });
  products.forEach(p => { p.img = 'assets/p/' + p.id + '.jpg'; p.gallery = [p.img, ...({ p1: ['p1b', 'p1c', 'p1d'], p2: ['p2b'] }[p.id] || []).map(x => 'assets/p/' + x + '.jpg')]; });
  products.forEach((p, k) => { p.stock = {}; const codes = p.shades.length ? p.shades.map(s => s.code) : ['-']; codes.forEach((c, i) => p.stock[c] = 6 + ((k * 37 + i * 13) % 40)); });
  const setS = (id, vals) => { const p = products.find(x => x.id === id); Object.keys(p.stock).forEach((c, i) => p.stock[c] = vals[i % vals.length]); };
  setS('p5', [3, 2]); setS('p7', [4, 3]); setS('p13', [6]); setS('p14', [0]); setS('p21', [8]); setS('p10', [5, 4]);

  const classTypes = [
    { id: 'barenbliss', name: 'RM x Barenbliss', short: 'RM x Barenbliss', tag: 'Kelas Unggulan', sub: 'Teknik base flawless tahan lama, contouring lembut, dan pemasangan bulu mata untuk acara spesial.', img: 'assets/class/barenbliss.jpg', level: 'Pemula', price: 120000, featured: true, learn: ['Skin prep & base makeup tahan seharian', 'Contour, blush & highlight natural', 'Eyeshadow dan pemasangan bulu mata', 'Starter kit dibawa pulang (termasuk harga)'] },
    { id: 'makeover', name: 'RM x MakeOver', short: 'RM x MakeOver', tag: 'Kelas Unggulan', sub: 'Full look transferproof bersama produk Make Over, dari base sampai lip combo.', img: 'assets/class/wisuda.jpg', level: 'Menengah', price: 150000, featured: true, learn: ['Base transferproof Powerstay', 'Lip combo dengan lip liner', 'Setting makeup supaya tahan 12 jam', 'Goodie bag Make Over'] },
    { id: 'daily', name: 'Daily Makeup Class', tag: 'Daily Makeup', sub: 'Natural look untuk kuliah & kerja', img: 'assets/class/daily.jpg', level: 'Pemula', price: 120000, learn: ['Skin prep & base makeup tahan seharian', 'Alis natural dan blush segar', 'Lip combo untuk sehari-hari'] },
    { id: 'bold', name: 'Bold Makeup Beauty Class', tag: 'Bold Makeup', sub: 'Smokey eye & bold lips untuk acara', img: 'assets/class/bold.jpg', level: 'Menengah', price: 100000, learn: ['Smokey eye dua warna', 'Contour tegas', 'Bold red lips yang rapi'] },
    { id: 'thai', name: 'Thailand Makeup Beauty Class', tag: 'Thailand Makeup', sub: 'Base flawless & mata tegas khas Thai', img: 'assets/class/thai.jpg', level: 'Menengah', price: 120000, learn: ['Base flawless', 'Eyeliner & bulu mata tegas', 'Highlight khas Thai'] },
    { id: 'korean', name: 'Korean Look Class', tag: 'Korean Look', sub: 'Glowy skin & gradient lips', img: 'assets/class/korean.jpg', level: 'Pemula', price: 120000, learn: ['Glass skin base', 'Puppy eyeliner', 'Gradient lips'] },
    { id: 'bridal', name: 'Bridal Makeup Class', tag: 'Bridal', sub: 'Teknik makeup pengantin tahan lama', img: 'assets/class/bridal.jpg', level: 'Lanjutan', price: 250000, learn: ['Base tahan 12 jam', 'Pemasangan bulu mata', 'Touch-up kit pengantin'] },
    { id: 'wisuda', name: 'Graduation Makeup Class', tag: 'Wisuda', sub: 'Look rapi & tahan foto untuk wisuda', img: 'assets/class/korean.jpg', level: 'Pemula', price: 120000, learn: ['Base anti-crease', 'Mata segar di kamera', 'Setting spray & touch-up'] },
  ];
  const muas = ['Kak Rina Anggraini', 'Kak Dewi Larasati', 'Kak Mira Santoso'];
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const add = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const schedules = [];
  let sid = 1;
  const PLAN = { 6: [['barenbliss', '11:00', '13:00'], ['bold', '13:00', '15:30'], ['thai', '16:00', '18:30']], 0: [['makeover', '11:00', '13:00'], ['korean', '13:30', '15:30'], ['bridal', '16:00', '19:00']], 2: [['daily', '14:00', '16:00']], 3: [['wisuda', '18:30', '20:30']], 5: [['daily', '18:30', '20:30']] };
  for (let day = 0; day < 28; day++) {
    const d = add(today, day); const plan = PLAN[d.getDay()]; if (!plan) continue;
    plan.forEach(([t, s, e], i) => { const ct = classTypes.find(c => c.id === t); const quota = ct.featured ? 25 : 20; schedules.push({ id: 's' + (sid++), type: t, date: iso(d), start: s, end: e, mua: muas[(day + i) % 3], location: 'Rumah MakeUp 1', price: ct.price, quota, booked: Math.min(quota - 1, 8 + ((day * 7 + i * 5) % 15)), status: 'terbit' }); });
  }

  // pesanan historis & sesi AI (12 bulan terakhir) — angka contoh, dibangkitkan deterministik
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const sellable = products.filter(p => p.cat !== 'Tools' || rnd() < .5);
  const orders = []; let oid = 1000;
  const aiSessions = [];
  const complaints = ['Minyak T-zone', 'Pori besar', 'Kusam', 'Jerawat', 'Kering', 'Shade foundation'];
  const occs = ['kondangan', 'daily', 'wisuda', 'party', 'date', 'photoshoot'];
  const CUST = ['Anindya Putri', 'Sari Wulandari', 'Nadia Prameswari', 'Dewi Larasati', 'Rina Maharani', 'Sasa Putri', 'Dinda Maharani', 'Alya Rahma', 'Anisa Rahmawati', 'Dewi Kartika', 'Salsabila Putri', 'Putri Maharani', 'Nadia Fitriani', 'Maya Anggraeni', 'Ayu Rahmadani', 'Citra Lestari', 'Intan Permata', 'Kirana Dewi'];
  const CITY = ['Jl. Kemang Raya 21, Jakarta Selatan', 'Jl. Ahmad Yani 8, Bekasi', 'Jl. Margonda 112, Depok', 'Jl. Boulevard Gading Serpong, Tangerang', 'Jl. Pajajaran 45, Bogor', 'Jl. Dago 77, Bandung'];
  const TOPIC = [['Foundation untuk T-zone berminyak', 'Cara kontrol minyak seharian'], ['Rutinitas pori besar', 'Primer untuk pori besar'], ['Serum untuk kulit kusam', 'Makeup natural kuliah'], ['Concealer untuk bekas jerawat', 'Skincare aman untuk jerawat'], ['Cushion untuk kulit kering', 'Pelembap sebelum makeup'], ['Shade concealer undertone warm', 'Shade cushion W2']];
  for (let d = 364; d >= 0; d--) {
    const day = add(today, -d); const growth = 1 + (364 - d) / 365; const wknd = [0, 6].includes(day.getDay()) ? 1.4 : 1;
    const n = Math.round((1 + rnd() * 3) * growth * wknd);
    for (let k = 0; k < n; k++) {
      const pick = () => sellable[Math.floor(Math.pow(rnd(), 1.6) * sellable.length)];
      const items = []; const cnt = rnd() < .35 ? 2 : 1;
      for (let j = 0; j < cnt; j++) { const p = pick(); if (items.some(i => i.pid === p.id)) continue; const sh = p.shades.length ? p.shades[Math.floor(rnd() * p.shades.length)].code : '-'; items.push({ pid: p.id, shade: sh, qty: rnd() < .2 ? 2 : 1, price: p.price }); }
      const date = new Date(day); date.setHours(8 + Math.floor(rnd() * 14), Math.floor(rnd() * 60));
      const st = d === 0 ? (k % 2 ? 'dibayar' : 'dikemas') : d === 1 && k === 0 ? 'dibayar' : d <= 3 && k === 0 ? 'dikirim' : 'selesai';
      const pm = rnd(); const method = pm < .38 ? 'QRIS' : pm < .72 ? 'Virtual Account ' + ['BCA', 'Mandiri', 'BNI'][Math.floor(rnd() * 3)] : pm < .86 ? 'E-Wallet' : pm < .95 ? 'Kartu Kredit / Debit' : 'Bayar di Tempat';
      const sm = rnd(); const mode = sm < .25 ? 'pickup' : 'delivery'; const ship = sm > .79 ? 'same' : 'reg';
      const old = d > 4 ? (rnd() < .05 ? 'batal' : 'selesai') : null;
      const fresh = ['menunggu_bayar', 'dibayar', 'dibayar', 'dikemas', 'dikirim'][Math.floor(rnd() * 5)];
      const st2 = old || (d >= 3 ? (rnd() < .6 ? 'dikirim' : 'selesai') : fresh);
      const nm = CUST[Math.floor(rnd() * CUST.length)];
      orders.push({ id: 'RM-' + (oid++), user: 'seed', cust: nm, items, total: items.reduce((a, i) => a + i.qty * i.price, 0), ongkir: mode === 'pickup' ? 0 : ship === 'same' ? 28000 : 12000, fee: 1000, date: date.toISOString(), paidAt: st2 === 'menunggu_bayar' ? undefined : date.toISOString(), status: st2, method, mode, ship, address: mode === 'pickup' ? 'Ambil di Rumah MakeUp 1' : CITY[Math.floor(rnd() * CITY.length)], resi: ['dikirim', 'selesai'].includes(st2) && mode !== 'pickup' ? (ship === 'same' ? 'GOSEND-' : 'JNE') + (88000000 + oid) : undefined });
    }
    const m = Math.round((2 + rnd() * 5) * growth * wknd);
    for (let k = 0; k < m; k++) { const date = new Date(day); date.setHours(9 + Math.floor(rnd() * 13), Math.floor(rnd() * 60)); const r = rnd(); const ci = Math.floor(Math.pow(rnd(), 1.3) * 6); aiSessions.push({ id: 'ai' + aiSessions.length, user: 'seed', cust: CUST[Math.floor(rnd() * CUST.length)], title: TOPIC[ci][Math.floor(rnd() * 2)], msgs: 4 + Math.floor(rnd() * 11), dur: 3 + Math.floor(rnd() * 25), und: ['Warm', 'Neutral', 'Cool'][Math.floor(Math.pow(rnd(), 1.4) * 3)], date: date.toISOString(), kind: rnd() < .35 ? 'scan' : 'chat', complaint: complaints[ci], recs: 3 + Math.floor(rnd() * 8), carted: r < .3 ? 1 + Math.floor(rnd() * 3) : 0, occ: occs[Math.floor(Math.pow(rnd(), 1.2) * 6)] }); }
  }

  const reviews = [
    { id: 'r1', pid: 'p1', name: 'Ayu R.', skin: 'Berminyak', occ: 'kondangan', undertone: 'Warm', shade: 'B07', before: 'assets/review/ayu-before.jpg', after: 'assets/review/ayu-after.jpg', photos: ['assets/p/p1b.jpg', 'assets/p/p1c.jpg'], note: 'Warnanya nude-mauve, pas banget buat undertone warm. Dipakai makan siang masih aman, tidak transfer ke gelas.', rating: 5, help: 24, date: iso(add(today, -2)) },
    { id: 'r2', pid: 'p1', name: 'Dinda S.', skin: 'Kombinasi', occ: 'daily', undertone: 'Neutral', shade: 'B02', before: 'assets/review/dinda-before.jpg', after: 'assets/review/dinda-after.jpg', photos: ['assets/review/hand.jpg', 'assets/review/swatch1.jpg'], note: 'Nyaman di bibir dan nggak bikin kering. Cuma butuh lip balm sebelum pakai kalau bibir lagi pecah.', rating: 4, help: 11, date: iso(add(today, -7)) },
    { id: 'r3', pid: 'p1', name: 'Nadia P.', skin: 'Berminyak', occ: 'party', undertone: 'Cool', shade: 'B06', photos: ['assets/review/swatch2.jpg'], note: 'Merahnya berani dan tahan lama, cocok untuk pesta malam. Tidak transfer ke masker.', rating: 5, help: 6, date: iso(add(today, -12)) },
    { id: 'r4', pid: 'p2', name: 'Nadia P.', skin: 'Berminyak', occ: 'daily', undertone: 'Warm', shade: '02', note: 'Shade-nya pas banget sama rekomendasi Mira. Tahan seharian tanpa touch up.', rating: 5, help: 18, date: iso(add(today, -4)) },
    { id: 'r5', pid: 'p9', name: 'Ayu R.', skin: 'Kering', occ: 'daily', undertone: 'Neutral', shade: '01', note: 'Teksturnya ringan, nggak bikin bibir pecah-pecah. Warnanya cantik untuk sehari-hari.', rating: 5, help: 9, date: iso(add(today, -3)) },
    { id: 'r6', pid: 'p3', name: 'Rara M.', skin: 'Berminyak', occ: 'wisuda', undertone: 'Warm', shade: 'W02', note: 'Oil control-nya terasa sampai sore, di foto wisuda kulit terlihat rata dan tidak cakey.', rating: 4, help: 9, date: iso(add(today, -9)) },
  ];

  const users = [
    { id: 'u1', role: 'customer', name: 'Stella Anindya', email: 'stella@email.com', phone: '+62 812 3456 7890', password: 'demo123', birth: '2003-08-14', points: 1250, tier: 'Silver Member',
      profile: { nick: 'Stella', age: '18–24', goals: ['Makeup harian', 'Perawatan kulit'], concerns: ['Pori besar', 'Kusam', 'Komedo'], tone: 'Light Medium', toneCode: 'W2', undertone: 'Warm', finish: 'Matte', coverage: 'Sedang', level: 'Pemula', sensitive: 'Kadang', avoid: ['Fragrance', 'Alkohol'], prefs: ['Halal', 'Non-comedogenic', 'Cruelty-free'], budget: 'Rp50–100rb' },
      scan: { date: iso(add(today, -4)), undertone: 'Warm', tone: 'Light Medium', toneCode: 'W2', cond: [['Minyak di T-zone', 68], ['Pori terlihat', 54], ['Kusam', 32], ['Kemerahan', 12], ['Jerawat', 8]], acc: 92, fromScan: true },
      address: { label: 'Rumah', name: 'Stella Anindya', phone: '+62 812 3456 7890', line: 'Jl. Melati No. 12, Kebayoran Baru, Jakarta Selatan 12130' } },
    { id: 'u2', role: 'admin', name: 'Admin Rumah MakeUp', email: 'admin@rumahmakeup.id', password: 'demo123' },
    { id: 'u3', role: 'gudang', name: 'Staf Gudang', email: 'gudang@rumahmakeup.id', password: 'demo123', warehouse: 'Gudang Utama Jakarta' },
  ];

  // contoh pesanan & tiket milik Stella
  const myOrders = [
    { id: 'RM-261022-0187', user: 'u1', items: [{ pid: 'p1', shade: 'B07', qty: 1, price: 73500 }, { pid: 'p2', shade: '02', qty: 1, price: 118300 }], total: 191800, ongkir: 12000, date: add(today, -20).toISOString(), status: 'selesai', method: 'QRIS', resi: 'JNE0012334455', reviewed: [] },
    { id: 'RM-261128-0311', user: 'u1', items: [{ pid: 'p11', shade: '-', qty: 1, price: 99000 }], total: 99000, ongkir: 12000, date: add(today, -1).toISOString(), status: 'dibayar', method: 'Virtual Account', reviewed: [] },
  ];
  const ch = (id, title, ago, q, a, pids) => ({ id, user: 'u1', title, date: add(today, -ago).toISOString().replace('T00', 'T0' + (3 + ago % 6)), msgs: [{ from: 'mira', text: 'Hai Stella! Aku Mira. Aku sudah tahu profil kulitmu, jadi tinggal ceritakan kamu lagi cari apa ya.' }, { from: 'user', text: q }, { from: 'mira', text: a, pids }] });
  const chats = [
    ch('c1', 'Look kondangan bold', 0, 'Ide look kondangan yang bold dong', 'Untuk kondangan bold: base matte tahan lama, alis tegas, eyeliner sedikit wing, lalu lip cream merah bata atau plum. Ini produknya:', ['p3', 'p6', 'p1']),
    ch('c2', 'Foundation untuk T-zone berminyak', 0, 'Aku cari foundation yang nggak bikin cakey buat kulit berminyak, budget di bawah 150rb.', 'Siap! Untuk kulit berminyak dengan undertone warm, ini 2 pilihan terbaik di bawah Rp150rb:', ['p3', 'p15']),
    ch('c3', 'Makeup wisuda tahan lama', 3, 'Makeup wisuda yang tahan lama apa ya?', 'Untuk wisuda, pakai base yang tahan 12 jam dan lip cream transferproof:', ['p2', 'p1', 'p6']),
    ch('c4', 'Lip cream transferproof < 100rb', 4, 'Lip cream transferproof di bawah 100rb', 'Ini lip cream transferproof favorit di bawah Rp100rb:', ['p1', 'p8', 'p10']),
    ch('c5', 'Rutinitas pori besar', 6, 'Rutinitas untuk pori besar gimana?', 'Pakai serum niacinamide pagi & malam, pelembap ringan, lalu bedak mineral untuk kontrol minyak:', ['p11', 'p12', 'p19']),
    ch('c6', 'Shade cushion W2', 20, 'Shade cushion yang cocok untuk W2?', 'Untuk W2 Light Medium, pilih shade 02 Ivory di Skintific Cover All Perfect Cushion.', ['p2']),
    ch('c7', 'Makeup natural kuliah', 25, 'Makeup natural buat kuliah yang cepat', 'Cukup 5 langkah: cushion tipis, alis, blush krim, lip tint, dan bedak tabur di T-zone.', ['p22', 'p4', 'p9']),
  ];
  return { products, classTypes, schedules, orders: [...orders, ...myOrders], aiSessions, reviews, users, chats, bookings: [], stockLog: [{ date: add(today, -1).toISOString(), pid: 'p3', shade: 'W02', delta: -1, reason: 'Pesanan', oid: 'ORD-2509', by: 'Sistem' }, { date: add(today, -2).toISOString(), pid: 'p1', shade: 'B03', delta: 20, reason: 'Restock masuk', by: 'Staf Gudang' }, { date: add(today, -3).toISOString(), pid: 'p2', shade: '02', delta: 15, reason: 'Restock masuk', by: 'Staf Gudang' }], vouchers: { PERTAMA25: 25000, GLOW10: 10000 } };
})();
