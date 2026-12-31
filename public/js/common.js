/* Fungsi bersama halaman latihan dan admin: skor, streak, waktu, API, tampilan pembahasan. */
(function (root) {
  const E = (root.EMC = root.EMC || {});
  const U = (E.util = {});

  U.DEFAULT_CONFIG = { childName: '', nPG: 10, nIsian: 2, point: 10, plusMiss: 1, level: 'campuran', topics: ['bil', 'alj', 'geo', 'stat', 'komb'], dailyTarget: 1 };

  /* Aturan skor:
     - Tiap soal benar = `point`, salah = 0.
     - Jika PG yang salah <= plusMiss (bawaan 1, artinya PG >= 90 dari 100), isian TIDAK ditambahkan ke skor,
       melainkan menjadi tanda "+" sebanyak isian yang benar (90+, 100++, ...).
     - Jika tidak, skor isian ikut dijumlahkan. */
  U.score = function (cfg, pgCorrect, isianCorrect) {
    const pg = pgCorrect * cfg.point;
    const plusMode = cfg.nPG - pgCorrect <= cfg.plusMiss;
    if (plusMode) return { score: pg, plus: isianCorrect, label: pg + '+'.repeat(isianCorrect), plusMode };
    const total = pg + isianCorrect * cfg.point;
    return { score: total, plus: 0, label: String(total), plusMode };
  };

  const pad = (x) => String(x).padStart(2, '0');
  U.dayKey = (d) => { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  U.addDays = (key, k) => { const [y, m, d] = key.split('-').map(Number); return U.dayKey(new Date(y, m - 1, d + k)); };
  U.fmtTime = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); const m = Math.floor(s / 60); return m >= 60 ? Math.floor(m / 60) + ':' + pad(m % 60) + ':' + pad(s % 60) : pad(m) + ':' + pad(s % 60); };
  U.fmtDur = (ms) => { const s = Math.round(ms / 1000); if (s < 60) return s + ' dtk'; const m = Math.floor(s / 60); return m + ' mnt' + (s % 60 ? ' ' + (s % 60) + ' dtk' : ''); };
  const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  U.fmtDay = (key) => { const [y, m, d] = key.split('-').map(Number); const dt = new Date(y, m - 1, d); return HARI[dt.getDay()] + ', ' + d + ' ' + BULAN[m - 1] + ' ' + y; };
  U.fmtShort = (key) => { const [, m, d] = key.split('-').map(Number); return d + ' ' + BULAN[m - 1]; };
  U.fmtClock = (ts) => { const d = new Date(ts); return pad(d.getHours()) + '.' + pad(d.getMinutes()); };
  U.dow = (key) => { const [y, m, d] = key.split('-').map(Number); return ['M', 'S', 'S', 'R', 'K', 'J', 'S'][new Date(y, m - 1, d).getDay()]; };

  // streak harian: hari dihitung bila jumlah set selesai >= target
  U.streak = function (sessions, target) {
    target = target || 1;
    const perDay = {};
    for (const s of sessions) perDay[s.day] = (perDay[s.day] || 0) + 1;
    const ok = (k) => (perDay[k] || 0) >= target;
    const today = U.dayKey();
    let cur = 0, k = ok(today) ? today : U.addDays(today, -1);
    while (ok(k)) { cur++; k = U.addDays(k, -1); }
    let best = 0, run = 0, prev = null;
    for (const d of Object.keys(perDay).filter(ok).sort()) { run = prev && U.addDays(prev, 1) === d ? run + 1 : 1; best = Math.max(best, run); prev = d; }
    return { current: cur, best: Math.max(best, cur), perDay, todayCount: perDay[today] || 0, doneToday: ok(today) };
  };

  U.api = async function (path, opt) {
    opt = opt || {};
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), opt.timeout || 12000);
    try {
      const res = await fetch(path, { method: opt.method || 'GET', signal: ctl.signal, headers: Object.assign({ 'content-type': 'application/json' }, opt.token ? { authorization: 'Bearer ' + opt.token } : {}), body: opt.body ? JSON.stringify(opt.body) : undefined });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data) { const err = new Error((data && data.error) || 'Gagal menghubungi server (' + res.status + ')'); err.status = res.status; throw err; }
      return data;
    } finally { clearTimeout(timer); }
  };

  U.esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  U.store = {
    get(k, def) { try { const v = localStorage.getItem(k); return v === null ? def : JSON.parse(v); } catch { return def; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
    del(k) { try { localStorage.removeItem(k); } catch {} },
  };

  // label skor dengan tanda plus berwarna
  U.labelHtml = (label) => { const m = String(label).match(/^(\d+)(\+*)$/); return m ? m[1] + (m[2] ? '<span class="plus">' + m[2] + '</span>' : '') : U.esc(label); };

  // daftar pembahasan satu set (dipakai halaman hasil dan admin)
  U.reviewHtml = function (items, openWrong) {
    const L = 'ABCD';
    const topics = (E.topics) || {};
    let nPG = 0, nIs = 0;
    return items.map((it) => {
      const isPG = it.type === 'pg';
      const no = isPG ? ++nPG : ++nIs;
      const blank = it.given === null || it.given === undefined || it.given === '';
      const status = it.correct ? 'ok' : blank ? 'blank' : 'bad';
      const stText = it.correct ? 'Benar' : blank ? 'Kosong' : 'Salah';
      let ans;
      if (isPG) {
        ans = '<ol class="opts rv">' + it.opts.map((o, i) =>
          '<li class="' + (i === it.key ? 'key' : i === it.given ? 'wrong' : '') + '"><span class="let">' + L[i] + '</span><span class="otx">' + o + '</span>' +
          (i === it.key ? '<span class="tag">kunci</span>' : i === it.given ? '<span class="tag">jawabanmu</span>' : '') + '</li>').join('') + '</ol>';
      } else {
        ans = '<div class="isi-rv"><div><span class="k">Jawabanmu</span><b class="' + (it.correct ? 'g' : 'r') + '">' + (blank ? '—' : U.esc(it.given)) + '</b></div><div><span class="k">Kunci</span><b class="g">' + it.keyText + '</b></div></div>';
      }
      return '<article class="rv-item ' + status + '">' +
        '<header><span class="no">' + (isPG ? 'PG ' : 'Isian ') + no + '</span><span class="st ' + status + '">' + stText + '</span>' +
        '<span class="meta">' + (topics[it.topic] || '') + '</span><span class="tm">' + U.fmtDur(it.ms || 0) + '</span></header>' +
        '<div class="qtext">' + it.q + '</div>' + (it.fig ? '<div class="figwrap">' + it.fig + '</div>' : '') + ans +
        '<details class="exp"' + (openWrong && !it.correct ? ' open' : '') + '><summary>Pembahasan</summary><div class="exp-body">' + it.exp + '</div></details></article>';
    }).join('');
  };
})(typeof window !== 'undefined' ? window : globalThis);
