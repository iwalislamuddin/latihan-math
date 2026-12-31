// Uji bank soal: jalankan `node tools/test-bank.js`
// Memeriksa setiap templat ratusan kali: tidak error, 4 pilihan berbeda, kunci ada, tidak ada NaN/undefined.
const path = require('path');
const B = require(path.join(__dirname, '../public/js/bank.js'));
require(path.join(__dirname, '../public/js/bank-a.js'));
require(path.join(__dirname, '../public/js/bank-b.js'));
require(path.join(__dirname, '../public/js/bank-c.js'));

let bad = 0;
const fail = (t, seed, msg) => { bad++; if (bad < 40) console.log(`GAGAL [${t.id}] seed=${seed}: ${msg}`); };
const RUNS = +process.argv[2] || 400;
const per = {};
for (const t of B.templates) {
  per[t.topic] = (per[t.topic] || 0) + 1;
  const variants = new Set();
  for (let i = 0; i < RUNS; i++) {
    const seed = (i * 2654435761 + 12345) >>> 0;
    for (const type of B.canIsian(t) ? ['pg', 'isian'] : ['pg']) {
      let it;
      try { it = B.make(t, type, seed); } catch (e) { fail(t, seed, 'error ' + e.message); continue; }
      const blob = it.q + it.fig + it.exp + (it.opts || []).join('|') + it.keyText;
      if (/undefined|NaN|Infinity|null|\[object/.test(blob)) fail(t, seed, 'teks rusak: ' + (blob.match(/.{0,30}(undefined|NaN|Infinity|null|\[object).{0,30}/) || [])[0]);
      if (type === 'pg') {
        if (it.opts.length !== 4) fail(t, seed, 'jumlah pilihan ' + it.opts.length);
        if (new Set(it.opts).size !== 4) fail(t, seed, 'pilihan kembar: ' + it.opts.join(' | '));
        if (!(it.key >= 0 && it.key < 4)) fail(t, seed, 'kunci tidak ada');
      } else {
        if (!Number.isInteger(it.key)) fail(t, seed, 'kunci isian bukan bilangan bulat: ' + it.key);
      }
      if (type === 'pg') variants.add(it.q);
    }
  }
  if (variants.size < 4) console.log(`catatan: [${t.id}] hanya ${variants.size} variasi`);
}
console.log(`${B.templates.length} templat`, per, `isian: ${B.templates.filter(B.canIsian).length}`);
// uji penyusun set
for (let s = 1; s <= 300; s++) {
  for (const [nPG, nIsian] of [[10, 2], [12, 3], [15, 3], [40, 10]]) {
    const set = B.buildSet({ nPG, nIsian, level: ['mudah', 'campuran', 'menantang'][s % 3] }, s * 7919);
    if (set.length !== nPG + nIsian) { bad++; console.log('set salah ukuran', set.length); }
    if (nPG <= 15 && new Set(set.map((q) => q.tid)).size !== set.length) { bad++; console.log('templat kembar dalam set', s); }
  }
}
console.log(bad ? `ADA ${bad} MASALAH` : 'SEMUA LOLOS');
process.exit(bad ? 1 : 0);
