/* Halaman admin (orang tua): perkembangan nilai & waktu, riwayat, analisis soal, pengaturan, pratinjau bank soal. */
(function () {
  const E = window.EMC, U = E.util;
  const app = document.getElementById('app');
  let token = sessionStorage.getItem('emc.admin') || '';
  let data = null, tab = 'ringkasan', range = 30;
  const api = (path, opt) => U.api(path, Object.assign({ token }, opt || {}));
  const tname = {}; E.templates.forEach((t) => (tname[t.id] = t.name));
  const avg = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0);
  const sec = (ms) => Math.round(ms / 1000);

  // ---------- masuk ----------
  function login(msg) {
    app.innerHTML = '<div class="login"><div class="top"><div class="logo">EMC</div><div><h1>Admin Latihan EMC</h1><div class="sub">Khusus orang tua</div></div></div>' +
      '<form class="card form" id="lf" style="grid-template-columns:1fr"><label>Kata sandi admin<input type="password" id="pw" autocomplete="current-password" required></label>' +
      (msg ? '<div class="msg-err">' + U.esc(msg) + '</div>' : '') + '<button class="btn">Masuk</button><a class="link" href="./" style="justify-self:start">← Ke halaman latihan</a></form></div>';
    document.getElementById('lf').onsubmit = async (e) => {
      e.preventDefault(); token = document.getElementById('pw').value;
      try { await api('/api/admin/login', { method: 'POST' }); sessionStorage.setItem('emc.admin', token); await refresh(); }
      catch (err) { token = ''; login(err.message); }
    };
    document.getElementById('pw').focus();
  }
  async function refresh() {
    try { data = await api('/api/admin/overview'); data.config = Object.assign({}, U.DEFAULT_CONFIG, data.config); render(); }
    catch (e) { if (e.status === 401 || e.status === 503) { sessionStorage.removeItem('emc.admin'); login(token ? e.message : ''); } else app.innerHTML = '<p class="empty">Gagal memuat data: ' + U.esc(e.message) + '</p>'; }
  }

  // ---------- grafik garis (satu seri, satu sumbu) ----------
  function lineChart(id, pts, o) {
    const box = document.getElementById(id);
    if (!pts.length) { box.innerHTML = '<p class="empty">Belum ada data.</p>'; return; }
    const W = 560, H = 230, L = 44, R = 14, T = 14, Bm = 28, pw = W - L - R, ph = H - T - Bm;
    const rawMax = Math.max(...pts.map((p) => p.y), o.minMax || 1);
    const step = o.step || niceStep(rawMax / 4), yMax = Math.ceil(rawMax / step) * step;
    const X = (i) => L + (pts.length === 1 ? pw / 2 : (pw * i) / (pts.length - 1)), Y = (v) => T + ph - (ph * v) / yMax;
    let s = '';
    for (let g = 0; g <= yMax + 1e-9; g += step) s += '<line class="gl" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(g) + '" y2="' + Y(g) + '"/><text class="lbl" x="' + (L - 6) + '" y="' + (Y(g) + 4) + '" text-anchor="end">' + (o.yFmt ? o.yFmt(g) : g) + '</text>';
    s += '<line class="ax" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(0) + '" y2="' + Y(0) + '"/>';
    const idx = pts.length <= 3 ? pts.map((_, i) => i) : [0, Math.floor((pts.length - 1) / 2), pts.length - 1];
    idx.forEach((i, k) => (s += '<text class="lbl" x="' + X(i) + '" y="' + (H - 8) + '" text-anchor="' + (pts.length === 1 ? 'middle' : k === 0 ? 'start' : k === idx.length - 1 ? 'end' : 'middle') + '">' + pts[i].x + '</text>'));
    if (o.avg !== undefined && pts.length > 1) s += '<line class="avg" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(o.avg) + '" y2="' + Y(o.avg) + '"/>';
    if (pts.length > 1) s += '<polyline class="line" points="' + pts.map((p, i) => X(i).toFixed(1) + ',' + Y(p.y).toFixed(1)).join(' ') + '"/>';
    const cw = pts.length === 1 ? pw : pw / (pts.length - 1), rr = pts.length > 60 ? 2.5 : 4;
    pts.forEach((p, i) => (s += '<rect class="hit" data-i="' + i + '" x="' + (X(i) - cw / 2) + '" y="' + T + '" width="' + cw + '" height="' + ph + '"/><circle class="pt' + (p.mark ? ' plusd' : '') + '" cx="' + X(i).toFixed(1) + '" cy="' + Y(p.y).toFixed(1) + '" r="' + rr + '"/>'));
    if (o.avg !== undefined && pts.length > 1) s += '<text class="lbl avgl" x="' + (W - R) + '" y="' + (Y(o.avg) - 5) + '" text-anchor="end">rata-rata ' + (o.yFmt ? o.yFmt(Math.round(o.avg * 10) / 10) : Math.round(o.avg * 10) / 10) + '</text>';
    box.innerHTML = '<div class="chartbox"><svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + U.esc(o.label || '') + '">' + s + '</svg><div class="tip hidden"></div></div>' + (o.legend || '');
    const tip = box.querySelector('.tip');
    box.querySelectorAll('.hit').forEach((h) => {
      h.onmouseenter = h.ontouchstart = () => { const i = +h.dataset.i; tip.innerHTML = pts[i].tip; tip.style.left = (X(i) / W) * 100 + '%'; tip.style.top = (Y(pts[i].y) / H) * 100 + '%'; tip.classList.remove('hidden'); };
      h.onmouseleave = () => tip.classList.add('hidden');
    });
  }
  function niceStep(x) { const p = Math.pow(10, Math.floor(Math.log10(Math.max(x, 1e-9)))); const f = x / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; }

  // ---------- kerangka ----------
  function render() {
    const c = data.config;
    app.innerHTML = '<div class="top"><div class="logo">EMC</div><div><h1>Admin Latihan EMC</h1><div class="sub">' + (c.childName ? 'Perkembangan ' + U.esc(c.childName) : 'Perkembangan latihan') + ' · ' + data.sessions.length + ' set tercatat</div></div><span class="sp"></span><a class="link" href="./">Halaman latihan</a><button class="btn ghost sm" id="out">Keluar</button></div>' +
      '<nav class="tabs">' + [['ringkasan', 'Ringkasan'], ['riwayat', 'Riwayat set'], ['analisis', 'Analisis soal'], ['atur', 'Pengaturan'], ['bank', 'Bank soal']].map((t) => '<button class="tab' + (tab === t[0] ? ' on' : '') + '" data-t="' + t[0] + '">' + t[1] + '</button>').join('') + '</nav><div id="view"></div>';
    document.getElementById('out').onclick = () => { sessionStorage.removeItem('emc.admin'); token = ''; login(); };
    app.querySelectorAll('.tab').forEach((b) => (b.onclick = () => { tab = b.dataset.t; render(); }));
    ({ ringkasan, riwayat, analisis, atur, bank })[tab](document.getElementById('view'));
  }
  const kpi = (k, val, small) => '<div class="stat"><div class="k">' + k + '</div><div class="v">' + val + (small ? ' <small>' + small + '</small>' : '') + '</div></div>';

  // ---------- ringkasan ----------
  function ringkasan(v) {
    const c = data.config, all = data.sessions.slice().sort((a, b) => a.finishedAt - b.finishedAt);
    const st = U.streak(all, c.dailyTarget), today = U.dayKey();
    const last10 = all.slice(-10), wk = all.filter((s) => s.day > U.addDays(today, -7)).length;
    const shown = range ? all.slice(-range) : all;
    v.innerHTML = '<div class="kpis">' + kpi('Streak sekarang', st.current, 'hari') + kpi('Rekor streak', st.best, 'hari') + kpi('Total set', all.length) + kpi('Set 7 hari terakhir', wk) +
      kpi('Rata-rata nilai', last10.length ? Math.round(avg(last10.map((s) => s.score))) : '–', '10 set terakhir') + kpi('Rata-rata waktu', last10.length ? U.fmtTime(avg(last10.map((s) => s.durationMs))) : '–', 'per set') + '</div>' +
      '<div class="filter">' + [[20, '20 set terakhir'], [30, '30 set'], [100, '100 set'], [0, 'Semua']].map((r) => '<button class="seg' + (range === r[0] ? ' on' : '') + '" data-r="' + r[0] + '">' + r[1] + '</button>').join('') + '</div>' +
      '<div class="grid2" style="margin-top:14px"><section class="card"><h3>Nilai per set</h3><p class="desc">Urut dari set paling lama ke paling baru. Arahkan kursor ke titik untuk rinciannya.</p><div id="c1"></div></section>' +
      '<section class="card"><h3>Waktu total per set</h3><p class="desc">Dalam menit, jumlah waktu aktif di semua soal.</p><div id="c2"></div></section></div>' +
      '<div class="grid2" style="margin-top:16px"><section class="card"><h3>Waktu rata-rata per soal</h3><p class="desc">Dalam detik. Turun berarti makin cepat.</p><div id="c3"></div></section>' +
      '<section class="card"><h3>Kalender latihan</h3><p class="desc">Lima minggu terakhir; angka = jumlah set pada hari itu.</p><div id="cal"></div></section></div>';
    v.querySelectorAll('.seg').forEach((b) => (b.onclick = () => { range = +b.dataset.r; render(); }));
    const base = (s) => '<b>' + U.fmtShort(s.day) + ' ' + U.fmtClock(s.finishedAt) + '</b><br>';
    lineChart('c1', shown.map((s) => ({ x: U.fmtShort(s.day), y: s.score, mark: s.plus > 0, tip: base(s) + 'Nilai ' + s.label + ' · PG ' + s.pgCorrect + '/' + s.nPG + ' · Isian ' + s.isianCorrect + '/' + s.nIsian })),
      { label: 'Nilai per set', step: shown.some((s) => s.score > 100) ? 0 : 20, minMax: 100, avg: avg(shown.map((s) => s.score)), legend: '<div class="legend"><span><i style="background:var(--teal)"></i>nilai biasa</span><span><i style="background:var(--accent)"></i>nilai dengan tanda plus</span></div>' });
    lineChart('c2', shown.map((s) => ({ x: U.fmtShort(s.day), y: Math.round(s.durationMs / 6000) / 10, tip: base(s) + U.fmtDur(s.durationMs) + ' · nilai ' + s.label })), { label: 'Waktu per set', avg: avg(shown.map((s) => s.durationMs / 60000)), yFmt: (g) => String(Math.round(g * 10) / 10).replace('.', ',') });
    lineChart('c3', shown.map((s) => ({ x: U.fmtShort(s.day), y: sec(s.durationMs / Math.max(1, s.nPG + s.nIsian)), tip: base(s) + sec(s.durationMs / Math.max(1, s.nPG + s.nIsian)) + ' dtk per soal' })), { label: 'Waktu per soal', avg: avg(shown.map((s) => s.durationMs / 1000 / Math.max(1, s.nPG + s.nIsian))) });
    // kalender 5 minggu, mulai Senin
    const [y, m, d] = today.split('-').map(Number), dowToday = (new Date(y, m - 1, d).getDay() + 6) % 7;
    let cal = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((h) => '<div class="h">' + h + '</div>').join('');
    for (let i = 28 + dowToday; i >= dowToday - 6; i--) {
      const k = U.addDays(today, -i), n = st.perDay[k] || 0;
      cal += i < 0 ? '<div class="h"></div>' : '<div class="' + (n >= 3 ? 'c3' : n === 2 ? 'c2' : n === 1 ? 'c1' : '') + (i === 0 ? ' tdy' : '') + '" title="' + U.fmtDay(k) + ': ' + n + ' set">' + (n || +k.slice(8)) + '</div>';
    }
    document.getElementById('cal').innerHTML = '<div class="cal">' + cal + '</div><div class="legend"><span>Kotak berwarna = ada latihan (angka = jumlah set). Kotak polos menampilkan tanggal.</span></div>';
  }

  // ---------- riwayat ----------
  function riwayat(v) {
    const rows = data.sessions.map((s) => '<tr class="row" data-id="' + s.id + '"><td>' + U.fmtDay(s.day) + '</td><td>' + U.fmtClock(s.finishedAt) + '</td><td><b>' + U.labelHtml(s.label) + '</b></td><td class="num">' + s.pgCorrect + '/' + s.nPG + '</td><td class="num">' + s.isianCorrect + '/' + s.nIsian + '</td><td class="num">' + U.fmtTime(s.durationMs) + '</td><td class="num">' + sec(s.durationMs / Math.max(1, s.nPG + s.nIsian)) + ' dtk</td><td class="num"><button class="btn ghost sm del" data-id="' + s.id + '">Hapus</button></td></tr>').join('');
    v.innerHTML = '<section class="card"><h3>Semua set latihan</h3><p class="desc">Klik baris untuk melihat jawaban, waktu tiap soal, dan pembahasan.</p><div class="tblwrap">' +
      (rows ? '<table class="tbl"><thead><tr><th>Tanggal</th><th>Selesai</th><th>Nilai</th><th class="num">PG</th><th class="num">Isian</th><th class="num">Durasi</th><th class="num">Per soal</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>' : '<p class="empty">Belum ada set yang dikerjakan.</p>') + '</div></section>';
    v.querySelectorAll('tr.row').forEach((tr) => (tr.onclick = (e) => { if (!e.target.closest('.del')) detail(tr.dataset.id); }));
    v.querySelectorAll('.del').forEach((b) => (b.onclick = async () => {
      if (!confirm('Hapus set ini secara permanen? Streak dan statistik akan ikut berubah.')) return;
      try { await api('/api/admin/sessions/' + b.dataset.id, { method: 'DELETE' }); await refresh(); } catch (e) { alert(e.message); }
    }));
  }
  async function detail(id) {
    const m = document.createElement('div'); m.className = 'modal wide'; m.innerHTML = '<div class="card"><p class="empty">Memuat…</p></div>'; document.body.appendChild(m);
    m.onclick = (e) => { if (e.target === m) m.remove(); };
    try {
      const s = await api('/api/sessions/' + id);
      m.firstChild.innerHTML = '<div style="display:flex;align-items:center;gap:12px"><div style="flex:1"><h3>Nilai ' + U.labelHtml(s.label) + '</h3><p>' + U.fmtDay(s.day) + ' · selesai ' + U.fmtClock(s.finishedAt) + ' · ' + U.fmtDur(s.durationMs) + '</p></div><button class="btn ghost sm" id="mx">Tutup</button></div>' + U.reviewHtml(s.items, false);
      m.querySelector('#mx').onclick = () => m.remove();
    } catch (e) { m.firstChild.innerHTML = '<p class="empty">' + U.esc(e.message) + '</p>'; }
  }

  // ---------- analisis ----------
  function analisis(v) {
    const byTopic = {}, byTid = {}, byType = [{ n: 0, ok: 0, ms: 0 }, { n: 0, ok: 0, ms: 0 }];
    for (const s of data.sessions) for (const [tid, topic, isIsi, ok, ms] of s.brief || []) {
      for (const g of [(byTopic[topic] = byTopic[topic] || { n: 0, ok: 0, ms: 0 }), (byTid[tid] = byTid[tid] || { n: 0, ok: 0, ms: 0, topic }), byType[isIsi ? 1 : 0]]) { g.n++; g.ok += ok; g.ms += ms; }
    }
    const pct = (g) => (g.n ? Math.round((100 * g.ok) / g.n) : 0);
    const tk = Object.keys(E.topics).filter((k) => byTopic[k]);
    const maxT = Math.max(1, ...tk.map((k) => byTopic[k].ms / byTopic[k].n));
    const bars = (fn) => tk.map(fn).join('') || '<p class="empty">Belum ada data.</p>';
    const tids = Object.keys(byTid).sort((a, b) => pct(byTid[a]) - pct(byTid[b]) || byTid[b].n - byTid[a].n);
    v.innerHTML = '<div class="kpis" style="grid-template-columns:repeat(4,1fr)">' + kpi('Ketepatan PG', byType[0].n ? pct(byType[0]) + '%' : '–', byType[0].n + ' soal') + kpi('Ketepatan isian', byType[1].n ? pct(byType[1]) + '%' : '–', byType[1].n + ' soal') +
      kpi('Waktu per soal PG', byType[0].n ? sec(byType[0].ms / byType[0].n) : '–', 'detik') + kpi('Waktu per soal isian', byType[1].n ? sec(byType[1].ms / byType[1].n) : '–', 'detik') + '</div>' +
      '<div class="grid2" style="margin-top:16px"><section class="card"><h3>Ketepatan per topik</h3><p class="desc">Persentase jawaban benar dari semua soal topik itu.</p>' + bars((k) => '<div class="hbar"><span>' + E.topics[k] + '</span><div class="track"><div class="fill" style="width:' + pct(byTopic[k]) + '%"></div></div><span class="val">' + pct(byTopic[k]) + '% <small>(' + byTopic[k].n + ')</small></span></div>') + '</section>' +
      '<section class="card"><h3>Waktu rata-rata per topik</h3><p class="desc">Detik per soal.</p>' + bars((k) => { const t = byTopic[k].ms / byTopic[k].n; return '<div class="hbar"><span>' + E.topics[k] + '</span><div class="track"><div class="fill" style="width:' + (100 * t) / maxT + '%"></div></div><span class="val">' + sec(t) + ' dtk</span></div>'; }) + '</section></div>' +
      '<section class="card"><h3>Per tipe soal</h3><p class="desc">Diurutkan dari yang paling sering salah — ini bahan latihan tambahan yang paling berguna.</p><div class="tblwrap">' +
      (tids.length ? '<table class="tbl"><thead><tr><th>Tipe soal</th><th>Topik</th><th class="num">Dikerjakan</th><th class="num">Benar</th><th class="num">Ketepatan</th><th class="num">Rata-rata waktu</th></tr></thead><tbody>' +
        tids.map((t) => { const g = byTid[t]; return '<tr><td>' + (tname[t] || t) + '</td><td>' + (E.topics[g.topic] || '') + '</td><td class="num">' + g.n + '</td><td class="num">' + g.ok + '</td><td class="num"><b>' + pct(g) + '%</b></td><td class="num">' + sec(g.ms / g.n) + ' dtk</td></tr>'; }).join('') + '</tbody></table>' : '<p class="empty">Belum ada data.</p>') + '</div></section>';
  }

  // ---------- pengaturan ----------
  function atur(v) {
    const c = data.config;
    v.innerHTML = '<section class="card"><h3>Pengaturan latihan</h3><p class="desc">Berlaku untuk set yang dimulai setelah disimpan. Set lama tidak berubah.</p><form class="form" id="cf">' +
      '<label>Nama anak<input type="text" id="f-name" maxlength="40" value="' + U.esc(c.childName) + '"></label>' +
      '<label>Target set per hari<small>Minimal set selesai agar hari itu dihitung dalam streak.</small><input type="number" id="f-target" min="1" max="10" value="' + c.dailyTarget + '"></label>' +
      '<label>Jumlah soal pilihan ganda<input type="number" id="f-pg" min="1" max="40" value="' + c.nPG + '"></label>' +
      '<label>Jumlah soal isian<input type="number" id="f-isi" min="0" max="10" value="' + c.nIsian + '"></label>' +
      '<label>Skor per soal benar<input type="number" id="f-pt" min="1" max="100" value="' + c.point + '"></label>' +
      '<label>Batas tanda plus<small>Isian menjadi tanda “+” bila PG yang salah paling banyak sekian soal.</small><input type="number" id="f-miss" min="0" max="40" value="' + c.plusMiss + '"></label>' +
      '<label>Tingkat kesulitan<select id="f-level"><option value="mudah">Mudah–sedang</option><option value="campuran">Campuran (semua tingkat)</option><option value="menantang">Sedang–menantang</option></select></label>' +
      '<div class="full"><label>Topik yang diujikan</label><div class="checks">' + Object.keys(E.topics).map((k) => '<label><input type="checkbox" class="f-topic" value="' + k + '"' + (c.topics.includes(k) ? ' checked' : '') + '>' + E.topics[k] + '</label>').join('') + '</div></div>' +
      '<div class="full preview-score" id="prev"></div>' +
      '<div class="full" style="display:flex;gap:12px;align-items:center"><button class="btn">Simpan pengaturan</button><span id="cmsg"></span></div></form></section>' +
      '<section class="card"><h3>Cadangan data</h3><p class="desc">Unduh seluruh riwayat untuk disimpan sendiri atau dianalisis di Excel.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn ghost sm" id="x-csv">Unduh ringkasan (CSV)</button><button class="btn ghost sm" id="x-json">Unduh lengkap (JSON)</button></div></section>';
    document.getElementById('f-level').value = c.level;
    const read = () => ({ childName: document.getElementById('f-name').value, dailyTarget: +document.getElementById('f-target').value, nPG: +document.getElementById('f-pg').value, nIsian: +document.getElementById('f-isi').value, point: +document.getElementById('f-pt').value, plusMiss: +document.getElementById('f-miss').value, level: document.getElementById('f-level').value, topics: [...v.querySelectorAll('.f-topic:checked')].map((x) => x.value) });
    const preview = () => {
      const f = read(); if (!(f.nPG > 0) || !(f.point > 0)) return;
      const miss = Math.min(f.plusMiss, f.nPG), a = U.score(f, f.nPG - miss, Math.min(1, f.nIsian)), b2 = U.score(f, Math.max(0, f.nPG - miss - 1), Math.min(1, f.nIsian)), top = U.score(f, f.nPG, f.nIsian);
      document.getElementById('prev').innerHTML = '<b>Contoh penilaian:</b> ' + f.nPG + ' PG + ' + f.nIsian + ' isian. Nilai tertinggi <b>' + U.labelHtml(top.label) + '</b>. PG benar ' + (f.nPG - miss) + ' dan isian benar ' + Math.min(1, f.nIsian) + ' → <b>' + U.labelHtml(a.label) + '</b>. PG benar ' + Math.max(0, f.nPG - miss - 1) + ' dan isian benar ' + Math.min(1, f.nIsian) + ' → <b>' + U.labelHtml(b2.label) + '</b> (isian ikut dijumlahkan).';
    };
    v.querySelectorAll('input,select').forEach((el) => (el.oninput = preview)); preview();
    document.getElementById('cf').onsubmit = async (e) => {
      e.preventDefault(); const msg = document.getElementById('cmsg'), f = read();
      if (!f.topics.length) { msg.className = 'msg-err'; msg.textContent = 'Pilih minimal satu topik.'; return; }
      try { const r = await api('/api/admin/config', { method: 'PUT', body: f }); data.config = r.config; msg.className = 'msg-ok'; msg.textContent = 'Tersimpan.'; }
      catch (err) { msg.className = 'msg-err'; msg.textContent = err.message; }
    };
    const dl = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
    document.getElementById('x-csv').onclick = () => dl('latihan-emc-' + U.dayKey() + '.csv', '\ufeff' + ['tanggal;jam_selesai;nilai;skor;plus;pg_benar;jumlah_pg;isian_benar;jumlah_isian;durasi_detik;detik_per_soal'].concat(data.sessions.slice().reverse().map((s) => [s.day, U.fmtClock(s.finishedAt), s.label, s.score, s.plus, s.pgCorrect, s.nPG, s.isianCorrect, s.nIsian, sec(s.durationMs), sec(s.durationMs / Math.max(1, s.nPG + s.nIsian))].join(';'))).join('\r\n'), 'text/csv');
    document.getElementById('x-json').onclick = async () => { try { dl('latihan-emc-' + U.dayKey() + '.json', JSON.stringify(await api('/api/admin/export', { timeout: 60000 })), 'application/json'); } catch (e) { alert(e.message); } };
  }

  // ---------- bank soal ----------
  function bank(v) {
    const per = {}; E.templates.forEach((t) => (per[t.topic] = (per[t.topic] || 0) + 1));
    v.innerHTML = '<div class="kpis" style="grid-template-columns:repeat(6,1fr)">' + kpi('Tipe soal', E.templates.length) + Object.keys(E.topics).map((k) => kpi(E.topics[k], per[k] || 0)).join('') + '</div>' +
      '<section class="card"><h3>Daftar tipe soal</h3><p class="desc">Setiap tipe menghasilkan soal baru dengan angka acak setiap kali dipakai, jadi variasinya praktis tidak terbatas. Klik “Contoh” untuk melihat salah satu variasi beserta kunci dan pembahasannya.</p><div class="tblwrap"><table class="tbl"><thead><tr><th>Tipe soal</th><th>Topik</th><th>Tingkat</th><th>Bentuk</th><th></th></tr></thead><tbody>' +
      E.templates.map((t) => '<tr><td>' + t.name + '</td><td>' + E.topics[t.topic] + '</td><td>' + ['', 'Mudah', 'Sedang', 'Menantang'][t.lvl] + '</td><td>' + (E.canIsian(t) ? 'PG / isian' : 'PG') + '</td><td class="num"><button class="btn ghost sm ex" data-id="' + t.id + '">Contoh</button></td></tr>').join('') + '</tbody></table></div></section>';
    v.querySelectorAll('.ex').forEach((b) => (b.onclick = () => sample(b.dataset.id)));
  }
  function sample(id) {
    const t = E.templates.find((x) => x.id === id);
    const m = document.createElement('div'); m.className = 'modal wide'; document.body.appendChild(m);
    m.onclick = (e) => { if (e.target === m) m.remove(); };
    const draw = () => {
      const it = E.make(t, 'pg', (Math.random() * 4294967296) >>> 0); it.given = null; it.correct = true; it.ms = 0;
      m.innerHTML = '<div class="card"><div style="display:flex;align-items:center;gap:10px"><h3 style="flex:1">' + t.name + '</h3><button class="btn sm" id="again">Contoh lain</button><button class="btn ghost sm" id="mx">Tutup</button></div>' + U.reviewHtml([it], false).replace('<details class="exp"', '<details class="exp" open') + '</div>';
      m.querySelector('#again').onclick = draw; m.querySelector('#mx').onclick = () => m.remove();
    };
    draw();
  }

  token ? refresh() : login();
})();
