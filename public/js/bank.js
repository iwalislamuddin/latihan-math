/* Bank soal EMC — inti: RNG, pembantu tampilan matematika, dan penyusun set.
   Setiap templat menghasilkan soal baru dengan angka acak, jadi bank ini praktis tidak habis. */
(function (root) {
  const B = (root.EMC = root.EMC || {});

  // ---------- RNG berbenih ----------
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  B.rng = function (seed) {
    const f = mulberry32(seed >>> 0);
    return {
      f,
      int: (a, b) => a + Math.floor(f() * (b - a + 1)),
      pick: (arr) => arr[Math.floor(f() * arr.length)],
      bool: () => f() < 0.5,
      shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
          const j = Math.floor(f() * (i + 1));
          [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
      },
    };
  };

  // ---------- pembantu matematika ----------
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const lcm = (a, b) => (a / gcd(a, b)) * b;
  const comb = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
  const isPrime = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const isSquare = (n) => Number.isInteger(Math.sqrt(n));

  // ---------- pembantu tampilan ----------
  const MIN = '\u2212';
  const n = (x) => (x < 0 ? MIN + Math.abs(x) : String(x));           // bilangan dengan tanda minus yang benar
  const np = (x) => (x < 0 ? '(' + n(x) + ')' : String(x));           // negatif dalam kurung
  const rp = (x) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); // pemisah ribuan
  const dec = (x) => String(x).replace('.', ',');                      // desimal gaya Indonesia
  const v = (s) => '<i class="v">' + s + '</i>';
  const fr = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
  const sq = (x) => '<span class="sq"><span class="rad">\u221a</span><span class="radc">' + x + '</span></span>';
  const sup = (x) => '<sup>' + x + '</sup>';
  const eq = (s) => '<div class="eq">' + s + '</div>';
  const b = (s) => '<b>' + s + '</b>';
  const steps = (...a) => a.filter(Boolean).map((s) => '<p>' + s + '</p>').join('');
  // pecahan [p,q] -> html tersederhana
  const red = (p, q) => { const g = gcd(p, q) || 1; p /= g; q /= g; if (q < 0) { p = -p; q = -q; } return [p, q]; };
  const frh = (p, q) => { [p, q] = red(p, q); if (q === 1) return n(p); return (p < 0 ? MIN : '') + fr(Math.abs(p), q); };
  // suku linear: lin(3,-1) -> "3x − 1"
  const lin = (m, c, x) => {
    x = x || v('x');
    let s = m === 0 ? '' : (m === 1 ? '' : m === -1 ? MIN : n(m)) + x;
    if (c !== 0 || s === '') s += s === '' ? n(c) : (c < 0 ? ' ' + MIN + ' ' + Math.abs(c) : ' + ' + c);
    return s;
  };
  const svg = (w, h, body) =>
    '<svg class="fig" viewBox="0 0 ' + w + ' ' + h + '" style="max-width:' + w + 'px" role="img" aria-label="Gambar soal">' + body + '</svg>';
  const tx = (x, y, s, cls, anchor) =>
    '<text x="' + x + '" y="' + y + '" class="' + (cls || 'lb') + '" text-anchor="' + (anchor || 'middle') + '">' + s + '</text>';
  const ln = (x1, y1, x2, y2, cls) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + (cls || 'ln') + '"/>';
  const poly = (pts, cls) => '<polygon points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" class="' + (cls || 'ln') + '"/>';
  const f1 = (x) => Math.round(x * 10) / 10;

  B.h = { gcd, lcm, comb, isPrime, isSquare, n, np, rp, dec, v, fr, sq, sup, eq, b, steps, red, frh, lin, svg, tx, ln, poly, f1, MIN };

  // ---------- pendaftaran templat ----------
  B.templates = [];
  B.topics = {
    bil: 'Bilangan & Aritmetika',
    alj: 'Aljabar',
    geo: 'Geometri',
    stat: 'Statistika & Peluang',
    komb: 'Kombinatorika & Logika',
  };
  // add(id, topik, level 1-3, nama singkat, fn(r) -> {q, fig?, ans, wrong?, choices?, fmt?, exp, isian?})
  B.add = function (id, topic, lvl, name, fn, opt) {
    B.templates.push(Object.assign({ id, topic, lvl, name, fn }, opt || {}));
  };

  // ---------- pembuat pilihan ganda ----------
  function numOptions(r, ans, wrong, fmt) {
    const out = [];
    const ok = (x) => Number.isFinite(x) && Number.isInteger(x) && x !== ans && !out.includes(x);
    for (const w of r.shuffle((wrong || []).filter((x) => x !== undefined))) { if (out.length < 3 && ok(w)) out.push(w); }
    const a = Math.abs(ans);
    const base = a < 12 ? [1, 2, 3, 4] : a < 60 ? [1, 2, 3, 4, 5, 6, 10] : a < 400 ? [2, 4, 5, 10, 12, 20] : [10, 20, 50, 100, Math.round(a / 10)];
    let guard = 0;
    while (out.length < 3 && guard++ < 200) {
      const d = r.pick(base) * (r.bool() ? 1 : -1);
      const c = ans + d;
      if (ans >= 0 && c < 0) continue;
      if (ans > 0 && c === 0) continue;
      if (ok(c)) out.push(c);
    }
    const all = r.shuffle([ans, ...out]);
    const f = fmt || n;
    return { opts: all.map((x) => f(x)), key: all.indexOf(ans), keyText: f(ans) };
  }
  function choiceOptions(r, choices) {
    const correct = choices[0];
    const uniq = [];
    for (const c of choices) if (!uniq.includes(c)) uniq.push(c);
    const pool = [correct, ...r.shuffle(uniq.slice(1)).slice(0, 3)];
    const all = r.shuffle(pool);
    return { opts: all, key: all.indexOf(correct), keyText: correct };
  }
  // pilihan berupa pecahan: correct [p,q], wrongs [[p,q]..] — dibuang yang nilainya sama
  B.fracChoices = function (r, correct, wrongs) {
    const [cp, cq] = red(correct[0], correct[1]);
    const seen = [cp / cq];
    const list = [frh(cp, cq)];
    const push = (p, q) => {
      if (!q || p <= 0 && cp > 0) return;
      const val = p / q;
      if (seen.some((s) => Math.abs(s - val) < 1e-9)) return;
      seen.push(val); list.push(frh(p, q));
    };
    for (const w of wrongs) push(w[0], w[1]);
    let g = 0;
    while (list.length < 4 && g++ < 60) push(cp + r.pick([-2, -1, 1, 2, 3]), cq + r.pick([0, 0, 1, -1]));
    return list;
  };

  // membuat satu soal dari templat
  B.make = function (tpl, type, seed) {
    const r = B.rng(seed);
    const o = tpl.fn(r);
    const item = { tid: tpl.id, topic: tpl.topic, lvl: tpl.lvl, type, q: o.q, fig: o.fig || '', exp: o.exp, seed };
    if (type === 'isian') {
      item.key = o.ans;
      item.keyText = n(o.ans);
      item.q += '<p class="hint">Tulis angkanya saja.</p>';
    } else {
      const res = o.choices ? choiceOptions(r, o.choices) : numOptions(r, o.ans, o.wrong, o.fmt);
      item.opts = res.opts; item.key = res.key; item.keyText = res.keyText;
    }
    return item;
  };

  B.canIsian = (t) => !t.choice && t.isian !== false;

  /* Menyusun satu set latihan.
     cfg: { nPG, nIsian, topics:[...], level:'mudah'|'campuran'|'menantang', recent:[tid...] } */
  B.buildSet = function (cfg, seed) {
    const r = B.rng(seed);
    const topics = cfg.topics && cfg.topics.length ? cfg.topics : Object.keys(B.topics);
    const lv = cfg.level === 'mudah' ? [1, 2] : cfg.level === 'menantang' ? [2, 3] : [1, 2, 3];
    let pool = B.templates.filter((t) => topics.includes(t.topic) && lv.includes(t.lvl));
    if (!pool.length) pool = B.templates.slice();
    const recent = cfg.recent || [];
    const fresh = (t) => (recent.includes(t.id) ? 1 : 0);
    const used = new Set();
    const takeFrom = (cands, count) => {
      const picked = [];
      let round = 0;
      while (picked.length < count && round < 50) {
        // kelompokkan per topik lalu ambil bergiliran supaya topik merata
        const byTopic = {};
        for (const t of r.shuffle(cands)) {
          if (used.has(t.id) && round === 0) continue;
          (byTopic[t.topic] = byTopic[t.topic] || []).push(t);
        }
        for (const k in byTopic) byTopic[k].sort((x, y) => fresh(x) - fresh(y));
        const keys = r.shuffle(Object.keys(byTopic));
        if (!keys.length) { round++; continue; }
        let progressed = true;
        while (picked.length < count && progressed) {
          progressed = false;
          for (const k of keys) {
            const t = byTopic[k].shift();
            if (!t) continue;
            picked.push(t); used.add(t.id); progressed = true;
            if (picked.length >= count) break;
          }
        }
        round++;
      }
      return picked;
    };
    // isian: utamakan soal yang lebih menantang, seperti di EMC
    let isiPool = pool.filter(B.canIsian);
    if (!isiPool.length) isiPool = B.templates.filter(B.canIsian);
    const hard = isiPool.filter((t) => t.lvl >= 2);
    const isiT = takeFrom(hard.length >= cfg.nIsian * 3 ? hard : isiPool, cfg.nIsian);
    const pgT = takeFrom(pool, cfg.nPG).sort((x, y) => x.lvl - y.lvl);
    const mk = (t, type) => B.make(t, type, Math.floor(r.f() * 4294967296));
    return [...pgT.map((t) => mk(t, 'pg')), ...isiT.map((t) => mk(t, 'isian'))];
  };

  if (typeof module !== 'undefined') module.exports = B;
})(typeof window !== 'undefined' ? window : globalThis);
