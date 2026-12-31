/* Bank soal EMC — bagian B: Geometri (dengan gambar), Statistika & Peluang, Kombinatorika */
(function (root) {
  const B = root.EMC;
  const { gcd, comb, isPrime, n, np, rp, dec, v, fr, sq, sup, eq, b, steps, frh, svg, tx, ln, poly, f1, MIN } = B.h;
  const add = B.add;
  const DEG = '\u00b0', PI = '\u03c0', ANG = '\u2220';
  const rad = (d) => (d * Math.PI) / 180;
  const circ = (cx, cy, rr, cls) => `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(rr)}" class="${cls || 'ln'}"/>`;
  const dot = (px, py) => `<circle cx="${f1(px)}" cy="${f1(py)}" r="3.5" class="dot"/>`;
  const note = '<p class="hint">Gambar tidak digambar sesuai skala.</p>';

  // ================= GEOMETRI =================
  add('triang', 'geo', 1, 'Sudut luar segitiga', (r) => {
    let p, q; do { p = r.int(52, 82); q = r.int(24, 46); } while (p - q < 9);
    const A = [95, 28], Bp = [30, 172], C = [300, 172], D = [165, 172];
    const fig = svg(330, 200, poly([A, Bp, C]) + ln(A[0], A[1], D[0], D[1]) +
      tx(A[0] - 4, A[1] - 8, 'A') + tx(Bp[0] - 12, Bp[1] + 6, 'B') + tx(C[0] + 12, C[1] + 6, 'C') + tx(D[0] + 2, D[1] + 20, 'D') +
      tx(D[0] - 22, D[1] - 8, p + DEG, 'lb sm') + tx(C[0] - 44, C[1] - 6, q + DEG, 'lb sm') + tx(A[0] + 27, A[1] + 42, '?', 'lb q'));
    return {
      q: steps(`Pada segitiga berikut, ${ANG}ADB = ${b(p + DEG)} dan ${ANG}ACD = ${b(q + DEG)}.`, `Besar ${ANG}CAD adalah ....${DEG}`) + note, fig,
      ans: p - q, wrong: [180 - p - q, p + q - 90, 90 - q, p - q + 10, 180 - p].filter((z) => z > 0),
      exp: steps(`${ANG}ADB adalah sudut luar segitiga ACD di titik D, sehingga ${ANG}ADB = ${ANG}ACD + ${ANG}CAD.`, `${ANG}CAD = ${p}${DEG} ${MIN} ${q}${DEG} = ${b(p - q + DEG)}.`),
    };
  });

  add('rectri', 'geo', 1, 'Segitiga dalam persegi panjang', (r) => {
    const k = r.int(1, 3), L = 2 * (k + 1) * r.int(3, 12), ans = L * k / (2 * (k + 1));
    const ex = 40 + 230 / (k + 1);
    const fig = svg(310, 200, poly([[ex, 40], [270, 40], [40, 160]], 'sh') + poly([[40, 40], [270, 40], [270, 160], [40, 160]]) +
      tx(30, 36, 'A') + tx(280, 36, 'B') + tx(280, 176, 'C') + tx(30, 176, 'D') + tx(ex, 30, 'E'));
    return {
      q: steps(`Luas persegi panjang ABCD adalah ${b(L)} satuan luas dan ${k === 1 ? 'AE = EB' : `AE : EB = 1 : ${k}`}.`, 'Luas segitiga yang diarsir adalah .... satuan luas.'), fig,
      ans, wrong: [L / 2, L / (k + 1), L / 4, L - ans, ans / 2].filter(Number.isInteger),
      exp: steps(`Segitiga DEB beralas EB dan tingginya sama dengan lebar persegi panjang (AD).`,
        `EB = ${frh(k, k + 1)} AB, jadi luasnya ${fr(1, 2)} × ${frh(k, k + 1)} × AB × AD = ${frh(k, 2 * (k + 1))} × luas persegi panjang.`,
        `Luas = ${frh(k, 2 * (k + 1))} × ${L} = ${b(ans)}.`),
    };
  });

  add('shadow', 'geo', 1, 'Kesebangunan bayangan', (r) => {
    let h, s, H, S;
    do { [h, s] = r.pick([[1.5, 0.5], [1.5, 0.75], [1.6, 0.8], [1.8, 1.2], [1.5, 2], [1.2, 0.8], [1.6, 2.4], [1.5, 2.5]]); H = r.int(6, 24); S = H * s / h; } while (Math.abs(S * 10 - Math.round(S * 10)) > 1e-9);
    S = Math.round(S * 10) / 10;
    const [nama, benda] = r.pick([['Nadia', 'tiang bendera'], ['Reza', 'pohon'], ['Tari', 'menara air']]);
    const fig = svg(330, 180, ln(15, 160, 315, 160) + ln(60, 160, 60, 110) + ln(60, 110, 100, 160, 'ln dash') + ln(190, 160, 190, 30) + ln(190, 30, 294, 160, 'ln dash') +
      tx(48, 140, dec(h), 'lb sm', 'end') + tx(82, 176, dec(s), 'lb sm') + tx(180, 100, '?', 'lb q', 'end') + tx(242, 176, dec(S), 'lb sm'));
    return {
      q: steps(`Pada suatu siang, ${nama} yang tingginya ${b(dec(h) + ' m')} memiliki bayangan sepanjang ${b(dec(s) + ' m')}. Pada saat yang sama, bayangan sebuah ${benda} panjangnya ${b(dec(S) + ' m')}.`, `Tinggi ${benda} tersebut adalah .... m.`) + note, fig,
      ans: H, wrong: [Math.round(S * s / h), H + 2, H - 2, Math.round(S + h), H * 2],
      exp: steps('Sinar matahari datang dengan sudut yang sama, sehingga kedua segitiga sebangun: tinggi : bayangan selalu sama.',
        `${fr('tinggi ' + benda, dec(S))} = ${fr(dec(h), dec(s))}`, `Tinggi ${benda} = ${dec(S)} × ${dec(h)} : ${dec(s)} = ${b(H)} m.`),
    };
  });

  add('circ3', 'geo', 3, 'Lingkaran melalui tiga titik', (r) => {
    let [p, q, rr] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [4, 3, 5], [12, 5, 13]]);
    const a = r.int(-3, 4), c = r.int(-3, 4), P1 = [a, c], P2 = [a + 2 * p, c], P3 = [a + 2 * p, c + 2 * q];
    const pt = (P) => `(${n(P[0])}, ${n(P[1])})`;
    return {
      q: steps(`Luas lingkaran yang melalui titik ${b(pt(P1))}, ${b(pt(P2))}, dan ${b(pt(P3))} adalah .... satuan luas.`),
      choices: [rr * rr + PI, 4 * rr * rr + PI, p * p + PI, q * q + PI, 2 * rr + PI, (p + q) * (p + q) + PI],
      exp: steps(`Titik ${pt(P1)} dan ${pt(P2)} segaris mendatar, titik ${pt(P2)} dan ${pt(P3)} segaris tegak. Jadi ketiga titik membentuk segitiga siku-siku dengan sisi ${2 * p} dan ${2 * q}.`,
        `Sisi miring = ${sq(`${2 * p}${sup(2)} + ${2 * q}${sup(2)}`)} = ${2 * rr}. Pada segitiga siku-siku, sisi miring adalah diameter lingkaran luarnya.`,
        `Jari-jari = ${rr}, luas = ${PI} × ${rr}${sup(2)} = ${b(rr * rr + PI)}.`),
    };
  }, { choice: true });

  add('eqtri', 'geo', 2, 'Segitiga sama sisi dalam lingkaran', (r) => {
    const k = r.int(1, 6), askSide = r.bool();
    const pts = [90, 210, 330].map((d) => [f1(105 + 80 * Math.cos(rad(d))), f1(100 - 80 * Math.sin(rad(d)))]);
    const fig = svg(210, 200, circ(105, 100, 80) + poly(pts) + dot(105, 100) + tx(116, 104, 'O', 'lb sm'));
    return {
      q: steps(`Segitiga sama sisi pada gambar memiliki ketiga titik sudut pada lingkaran berpusat O. Luas lingkaran itu ${b(3 * k * k + PI)} satuan luas.`, askSide ? 'Panjang sisi segitiga adalah .... satuan.' : 'Keliling segitiga adalah .... satuan.'), fig,
      ans: askSide ? 3 * k : 9 * k, wrong: askSide ? [k, 2 * k, 6 * k, 9 * k, 3 * k + 1] : [3 * k, 6 * k, 12 * k, 9 * k + 3, 18 * k],
      exp: steps(`Luas = ${PI}${v('r')}${sup(2)} = ${3 * k * k}${PI}, jadi ${v('r')} = ${k === 1 ? '' : k}${sq(3)}.`,
        `Pada segitiga sama sisi dalam lingkaran, sisi = ${v('r')}${sq(3)} (dari segitiga 30${DEG}–30${DEG}–120${DEG} yang dibentuk dua jari-jari).`,
        `Sisi = ${k === 1 ? '' : k}${sq(3)} × ${sq(3)} = ${3 * k}${askSide ? '' : `, keliling = 3 × ${3 * k} = ${9 * k}`}. Jawaban: ${b(askSide ? 3 * k : 9 * k)}.`),
    };
  });

  add('pyth', 'geo', 1, 'Teorema Pythagoras', (r) => {
    const [a0, b0, c0] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]]), s = c0 > 20 ? 1 : r.int(1, 4);
    const a = a0 * s, bb = b0 * s, c = c0 * s, kind = r.int(0, 2);
    const fig = (la, lb, lc) => svg(280, 190, poly([[50, 160], [230, 160], [50, 40]]) + poly([[50, 146], [64, 146], [64, 160]], 'ln thin') +
      tx(38, 104, la, 'lb sm', 'end') + tx(140, 180, lb, 'lb sm') + tx(152, 92, lc, 'lb sm', 'start'));
    if (kind === 0) return {
      q: steps(`Sebuah tangga sepanjang ${b(c + ' dm')} disandarkan pada tembok. Jarak kaki tangga ke tembok ${b(a + ' dm')}.`, 'Tinggi ujung atas tangga dari lantai adalah .... dm.') + note, fig: fig('?', a, c),
      ans: bb, wrong: [c - a, c + a, bb + 1, bb - 1, Math.round((a + c) / 2)],
      exp: steps('Tangga, tembok, dan lantai membentuk segitiga siku-siku dengan tangga sebagai sisi miring.', `Tinggi = ${sq(`${c}${sup(2)} ${MIN} ${a}${sup(2)}`)} = ${sq(c * c - a * a)} = ${b(bb)} dm.`),
    };
    if (kind === 1) return {
      q: steps(`Sebuah segitiga siku-siku memiliki sisi siku-siku ${b(a + ' cm')} dan ${b(bb + ' cm')}.`, 'Keliling segitiga tersebut adalah .... cm.') + note, fig: fig(a, bb, '?'),
      ans: a + bb + c, wrong: [a + bb, c, a + bb + c + 2, a * bb / 2, 2 * (a + bb)].filter(Number.isInteger),
      exp: steps(`Sisi miring = ${sq(`${a}${sup(2)} + ${bb}${sup(2)}`)} = ${sq(a * a + bb * bb)} = ${c} cm.`, `Keliling = ${a} + ${bb} + ${c} = ${b(a + bb + c)} cm.`),
    };
    return {
      q: steps(`Sebuah segitiga siku-siku memiliki sisi miring ${b(c + ' cm')} dan salah satu sisi siku-siku ${b(a + ' cm')}.`, `Luas segitiga tersebut adalah .... cm${sup(2)}.`) + note, fig: fig(a, '?', c),
      ans: a * bb / 2, wrong: [a * bb, a * c / 2, bb, a + bb + c].filter(Number.isInteger),
      exp: steps(`Sisi siku-siku lainnya = ${sq(`${c}${sup(2)} ${MIN} ${a}${sup(2)}`)} = ${bb} cm.`, `Luas = ${fr(1, 2)} × ${a} × ${bb} = ${b(a * bb / 2)} cm${sup(2)}.`),
    };
  });

  add('polyang', 'geo', 1, 'Sudut segi banyak', (r) => {
    const kind = r.int(0, 2);
    const ngon = (m) => { const pts = []; for (let i = 0; i < m; i++) { const t = rad(90 + (360 / m) * i + (m % 2 ? 0 : 180 / m)); pts.push([f1(100 + 75 * Math.cos(t)), f1(95 - 75 * Math.sin(t))]); } return svg(200, 190, poly(pts)); };
    const nm = { 5: 'lima', 6: 'enam', 7: 'tujuh', 8: 'delapan', 9: 'sembilan', 10: 'sepuluh', 12: 'dua belas' };
    if (kind === 0) { const m = r.pick([5, 6, 7, 8, 9, 10, 12]); return {
      q: steps(`Jumlah semua sudut dalam segitiga adalah 180${DEG} dan pada segi empat adalah 360${DEG}.`, `Jumlah semua sudut dalam segi${nm[m]} adalah ....${DEG}`), fig: ngon(m),
      ans: (m - 2) * 180, wrong: [m * 180, (m - 1) * 180, (m - 3) * 180, 360, m * 90],
      exp: steps(`Segi-${v('n')} dapat dibagi menjadi (${v('n')} ${MIN} 2) segitiga dari satu titik sudut.`, `Jumlah sudut = (${m} ${MIN} 2) × 180${DEG} = ${b((m - 2) * 180 + DEG)}.`) }; }
    if (kind === 1) { const m = r.pick([5, 6, 8, 9, 10, 12]); return {
      q: steps(`Besar setiap sudut dalam segi${nm[m]} beraturan adalah ....${DEG}`), fig: ngon(m),
      ans: (m - 2) * 180 / m, wrong: [360 / m, 180 - 360 / m - 10, (m - 2) * 180 / m + 12, 180 / m * (m - 1), 90].filter(Number.isInteger),
      exp: steps(`Jumlah sudut dalam = (${m} ${MIN} 2) × 180${DEG} = ${(m - 2) * 180}${DEG}.`, `Karena beraturan, semua sudut sama besar: ${(m - 2) * 180}${DEG} : ${m} = ${b((m - 2) * 180 / m + DEG)}.`) }; }
    const S = r.pick([1000, 1500, 2000, 2024, 2500, 3000, 1200, 1700]); let m = 3; while ((m - 1) * 180 < S) m++;
    return {
      q: steps(`Jumlah sudut dalam suatu segi-${v('n')} konveks kurang dari ${b(rp(S) + DEG)}.`, `Nilai ${v('n')} terbesar yang mungkin adalah ....`),
      ans: m, wrong: [m - 1, m + 1, m - 2, m + 2],
      exp: steps(`Jumlah sudut dalam segi-${v('n')} = (${v('n')} ${MIN} 2) × 180${DEG}.`, `(${v('n')} ${MIN} 2) × 180 &lt; ${S} berarti ${v('n')} ${MIN} 2 &lt; ${dec(Math.round(S / 180 * 100) / 100)}, sehingga ${v('n')} ${MIN} 2 paling besar ${m - 2}.`, `Jadi ${v('n')} terbesar adalah ${b(m)}.`),
    };
  });

  add('rectratio', 'geo', 1, 'Keliling dan luas', (r) => {
    const kind = r.int(0, 2);
    if (kind === 0) { const s = r.int(3, 15); return {
      q: steps(`Sebuah persegi memiliki keliling ${b(4 * s + ' cm')}.`, `Luas persegi tersebut adalah .... cm${sup(2)}.`),
      ans: s * s, wrong: [4 * s, 16 * s * s, 2 * s, s * s * 2, (4 * s) * (4 * s) / 4],
      exp: steps(`Panjang sisi = ${4 * s} : 4 = ${s} cm.`, `Luas = ${s} × ${s} = ${b(s * s)} cm${sup(2)}.`) }; }
    if (kind === 1) { const A = r.int(3, 12), k = r.pick([2, 3, 4, 5]); return {
      q: steps(`Sebuah pelat logam berbentuk persegi panjang memiliki luas ${b(A + ' cm' + sup(2))}. Setelah dipanaskan, panjang dan lebarnya masing-masing menjadi ${b(k + ' kali')} semula.`, `Luas pelat sekarang adalah .... cm${sup(2)}.`),
      ans: A * k * k, wrong: [A * k, A * 2 * k, A + k * k, A * k * k * k],
      exp: steps(`Jika panjang dan lebar masing-masing dikali ${k}, luasnya dikali ${k} × ${k} = ${k * k}.`, `Luas baru = ${k * k} × ${A} = ${b(A * k * k)} cm${sup(2)}.`) }; }
    let a, c; do { a = r.int(2, 7); c = r.int(1, 5); } while (a <= c || gcd(a, c) !== 1);
    const u = r.int(2, 6), K = 2 * (a + c) * u;
    return {
      q: steps(`Perbandingan panjang dan lebar sebuah persegi panjang adalah ${b(a + ' : ' + c)} dan kelilingnya ${b(K + ' cm')}.`, `Luas persegi panjang tersebut adalah .... cm${sup(2)}.`),
      ans: a * u * c * u, wrong: [a * c * u, a * c, K * u, a * u * c * u * 2, (a + c) * u * u],
      exp: steps(`Panjang + lebar = ${K} : 2 = ${K / 2} cm, yang terbagi menjadi ${a} + ${c} = ${a + c} bagian. Satu bagian = ${u} cm.`, `Panjang = ${a * u} cm, lebar = ${c * u} cm.`, `Luas = ${a * u} × ${c * u} = ${b(a * u * c * u)} cm${sup(2)}.`),
    };
  });

  add('lshape', 'geo', 1, 'Bangun gabungan', (r) => {
    const W = r.int(8, 16), H = r.int(6, 12), w = r.int(2, W - 4), h = r.int(2, H - 3), askA = r.bool();
    const sx = 200 / W, sy = 140 / H, X = (t) => f1(66 + t * sx), Y = (t) => f1(170 - t * sy);
    const fig = svg(340, 200, poly([[X(0), Y(0)], [X(W), Y(0)], [X(W), Y(H - h)], [X(W - w), Y(H - h)], [X(W - w), Y(H)], [X(0), Y(H)]], 'sh2') +
      tx(X(W / 2), Y(0) + 20, W + ' cm', 'lb sm') + tx(X(0) - 8, Y(H / 2) + 4, H + ' cm', 'lb sm', 'end') +
      tx(X((W - w) / 2), Y(H) - 8, (W - w) + ' cm', 'lb sm') + tx(X(W) + 6, Y((H - h) / 2) + 4, (H - h) + ' cm', 'lb sm', 'start'));
    const area = W * H - w * h, per = 2 * (W + H);
    return {
      q: steps('Bangun berikut dibentuk dari sisi-sisi yang saling tegak lurus.', askA ? `Luas bangun tersebut adalah .... cm${sup(2)}.` : 'Keliling bangun tersebut adalah .... cm.') + note, fig,
      ans: askA ? area : per, wrong: askA ? [W * H, area - w * h, W * H - w - h, (W - w) * H, W * (H - h)] : [per - w - h, W + H, per + w + h, W + H + (W - w) + (H - h), area],
      exp: askA ? steps(`Lengkapi menjadi persegi panjang ${W} × ${H} = ${W * H} cm${sup(2)}.`, `Bagian pojok yang hilang berukuran (${W} ${MIN} ${W - w}) × (${H} ${MIN} ${H - h}) = ${w} × ${h} = ${w * h} cm${sup(2)}.`, `Luas = ${W * H} ${MIN} ${w * h} = ${b(area)} cm${sup(2)}.`)
        : steps('Geser sisi-sisi pada lekukan ke luar: kelilingnya sama dengan keliling persegi panjang yang melingkupinya.', `Keliling = 2 × (${W} + ${H}) = ${b(per)} cm.`),
    };
  });

  add('midsq', 'geo', 2, 'Persegi dalam persegi', (r) => {
    const s = 2 * r.int(2, 10), deep = r.bool();
    const o = [[40, 30], [200, 30], [200, 190], [40, 190]], mid = (P) => P.map((p, i) => [(p[0] + P[(i + 1) % 4][0]) / 2, (p[1] + P[(i + 1) % 4][1]) / 2]);
    const m1 = mid(o), m2 = mid(m1);
    const fig = svg(240, 215, poly(o) + (deep ? poly(m1) + poly(m2, 'sh') : poly(m1, 'sh')) + tx(120, 208, s + ' cm', 'lb sm'));
    const ans = deep ? s * s / 4 : s * s / 2;
    return {
      q: steps(`Sebuah persegi bersisi ${b(s + ' cm')}. ${deep ? 'Titik-titik tengah sisinya dihubungkan membentuk persegi kedua, lalu titik-titik tengah sisi persegi kedua dihubungkan membentuk persegi ketiga yang diarsir.' : 'Titik-titik tengah keempat sisinya dihubungkan membentuk persegi yang diarsir.'}`, `Luas daerah yang diarsir adalah .... cm${sup(2)}.`), fig,
      ans, wrong: [s * s, deep ? s * s / 2 : s * s / 4, s * 2, ans + s, s * s / 8].filter(Number.isInteger),
      exp: steps('Menghubungkan titik-titik tengah sisi persegi menghasilkan persegi baru dengan luas <b>setengah</b> luas semula (empat segitiga pojok bila dilipat ke dalam tepat menutupi persegi baru).',
        deep ? `Luas persegi pertama ${s * s}, kedua ${s * s / 2}, ketiga ${b(s * s / 4)} cm${sup(2)}.` : `Luas = ${fr(1, 2)} × ${s} × ${s} = ${b(ans)} cm${sup(2)}.`),
    };
  });

  add('hexa', 'geo', 2, 'Segienam beraturan', (r) => {
    const u = r.int(4, 15), alt = r.bool(), k = r.int(1, 4);
    const P = [0, 1, 2, 3, 4, 5].map((i) => [f1(110 + 85 * Math.cos(rad(60 * i))), f1(100 - 85 * Math.sin(rad(60 * i)))]);
    let body;
    if (alt) body = poly([P[0], P[2], P[4]], 'sh') + poly(P);
    else { body = ''; for (let i = 0; i < k; i++) body += poly([[110, 100], P[i], P[i + 1]], 'sh'); body += poly(P) + [0, 1, 2].map((i) => ln(P[i][0], P[i][1], P[i + 3][0], P[i + 3][1], 'ln thin')).join(''); }
    return {
      q: steps(`Gambar berikut menunjukkan segienam beraturan dengan luas ${b(6 * u)} satuan luas. ${alt ? 'Tiga titik sudutnya yang berselang-seling dihubungkan membentuk segitiga.' : 'Ketiga diagonal utamanya bertemu di titik pusat.'}`, 'Luas daerah yang diarsir adalah .... satuan luas.'), fig: svg(220, 200, body),
      ans: alt ? 3 * u : k * u, wrong: alt ? [2 * u, 4 * u, u, 3 * u + 2, 6 * u / 4] : [(k + 1) * u, 6 * u - k * u, k * 6, u * k / 2, (k + 2) * u].filter(Number.isInteger),
      exp: alt ? steps('Bagi segienam menjadi 6 segitiga sama sisi dari titik pusat.', `Segitiga yang diarsir memotong tiga segitiga di luar yang masing-masing luasnya sama dengan satu segitiga kecil, sehingga luasnya ${fr(1, 2)} luas segienam.`, `Luas arsiran = ${fr(1, 2)} × ${6 * u} = ${b(3 * u)}.`)
        : steps('Ketiga diagonal utama membagi segienam menjadi 6 segitiga sama sisi yang kongruen.', `Luas tiap segitiga = ${6 * u} : 6 = ${u}.`, `Yang diarsir ${k} segitiga: ${k} × ${u} = ${b(k * u)}.`),
    };
  });

  const cubeFig = (m) => {
    const s = 120 / m, ox = 40, oy = 70, dx = 50, dy = -35; let o = '';
    for (let i = 0; i <= m; i++) {
      o += ln(ox + i * s, oy, ox + i * s, oy + 120, 'ln thin') + ln(ox, oy + i * s, ox + 120, oy + i * s, 'ln thin');
      o += ln(ox + i * s, oy, ox + i * s + dx, oy + dy, 'ln thin') + ln(ox + (dx * i) / m, oy + (dy * i) / m, ox + 120 + (dx * i) / m, oy + (dy * i) / m, 'ln thin');
      o += ln(ox + 120, oy + i * s, ox + 120 + dx, oy + i * s + dy, 'ln thin') + ln(ox + 120 + (dx * i) / m, oy + (dy * i) / m, ox + 120 + (dx * i) / m, oy + 120 + (dy * i) / m, 'ln thin');
    }
    return svg(230, 205, o);
  };
  add('cubes', 'geo', 2, 'Kubus dicat', (r) => {
    const m = r.int(3, 6), kind = r.int(0, 2);
    const [txt, ans, why] = [
      ['tepat dua sisi', 12 * (m - 2), `Kubus kecil dengan tepat dua sisi tercat berada di rusuk kubus besar (bukan di pojok). Tiap rusuk memuat ${m} ${MIN} 2 = ${m - 2} kubus, dan ada 12 rusuk: 12 × ${m - 2}`],
      ['tepat satu sisi', 6 * (m - 2) ** 2, `Kubus kecil dengan tepat satu sisi tercat berada di tengah tiap sisi kubus besar. Tiap sisi memuat (${m} ${MIN} 2)${sup(2)} = ${(m - 2) ** 2} kubus, dan ada 6 sisi: 6 × ${(m - 2) ** 2}`],
      ['tidak tercat sama sekali', (m - 2) ** 3, `Kubus kecil yang tidak tercat berada di bagian dalam, membentuk kubus berukuran (${m} ${MIN} 2) × (${m} ${MIN} 2) × (${m} ${MIN} 2)`]][kind];
    return {
      q: steps(`Sebanyak ${b(m ** 3)} kubus kecil disusun menjadi kubus besar berukuran ${m} × ${m} × ${m}. Seluruh permukaan luar kubus besar kemudian dicat.`, `Banyaknya kubus kecil yang ${b(txt)}${kind < 2 ? ' tercat' : ''} adalah ....`), fig: cubeFig(m),
      ans, wrong: [12 * (m - 2), 6 * (m - 2) ** 2, (m - 2) ** 3, 8, m * m, 12 * m, 6 * m * m].filter((z) => z !== ans),
      exp: steps(why + ` = ${b(ans)}.`),
    };
  });

  add('cubesurf', 'geo', 3, 'Luas permukaan kubus dalam', (r) => {
    const m = r.int(4, 6), e = r.pick([2, 3]), inner = (m - 2) ** 3, ans = inner * 6 * e * e;
    return {
      q: steps(`Sebanyak ${b(m ** 3)} kubus kecil yang masing-masing bervolume ${b(e ** 3 + ' cm' + sup(3))} disusun menjadi sebuah kubus besar.`, `Jumlah luas permukaan semua kubus kecil yang berada di bagian dalam (tidak terlihat dari luar) adalah .... cm${sup(2)}.`), fig: cubeFig(m),
      ans, wrong: [inner * e * e, inner * 6, m ** 3 * 6 * e * e, inner * 6 * e, ans / 2],
      exp: steps(`Rusuk kubus kecil = ${e} cm (karena ${e}${sup(3)} = ${e ** 3}), luas permukaannya 6 × ${e}${sup(2)} = ${6 * e * e} cm${sup(2)}.`,
        `Kubus besar berukuran ${m} × ${m} × ${m}. Kubus kecil di bagian dalam ada (${m} ${MIN} 2)${sup(3)} = ${inner} buah.`, `Jumlah luas = ${inner} × ${6 * e * e} = ${b(rp(ans))} cm${sup(2)}.`),
    };
  });

  add('tetra', 'geo', 2, 'Volume limas segitiga', (r) => {
    let a, c, d; do { a = r.int(3, 12); c = r.int(2, 9); d = r.int(2, 9); } while ((a * c * d) % 6 || c === d);
    const fig = svg(230, 215, poly([[50, 150], [125, 195], [150, 120]], 'sh') + ln(50, 150, 50, 25) + ln(50, 25, 125, 195) + ln(50, 25, 150, 120) +
      tx(40, 24, 'P', 'lb', 'end') + tx(38, 156, 'Q', 'lb', 'end') + tx(132, 210, 'R') + tx(162, 120, 'S', 'lb', 'start') +
      tx(42, 92, a, 'lb sm', 'end') + tx(78, 186, c, 'lb sm') + tx(127, 119, d, 'lb sm'));
    return {
      q: steps(`Pada limas segitiga P.QRS, rusuk PQ, QR, dan QS saling tegak lurus dengan PQ = ${b(a)}, QR = ${b(c)}, dan QS = ${b(d)} satuan.`, 'Volume limas tersebut adalah .... satuan volume.') + note, fig,
      ans: a * c * d / 6, wrong: [a * c * d / 2, a * c * d / 3, a * c * d, c * d / 2, a * c * d / 6 + 2].filter(Number.isInteger),
      exp: steps(`Alas QRS adalah segitiga siku-siku di Q: luasnya ${fr(1, 2)} × ${c} × ${d} = ${frh(c * d, 2)}.`, `PQ tegak lurus alas, jadi tinggi limas = ${a}.`, `Volume = ${fr(1, 3)} × luas alas × tinggi = ${fr(1, 3)} × ${frh(c * d, 2)} × ${a} = ${b(a * c * d / 6)}.`),
    };
  });

  add('trap', 'geo', 2, 'Segitiga sebangun dan trapesium', (r) => {
    const k = r.pick([2, 3]), S = r.int(2, 12), a = r.int(2, 8), rev = r.bool();
    const P = [120, 20], C = [20, 180], D = [280, 180], A = [P[0] + (C[0] - P[0]) / k, P[1] + 160 / k], Bq = [P[0] + (D[0] - P[0]) / k, P[1] + 160 / k];
    const fig = svg(300, 205, poly([P, A, Bq], 'sh') + poly([P, C, D]) + ln(A[0], A[1], Bq[0], Bq[1]) +
      tx(P[0], P[1] - 6, 'P') + tx(A[0] - 10, A[1] + 4, 'A', 'lb', 'end') + tx(Bq[0] + 10, Bq[1] + 4, 'B', 'lb', 'start') + tx(C[0] - 4, C[1] + 18, 'C') + tx(D[0] + 4, D[1] + 18, 'D'));
    const trap = S * (k * k - 1);
    return {
      q: steps(`Pada gambar, AB sejajar CD dengan AB = ${b(a + ' cm')} dan CD = ${b(k * a + ' cm')}. ${rev ? `Luas trapesium ABDC adalah ${b(trap + ' cm' + sup(2))}.` : `Luas segitiga PAB (yang diarsir) adalah ${b(S + ' cm' + sup(2))}.`}`, rev ? `Luas segitiga PAB (yang diarsir) adalah .... cm${sup(2)}.` : `Luas trapesium ABDC adalah .... cm${sup(2)}.`) + note, fig,
      ans: rev ? S : trap, wrong: rev ? [trap / k, trap / (k * k), S + 1, S * 2, trap / (k + 1)].filter(Number.isInteger) : [S * k * k, S * k, S * (k - 1), S * (k * k + 1), S * k * k - k],
      exp: steps(`Karena AB ∥ CD, segitiga PAB sebangun dengan segitiga PCD dengan perbandingan sisi 1 : ${k}.`, `Perbandingan luasnya 1 : ${k * k}. Jadi luas trapesium = ${k * k} ${MIN} 1 = ${k * k - 1} kali luas segitiga PAB.`,
        rev ? `Luas PAB = ${trap} : ${k * k - 1} = ${b(S)} cm${sup(2)}.` : `Luas trapesium = ${k * k - 1} × ${S} = ${b(trap)} cm${sup(2)}.`),
    };
  });

  add('semi', 'geo', 3, 'Lingkaran dan sumbu-x', (r) => {
    const q = r.int(1, 5), h = r.int(3, 8), p = q + r.int(4, 9);
    const cx = (p + q) / 2, cy = h / 2, R = Math.hypot(p - q, h) / 2, sc = 150 / (2 * R + 2);
    const X = (t) => f1(60 + (t - (cx - R)) * sc), Y = (t) => f1(170 - (t - Math.min(0, cy - R)) * sc - 14);
    const fig = svg(300, 210, ln(10, Y(0), 290, Y(0), 'ln thin') + ln(X(0), 8, X(0), 205, 'ln thin') + circ(X(cx), Y(cy), R * sc) + ln(X(p), Y(0), X(q), Y(h), 'ln dash') +
      dot(X(p), Y(0)) + dot(X(q), Y(h)) + tx(X(p) + 8, Y(0) + 18, `(${p}, 0)`, 'lb sm', 'start') + tx(X(q) - 4, Y(h) - 10, `(${q}, ${h})`, 'lb sm') + tx(284, Y(0) - 6, 'x', 'lb sm') + tx(X(0) + 10, 16, 'y', 'lb sm'));
    const x0 = v('x') + '<sub>0</sub>';
    return {
      q: steps(`Pada bidang Kartesius, sebuah lingkaran memiliki diameter dengan ujung-ujung di titik ${b(`(${p}, 0)`)} dan ${b(`(${q}, ${h})`)}. Lingkaran itu memotong sumbu-${v('x')} di dua titik, yaitu (${p}, 0) dan (${x0}, 0).`, `Nilai ${x0} adalah ....`) + note, fig,
      ans: q, wrong: [p - q, h, q + 1, Math.round(cx), p - h].filter((z) => z !== q),
      exp: steps('Sudut keliling yang menghadap diameter besarnya 90°.', `Jadi di titik (${x0}, 0) terbentuk sudut siku-siku antara garis ke (${p}, 0) dan garis ke (${q}, ${h}).`,
        `Garis ke (${p}, 0) mendatar (di sumbu-${v('x')}), maka garis ke (${q}, ${h}) harus tegak. Artinya ${x0} = ${b(q)}.`),
    };
  });

  add('zigzag', 'geo', 1, 'Garis sejajar', (r) => {
    const a = r.int(25, 62), c = r.int(25, 62), askX = r.bool();
    const P = [205, 100], T = [f1(P[0] - 60 / Math.tan(rad(a))), 40], Q = [f1(P[0] - 60 / Math.tan(rad(c))), 160];
    const fig = svg(320, 200, ln(15, 40, 305, 40) + ln(15, 160, 305, 160) + ln(T[0], 40, P[0], P[1]) + ln(Q[0], 160, P[0], P[1]) +
      tx(T[0] + 34, 58, askX ? a + DEG : '?', askX ? 'lb sm' : 'lb q') + tx(Q[0] + 34, 153, c + DEG, 'lb sm') + tx(P[0] - 34, 105, askX ? '?' : (a + c) + DEG, askX ? 'lb q' : 'lb sm') +
      tx(310, 36, 'k', 'lb sm i') + tx(310, 156, 'm', 'lb sm i'));
    return {
      q: steps(`Pada gambar, garis ${v('k')} sejajar garis ${v('m')}.`, `Besar sudut yang bertanda tanya adalah ....${DEG}`) + note, fig,
      ans: askX ? a + c : a, wrong: askX ? [180 - a - c, Math.abs(a - c) + 10, 360 - a - c, a + c + 10, 180 - a] : [180 - a - c, c, a + 10, 90 - c, a + c],
      exp: steps(`Tarik garis bantu melalui titik tekuk yang sejajar ${v('k')} dan ${v('m')}. Garis itu membagi sudut di titik tekuk menjadi dua bagian.`,
        'Masing-masing bagian adalah sudut dalam berseberangan dengan sudut pada garis sejajar, sehingga sudut di titik tekuk = jumlah kedua sudut lainnya.',
        askX ? `Sudutnya ${a}${DEG} + ${c}${DEG} = ${b(a + c + DEG)}.` : `Sudutnya ${a + c}${DEG} ${MIN} ${c}${DEG} = ${b(a + DEG)}.`),
    };
  });

  add('isos', 'geo', 1, 'Segitiga sama kaki', (r) => {
    const al = 2 * r.int(10, 52), base = (180 - al) / 2, ext = r.bool();
    const fig = svg(280, 200, poly([[130, 25], [50, 170], [210, 170]]) + (ext ? ln(210, 170, 268, 170) : '') + ln(84, 92, 96, 99, 'ln thin') + ln(164, 99, 176, 92, 'ln thin') +
      tx(130, 16, 'A') + tx(40, 184, 'B') + tx(208, 190, 'C') + (ext ? tx(262, 190, 'D') : '') + tx(130, 62, al + DEG, 'lb sm') + (ext ? tx(238, 160, '?', 'lb q') : tx(186, 163, '?', 'lb q')));
    return {
      q: steps(`Pada segitiga ABC, AB = AC dan ${ANG}BAC = ${b(al + DEG)}.${ext ? ' Titik D terletak pada perpanjangan BC.' : ''}`, `Besar ${ext ? ANG + 'ACD' : ANG + 'ACB'} adalah ....${DEG}`) + note, fig,
      ans: ext ? 180 - base : base, wrong: ext ? [base, 180 - al, al + 10, 90 + al] : [180 - al, 90 - al / 2 + 10, al, 180 - base, al / 2].filter(Number.isInteger),
      exp: steps(`Karena AB = AC, sudut alas sama besar: ${ANG}ABC = ${ANG}ACB = (180${DEG} ${MIN} ${al}${DEG}) : 2 = ${base}${DEG}.`,
        ext ? `${ANG}ACD berpelurus dengan ${ANG}ACB: 180${DEG} ${MIN} ${base}${DEG} = ${b(180 - base + DEG)}.` : `Jadi ${ANG}ACB = ${b(base + DEG)}.`),
    };
  });

  add('inscribed', 'geo', 2, 'Sudut pusat dan keliling', (r) => {
    const th = r.int(25, 68), kind = r.int(0, 2);
    const pt = (d) => [f1(110 + 80 * Math.cos(rad(d))), f1(105 - 80 * Math.sin(rad(d)))], A = pt(270 - th), Bq = pt(270 + th), C = pt(r.int(70, 110)), O = [110, 105];
    const fig = svg(220, 215, circ(110, 105, 80) + ln(O[0], O[1], A[0], A[1]) + ln(O[0], O[1], Bq[0], Bq[1]) + (kind < 2 ? ln(C[0], C[1], A[0], A[1]) + ln(C[0], C[1], Bq[0], Bq[1]) : ln(A[0], A[1], Bq[0], Bq[1])) +
      dot(O[0], O[1]) + tx(O[0] - 12, O[1] - 4, 'O', 'lb sm') + tx(A[0] - 10, A[1] + 14, 'A') + tx(Bq[0] + 10, Bq[1] + 14, 'B') + (kind < 2 ? tx(C[0], C[1] - 8, 'C') : ''));
    const cen = 2 * th;
    if (kind === 0) return { q: steps(`Titik A, B, dan C terletak pada lingkaran berpusat O. Diketahui ${ANG}AOB = ${b(cen + DEG)}.`, `Besar ${ANG}ACB adalah ....${DEG}`) + note, fig, ans: th, wrong: [cen, 180 - cen, 90 - th, 2 * cen, 180 - th].filter((z) => z > 0),
      exp: steps('Sudut keliling besarnya setengah sudut pusat yang menghadap busur yang sama.', `${ANG}ACB = ${fr(1, 2)} × ${cen}${DEG} = ${b(th + DEG)}.`) };
    if (kind === 1) return { q: steps(`Titik A, B, dan C terletak pada lingkaran berpusat O. Diketahui ${ANG}ACB = ${b(th + DEG)}.`, `Besar ${ANG}AOB adalah ....${DEG}`) + note, fig, ans: cen, wrong: [th, 180 - th, 90 + th, th / 2, 180 - cen].filter((z) => Number.isInteger(z) && z > 0),
      exp: steps('Sudut pusat besarnya dua kali sudut keliling yang menghadap busur yang sama.', `${ANG}AOB = 2 × ${th}${DEG} = ${b(cen + DEG)}.`) };
    return { q: steps(`Titik A dan B terletak pada lingkaran berpusat O dengan ${ANG}AOB = ${b(cen + DEG)}.`, `Besar ${ANG}OAB adalah ....${DEG}`) + note, fig, ans: 90 - th, wrong: [th, cen, 180 - cen, 90 - th + 10, 45].filter((z) => z > 0),
      exp: steps('OA = OB (jari-jari), jadi segitiga OAB sama kaki dan sudut alasnya sama besar.', `${ANG}OAB = (180${DEG} ${MIN} ${cen}${DEG}) : 2 = ${b(90 - th + DEG)}.`) };
  });

  add('triarea', 'geo', 2, 'Luas segitiga pada petak', (r) => {
    let P, A2;
    do { P = [0, 1, 2].map(() => [r.int(0, 8), r.int(0, 6)]); A2 = Math.abs(P[0][0] * (P[1][1] - P[2][1]) + P[1][0] * (P[2][1] - P[0][1]) + P[2][0] * (P[0][1] - P[1][1])); }
    while (A2 < 12 || A2 % 2 || P[0][1] === P[1][1] || P[1][1] === P[2][1] || P[0][0] === P[1][0]);
    const X = (t) => 20 + t * 30, Y = (t) => 200 - t * 30; let g = '';
    for (let i = 0; i <= 8; i++) g += ln(X(i), Y(0), X(i), Y(6), 'grid'); for (let j = 0; j <= 6; j++) g += ln(X(0), Y(j), X(8), Y(j), 'grid');
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
    const fig = svg(280, 220, g + poly(P.map((p) => [X(p[0]), Y(p[1])]), 'sh2') + P.map((p) => dot(X(p[0]), Y(p[1]))).join(''));
    return {
      q: steps('Titik-titik sudut segitiga berikut terletak pada titik petak. Setiap petak kecil berukuran 1 × 1 satuan.', 'Luas segitiga tersebut adalah .... satuan luas.'), fig,
      ans: A2 / 2, wrong: [A2, w * h / 2, w * h, A2 / 2 + 1, A2 / 2 - 1, A2 / 2 + 2].filter(Number.isInteger),
      exp: steps(`Buat persegi panjang yang melingkupi segitiga: ukurannya ${w} × ${h} = ${w * h}.`, 'Kurangi dengan luas segitiga-segitiga siku-siku (dan persegi panjang kecil, bila ada) di pojok-pojok yang berada di luar segitiga.',
        `Cara lain dengan rumus koordinat: ${fr(1, 2)}|${v('x')}<sub>1</sub>(${v('y')}<sub>2</sub> ${MIN} ${v('y')}<sub>3</sub>) + ${v('x')}<sub>2</sub>(${v('y')}<sub>3</sub> ${MIN} ${v('y')}<sub>1</sub>) + ${v('x')}<sub>3</sub>(${v('y')}<sub>1</sub> ${MIN} ${v('y')}<sub>2</sub>)| = ${fr(1, 2)} × ${A2}.`, `Luas = ${b(A2 / 2)} satuan luas.`),
    };
  });

  add('divide', 'geo', 2, 'Titik pada ruas garis', (r) => {
    const k = r.pick([2, 3, 4]), x1 = r.int(-6, 4), y1 = r.int(-5, 6); let dx, dy;
    do { dx = (k + 1) * r.int(-3, 3); dy = (k + 1) * r.int(-3, 3); } while (!dx || !dy);
    const x2 = x1 + dx, y2 = y1 + dy, f = (px, py) => `(${n(px)}, ${n(py)})`, at = (t) => f(x1 + dx * t / (k + 1), y1 + dy * t / (k + 1));
    return {
      q: steps(`Diketahui titik A${f(x1, y1)} dan B${f(x2, y2)}. Titik C terletak pada ruas garis AB sehingga panjang AC adalah ${b(k + ' kali')} panjang CB.`, 'Koordinat titik C adalah ....'),
      choices: [at(k), at(1), f(x1 + dx * k / (k + 1), y1 + dy / (k + 1)), f(x1 + dx / (k + 1), y1 + dy * k / (k + 1)), f(x2 - dx * k / (k + 1) + 1, y2), f(x1 + dx, y1)],
      exp: steps(`AC : CB = ${k} : 1, jadi C berada ${frh(k, k + 1)} perjalanan dari A ke B.`, `Dari A ke B: ${v('x')} berubah ${n(dx)} dan ${v('y')} berubah ${n(dy)}.`,
        `C = (${n(x1)} + ${frh(k, k + 1)} × ${np(dx)}, ${n(y1)} + ${frh(k, k + 1)} × ${np(dy)}) = ${b(at(k))}.`),
    };
  }, { choice: true });

  add('frustum', 'geo', 3, 'Kerucut terpancung', (r) => {
    const a = r.pick([1, 2, 3, 5]); let m, k; do { m = r.int(1, 4); k = r.int(2, 5); } while (m >= k);
    const h = r.pick([3, 6, 9, 12]), A1 = a * m * m, A2 = a * k * k, ans = h / 3 * a * (m * m + m * k + k * k);
    const fig = svg(230, 215, `<ellipse cx="115" cy="40" rx="32" ry="9" class="ln"/><path d="M35 175 A80 20 0 0 0 195 175" class="ln"/><path d="M35 175 A80 20 0 0 1 195 175" class="ln dash"/>` +
      ln(83, 40, 35, 175) + ln(147, 40, 195, 175) + ln(115, 40, 115, 175, 'ln dash') + tx(124, 112, h, 'lb sm', 'start'));
    return {
      q: steps(`Gambar berikut adalah kerucut terpancung dengan tinggi ${b(h)} satuan. Luas lingkaran atas dan lingkaran alasnya berturut-turut ${b(A1)} dan ${b(A2)} satuan luas.`, 'Volume kerucut terpancung tersebut adalah .... satuan volume.') + note, fig,
      ans, wrong: [h * (A1 + A2) / 2, h / 3 * (A1 + A2), h * A2 / 3, h * (A2 - A1) / 3, h * A2].filter(Number.isInteger),
      exp: steps(`Volume kerucut terpancung = ${fr(v('t'), 3)} × (${v('A')}<sub>1</sub> + ${v('A')}<sub>2</sub> + ${sq(v('A') + '<sub>1</sub>' + v('A') + '<sub>2</sub>')}).`,
        `${sq(`${A1} × ${A2}`)} = ${sq(A1 * A2)} = ${a * m * k}.`, `Volume = ${fr(h, 3)} × (${A1} + ${A2} + ${a * m * k}) = ${h / 3} × ${A1 + A2 + a * m * k} = ${b(ans)}.`,
        `(Bisa juga dihitung sebagai kerucut besar dikurangi kerucut kecil di puncaknya; perbandingan jari-jarinya ${m} : ${k}.)`),
    };
  });

  add('wheel', 'geo', 1, 'Keliling lingkaran', (r) => {
    const d = r.pick([14, 28, 35, 42, 56, 70]), N = 50 * r.int(1, 10), ans = 22 * (d / 7) * N / 100;
    return {
      q: steps(`Sebuah roda berdiameter ${b(d + ' cm')} berputar sebanyak ${b(N + ' kali')} tanpa selip. Gunakan ${PI} = ${fr(22, 7)}.`, 'Jarak yang ditempuh roda adalah .... m.'),
      ans, wrong: [ans * 2, ans / 2, ans * 10, ans + 11, Math.round(ans * 7 / 22)].filter(Number.isInteger),
      exp: steps(`Keliling roda = ${PI} × ${v('d')} = ${fr(22, 7)} × ${d} = ${22 * d / 7} cm.`, `Jarak = ${N} × ${22 * d / 7} cm = ${rp(22 * d / 7 * N)} cm = ${b(ans)} m.`),
    };
  });

  add('clock', 'geo', 2, 'Sudut jarum jam', (r) => {
    let h, m, ang; do { h = r.int(1, 12); m = r.pick([0, 10, 20, 30, 40, 50]); ang = Math.abs(30 * (h % 12) + 0.5 * m - 6 * m); if (ang > 180) ang = 360 - ang; } while (ang < 15 || ang > 175);
    const ha = rad(90 - (30 * (h % 12) + 0.5 * m)), ma = rad(90 - 6 * m); let o = circ(105, 105, 90);
    for (let i = 1; i <= 12; i++) { const t = rad(90 - 30 * i); o += tx(f1(105 + 72 * Math.cos(t)), f1(110 - 72 * Math.sin(t)), i, 'lb sm'); }
    o += `<line x1="105" y1="105" x2="${f1(105 + 42 * Math.cos(ha))}" y2="${f1(105 - 42 * Math.sin(ha))}" class="ln thick"/>` + ln(105, 105, f1(105 + 60 * Math.cos(ma)), f1(105 - 60 * Math.sin(ma))) + dot(105, 105);
    const jam = `${String(h).padStart(2, '0')}.${String(m).padStart(2, '0')}`;
    return {
      q: steps(`Besar sudut terkecil yang dibentuk jarum pendek dan jarum panjang pada pukul ${b(jam)} adalah ....${DEG}`), fig: svg(210, 210, o),
      ans: ang, wrong: [360 - ang, Math.abs(30 * (h % 12) - 6 * m), ang + 5, ang - 5, ang + 30].filter((z) => z > 0 && z !== ang),
      exp: steps(`Jarum panjang bergerak 6${DEG} per menit: posisinya ${6 * m}${DEG} dari angka 12.`, `Jarum pendek bergerak 30${DEG} per jam dan 0,5${DEG} per menit: posisinya 30 × ${h % 12} + 0,5 × ${m} = ${30 * (h % 12) + 0.5 * m}${DEG}.`,
        `Selisihnya ${Math.abs(30 * (h % 12) + 0.5 * m - 6 * m)}${DEG}${Math.abs(30 * (h % 12) + 0.5 * m - 6 * m) > 180 ? `, sudut terkecilnya 360${DEG} ${MIN} ${Math.abs(30 * (h % 12) + 0.5 * m - 6 * m)}${DEG}` : ''} = ${b(ang + DEG)}.`),
    };
  });

  add('distance', 'geo', 1, 'Jarak dua titik', (r) => {
    const [a0, b0, c0] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15]]), x1 = r.int(-5, 5), y1 = r.int(-5, 5);
    const dx = a0 * r.pick([1, -1]), dy = b0 * r.pick([1, -1]), f = (px, py) => `(${n(px)}, ${n(py)})`;
    return {
      q: steps(`Jarak antara titik A${f(x1, y1)} dan titik B${f(x1 + dx, y1 + dy)} adalah .... satuan.`),
      ans: c0, wrong: [a0 + b0, Math.abs(a0 - b0), c0 + 1, c0 - 1, c0 + 2],
      exp: steps(`Selisih ${v('x')} = ${a0} dan selisih ${v('y')} = ${b0} (tanda tidak berpengaruh karena dikuadratkan).`, `Jarak = ${sq(`${a0}${sup(2)} + ${b0}${sup(2)}`)} = ${sq(c0 * c0)} = ${b(c0)}.`),
    };
  });

  add('box', 'geo', 1, 'Balok', (r) => {
    const p = r.int(4, 12), l = r.int(2, 8), t = r.int(2, 9), askV = r.bool();
    const fig = svg(260, 190, poly([[30, 70], [170, 70], [170, 160], [30, 160]]) + poly([[30, 70], [80, 35], [220, 35], [170, 70]]) + poly([[170, 70], [220, 35], [220, 125], [170, 160]]) +
      tx(100, 178, p + ' cm', 'lb sm') + tx(206, 156, l + ' cm', 'lb sm', 'start') + tx(228, 84, t + ' cm', 'lb sm', 'start'));
    const sa = 2 * (p * l + p * t + l * t);
    return {
      q: steps(`Sebuah balok berukuran ${b(`${p} cm × ${l} cm × ${t} cm`)}.`, askV ? `Volume balok adalah .... cm${sup(3)}.` : `Luas permukaan balok adalah .... cm${sup(2)}.`) + note, fig,
      ans: askV ? p * l * t : sa, wrong: askV ? [sa, p * l + t, 2 * p * l * t, p * l * t / 2, (p + l + t) * 4].filter(Number.isInteger) : [sa / 2, p * l * t, 4 * (p + l + t), sa + p * l, 2 * p * l + l * t],
      exp: askV ? steps(`Volume = panjang × lebar × tinggi = ${p} × ${l} × ${t} = ${b(p * l * t)} cm${sup(3)}.`)
        : steps('Balok memiliki 3 pasang sisi yang kongruen.', `Luas permukaan = 2 × (${p}×${l} + ${p}×${t} + ${l}×${t}) = 2 × (${p * l} + ${p * t} + ${l * t}) = ${b(sa)} cm${sup(2)}.`),
    };
  });

  add('angratio', 'geo', 1, 'Perbandingan sudut segitiga', (r) => {
    const [a, c, d] = r.pick([[1, 2, 3], [2, 3, 4], [1, 1, 2], [3, 4, 5], [2, 3, 5], [1, 2, 6], [1, 3, 5], [2, 2, 5], [4, 5, 6], [1, 4, 5], [3, 5, 7], [5, 6, 7], [2, 3, 7]]);
    const u = 180 / (a + c + d), big = r.bool();
    return {
      q: steps(`Perbandingan besar sudut-sudut sebuah segitiga adalah ${b(`${a} : ${c} : ${d}`)}.`, `Besar sudut ${big ? 'terbesar' : 'terkecil'} segitiga itu adalah ....${DEG}`),
      ans: (big ? d : a) * u, wrong: [(big ? a : d) * u, c * u, u, (big ? d : a) * u + 10, 180 - d * u].filter((z) => z > 0),
      exp: steps(`Jumlah sudut segitiga 180${DEG}, terbagi menjadi ${a} + ${c} + ${d} = ${a + c + d} bagian. Satu bagian = ${u}${DEG}.`, `Sudut ${big ? 'terbesar' : 'terkecil'} = ${big ? d : a} × ${u}${DEG} = ${b((big ? d : a) * u + DEG)}.`),
    };
  });

  // ================= STATISTIKA & PELUANG =================
  add('seven', 'stat', 2, 'Rata-rata bertumpuk', (r) => {
    let a, c, m, x4; do { a = r.int(5, 12); c = a + r.int(2, 7); m = r.int(a + 1, c - 1); x4 = 4 * a + 4 * c - 7 * m; } while (x4 < 1 || x4 > 40);
    return {
      q: steps(`Terdapat ${b('tujuh')} bilangan yang ditulis berurutan dalam satu baris. Rata-rata ${b('empat')} bilangan pertama adalah ${b(a)} dan rata-rata ${b('empat')} bilangan terakhir adalah ${b(c)}.`, `Jika rata-rata ketujuh bilangan adalah ${b(m)}, maka bilangan keempat adalah ....`),
      ans: x4, wrong: [m, 7 * m - 4 * a, c - a, x4 + 1, x4 - 1, Math.round((a + c) / 2)].filter((z) => z > 0),
      exp: steps(`Jumlah empat bilangan pertama = 4 × ${a} = ${4 * a}. Jumlah empat bilangan terakhir = 4 × ${c} = ${4 * c}.`,
        `Jika keduanya dijumlahkan (${4 * a + 4 * c}), bilangan keempat terhitung dua kali.`, `Jumlah tujuh bilangan = 7 × ${m} = ${7 * m}.`, `Bilangan keempat = ${4 * a + 4 * c} ${MIN} ${7 * m} = ${b(x4)}.`),
    };
  });

  add('newstud', 'stat', 2, 'Rata-rata gabungan', (r) => {
    let N, d, e, k; do { N = r.pick([10, 12, 15, 18, 20, 24, 30]); d = r.int(1, 5); e = r.int(2, 9); k = N * d / e; } while (!Number.isInteger(k) || k === N || k < 2);
    const m = r.int(40, 60), M = m + d, m2 = M + e;
    return {
      q: steps(`Sebuah kelas berisi ${b(N + ' siswa')} dengan rata-rata berat badan ${b(m + ' kg')}. Beberapa siswa baru dengan rata-rata berat badan ${b(m2 + ' kg')} bergabung sehingga rata-rata berat badan kelas menjadi ${b(M + ' kg')}.`, 'Banyaknya siswa baru yang bergabung adalah .... orang.'),
      ans: k, wrong: [N * d, e, k + 1, k - 1, d + e, N - k].filter((z) => z > 0),
      exp: steps(`Setiap siswa lama "kekurangan" ${M} ${MIN} ${m} = ${d} kg dari rata-rata baru, totalnya ${N} × ${d} = ${N * d} kg.`,
        `Setiap siswa baru "kelebihan" ${m2} ${MIN} ${M} = ${e} kg.`, `Agar seimbang: banyak siswa baru = ${N * d} : ${e} = ${b(k)} orang.`),
    };
  });

  add('remedial', 'stat', 2, 'Perubahan rata-rata', (r) => {
    const N = r.pick([10, 15, 20, 25, 30]), d = r.pick([1, 2, 3]), m = r.int(62, 80), s = r.int(15, 45), ans = s + N * d, nama = r.pick(['Gilang', 'Hana', 'Yoga', 'Wulan']);
    return {
      q: steps(`Rata-rata nilai ujian matematika di kelas ${nama} yang berisi ${b(N + ' siswa')} adalah ${b(m)}. ${nama} memperoleh nilai ${b(s)} karena sedang sakit saat ujian. Setelah ${nama} mengikuti ujian perbaikan, rata-rata kelas naik menjadi ${b(m + d)}.`, `Nilai ${nama} pada ujian perbaikan adalah ....`),
      ans, wrong: [s + d, m + d, s + N, ans - d, ans + d, m],
      exp: steps(`Jumlah nilai kelas naik sebesar ${N} × ${d} = ${N * d}.`, `Kenaikan itu seluruhnya berasal dari nilai ${nama}.`, `Nilai perbaikan = ${s} + ${N * d} = ${b(ans)}.`),
    };
  });

  add('barchart', 'stat', 1, 'Diagram batang', (r) => {
    const cnt = r.pick([4, 5]), lab = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum'].slice(0, cnt); let vals, sum;
    do { vals = lab.map(() => 50 * r.int(2, 12)); sum = vals.reduce((p, c) => p + c, 0); } while (sum % (cnt * 10) || new Set(vals).size < 3);
    const kind = r.int(0, 2), mx = Math.max(...vals), mn = Math.min(...vals);
    let o = ln(50, 15, 50, 170) + ln(50, 170, 290, 170);
    for (let g = 100; g <= 600; g += 100) o += ln(50, 170 - g / 4, 290, 170 - g / 4, 'grid') + tx(44, 174 - g / 4, g, 'lb xs', 'end');
    vals.forEach((val, i) => { const bx = 68 + i * (220 / cnt); o += `<rect x="${f1(bx)}" y="${170 - val / 4}" width="${f1(140 / cnt)}" height="${val / 4}" class="bar" rx="3"/>` + tx(f1(bx + 70 / cnt), 188, lab[i], 'lb xs'); });
    const ans = kind === 0 ? sum / cnt : kind === 1 ? mx - mn : sum;
    return {
      q: steps(`Diagram berikut menunjukkan banyaknya pengunjung perpustakaan sekolah selama ${cnt} hari.`, kind === 0 ? 'Rata-rata banyak pengunjung per hari adalah .... orang.' : kind === 1 ? 'Selisih banyak pengunjung pada hari teramai dan hari tersepi adalah .... orang.' : 'Jumlah seluruh pengunjung adalah .... orang.'), fig: svg(300, 196, o),
      ans, wrong: [sum / cnt, mx - mn, mx, mn, sum, ans + 50, ans - 50].filter((z) => z > 0 && Number.isInteger(z)),
      exp: steps(`Data dari diagram: ${lab.map((l, i) => `${l} = ${vals[i]}`).join(', ')}.`,
        kind === 0 ? `Rata-rata = (${vals.join(' + ')}) : ${cnt} = ${sum} : ${cnt} = ${b(ans)}.` : kind === 1 ? `Teramai ${mx}, tersepi ${mn}. Selisih = ${mx} ${MIN} ${mn} = ${b(ans)}.` : `Jumlah = ${vals.join(' + ')} = ${b(rp(ans))}.`),
    };
  });

  add('dataset', 'stat', 1, 'Ukuran pemusatan data', (r) => {
    const cnt = r.pick([7, 9]), kind = r.int(0, 3); let d, sum, mode;
    do {
      d = Array.from({ length: cnt }, () => r.int(3, 12)); sum = d.reduce((p, c) => p + c, 0);
      const f = {}; d.forEach((z) => (f[z] = (f[z] || 0) + 1)); const mxf = Math.max(...Object.values(f)); const ms = Object.keys(f).filter((z) => f[z] === mxf); mode = ms.length === 1 && mxf >= 2 ? +ms[0] : null;
    } while (mode === null || sum % cnt);
    const s = d.slice().sort((p, q) => p - q), med = s[(cnt - 1) / 2], mean = sum / cnt, range = s[cnt - 1] - s[0];
    const [nm, ans, why] = [['median', med, `Urutkan data: ${s.join(', ')}. Nilai tengah (data ke-${(cnt + 1) / 2}) adalah ${b(med)}.`], ['modus', mode, `Nilai yang paling sering muncul adalah ${b(mode)}.`],
      ['rata-rata', mean, `Jumlah data = ${sum}, banyak data = ${cnt}. Rata-rata = ${sum} : ${cnt} = ${b(mean)}.`], ['jangkauan', range, `Jangkauan = data terbesar ${MIN} data terkecil = ${s[cnt - 1]} ${MIN} ${s[0]} = ${b(range)}.`]][kind];
    return {
      q: steps('Banyak buku yang dibaca oleh beberapa siswa dalam sebulan adalah sebagai berikut.') + eq(d.join(', ')) + steps(`${nm[0].toUpperCase() + nm.slice(1)} data tersebut adalah ....`),
      ans, wrong: [med, mode, mean, range, d[(cnt - 1) / 2], ans + 1, ans - 1].filter((z) => z > 0),
      exp: steps(why),
    };
  });

  add('marbles', 'stat', 1, 'Peluang dan banyak benda', (r) => {
    let k, p; do { k = r.int(2, 9); p = r.pick([50, 60, 70, 75, 80, 90]); } while ((k * 100) % (100 - p));
    const T = k * 100 / (100 - p), [c1, c2] = r.pick([['biru', 'kuning'], ['merah', 'putih'], ['hijau', 'hitam']]);
    return {
      q: steps(`Sebuah kantong berisi sejumlah kelereng. ${b(k + ' butir')} di antaranya berwarna ${c1} dan sisanya berwarna ${c2}. Jika diambil satu kelereng secara acak, peluang terambil kelereng ${c2} adalah ${b(p + '%')}.`, 'Banyaknya seluruh kelereng dalam kantong adalah .... butir.'),
      ans: T, wrong: [T - k, k * 100 / p === Math.floor(k * 100 / p) ? k * 100 / p : T + k, T + 2, T * 2, k * 2],
      exp: steps(`Peluang terambil ${c1} = 100% ${MIN} ${p}% = ${100 - p}%.`, `${100 - p}% dari seluruh kelereng = ${k} butir.`, `Seluruh kelereng = ${k} × 100 : ${100 - p} = ${b(T)} butir.`),
    };
  });

  add('dice', 'stat', 2, 'Peluang dua dadu', (r) => {
    const kind = r.int(0, 2); let cntv = 0, txt, why;
    if (kind === 0) { const s = r.int(4, 10); for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) cntv++; txt = `jumlah kedua mata dadu sama dengan ${b(s)}`; const prs = []; for (let i = 1; i <= 6; i++) if (s - i >= 1 && s - i <= 6) prs.push(`(${i}, ${s - i})`); why = `Pasangan yang jumlahnya ${s}: ${prs.join(', ')} — ada ${cntv}.`; }
    else if (kind === 1) { const t = r.int(8, 10); for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j > t) cntv++; txt = `jumlah kedua mata dadu lebih dari ${b(t)}`; why = `Hitung pasangan dengan jumlah ${t + 1} sampai 12: ada ${cntv}.`; }
    else { for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if ((i * j) % 2) cntv++; txt = 'hasil kali kedua mata dadu <b>ganjil</b>'; why = 'Hasil kali ganjil hanya jika keduanya ganjil: 3 × 3 = 9 pasangan.'; }
    return {
      q: steps(`Dua buah dadu dilempar bersamaan. Peluang ${txt} adalah ....`),
      choices: B.fracChoices(r, [cntv, 36], [[cntv + 1, 36], [cntv - 1, 36], [cntv, 12], [cntv * 2, 36], [1, 6], [1, 12]]),
      exp: steps('Banyak seluruh kemungkinan = 6 × 6 = 36.', why, `Peluang = ${fr(cntv, 36)} = ${b(frh(cntv, 36))}.`),
    };
  }, { choice: true });

  add('coin', 'stat', 2, 'Peluang koin', (r) => {
    const m = r.int(3, 5), atl = r.bool(), k = r.int(1, m - 1), tot = 2 ** m, fav = atl ? tot - 1 : comb(m, k);
    return {
      q: steps(`${b(m)} keping uang logam dilempar bersamaan. Peluang muncul ${atl ? b('paling sedikit satu') + ' sisi angka' : b('tepat ' + k) + ' sisi angka'} adalah ....`),
      choices: B.fracChoices(r, [fav, tot], [[1, tot], [k, m], [fav + 1, tot], [fav - 1, tot], [1, 2], [m, tot]]),
      exp: steps(`Banyak seluruh kemungkinan = 2${sup(m)} = ${tot}.`,
        atl ? `Lebih mudah menghitung kebalikannya: tidak ada sisi angka sama sekali hanya 1 kemungkinan. Jadi peluangnya 1 ${MIN} ${fr(1, tot)} = ${b(frh(fav, tot))}.`
          : `Banyak cara memilih ${k} keping (dari ${m}) yang menunjukkan angka = ${fav}. Peluangnya ${fr(fav, tot)} = ${b(frh(fav, tot))}.`),
    };
  }, { choice: true });

  // ================= KOMBINATORIKA & LOGIKA =================
  add('pigeon', 'komb', 2, 'Prinsip sarang merpati', (r) => {
    const cols = ['merah', 'kuning', 'hijau', 'biru', 'hitam'], c = cols.map(() => r.int(4, 11)), k = r.int(4, Math.max(...c));
    const parts = c.map((z) => Math.min(z, k - 1)), ans = parts.reduce((p, q) => p + q, 0) + 1;
    return {
      q: steps(`Sebuah kotak berisi ${c.map((z, i) => `${z} bola ${cols[i]}`).join(', ')}.`, `Banyaknya bola paling sedikit yang harus diambil (tanpa melihat) agar ${b('pasti')} terambil ${b(k + ' bola')} berwarna sama adalah ....`),
      ans, wrong: [ans - 1, 5 * (k - 1) + 1, k, ans + 1, 5 * k, c.reduce((p, q) => p + q, 0)],
      exp: steps(`Bayangkan nasib paling sial: dari setiap warna terambil sebanyak mungkin tetapi belum mencapai ${k} bola, yaitu paling banyak ${k - 1} (atau semua bolanya bila warna itu kurang dari ${k}).`,
        `Banyaknya: ${parts.join(' + ')} = ${ans - 1} bola.`, `Bola berikutnya pasti melengkapi ${k} bola sewarna. Jadi minimal ${b(ans)} bola.`),
    };
  });

  add('subsets', 'komb', 3, 'Himpunan bagian', (r) => {
    const m = r.int(6, 10), P = []; for (let i = 1; i <= m; i++) if (isPrime(i)) P.push(i);
    const np2 = P.length, atl = r.bool(), k = r.int(1, Math.min(3, np2 - 1));
    let ways = 0; const terms = [];
    for (let j = atl ? k : k; j <= (atl ? np2 : k); j++) { ways += comb(np2, j); terms.push(comb(np2, j)); }
    const ans = ways * 2 ** (m - np2);
    return {
      q: steps(`Diketahui himpunan ${v('A')} = {${Array.from({ length: m }, (_, i) => i + 1).join(', ')}}.`, `Banyaknya himpunan bagian dari ${v('A')} yang memuat ${b((atl ? 'paling sedikit ' : 'tepat ') + k)} bilangan prima adalah ....`),
      ans, wrong: [ways, 2 ** m, ans / 2, ans * 2, 2 ** m - ans, comb(m, k)],
      exp: steps(`Bilangan prima dalam ${v('A')}: ${P.join(', ')} (ada ${np2}). Bilangan lainnya ada ${m - np2}.`,
        `Cara memilih bilangan prima: ${terms.join(' + ')}${terms.length > 1 ? ' = ' + ways : ''} cara.`, `Bilangan bukan prima bebas diikutkan atau tidak: 2${sup(m - np2)} = ${2 ** (m - np2)} cara.`, `Banyak himpunan bagian = ${ways} × ${2 ** (m - np2)} = ${b(ans)}.`),
    };
  });

  add('numform', 'komb', 2, 'Menyusun bilangan', (r) => {
    const kind = r.int(0, 2), m = r.int(4, 6);
    const digs = r.shuffle(kind === 2 ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, kind === 2 ? m - 1 : m).concat(kind === 2 ? [0] : []).sort();
    const ev = digs.filter((z) => z % 2 === 0).length;
    if (kind === 1 && ev === 0) digs[0] = digs.includes(2) ? 4 : 2, digs.sort();
    const ev2 = digs.filter((z) => z % 2 === 0).length;
    let cnt = 0; for (const a of digs) for (const c of digs) for (const d of digs) if (a && a !== c && a !== d && c !== d && (kind !== 1 || d % 2 === 0)) cnt++;
    return {
      q: steps(`Dari angka-angka ${b(digs.join(', '))} akan disusun bilangan tiga angka dengan angka-angka yang berbeda${kind === 1 ? ' dan bernilai <b>genap</b>' : ''}.`, 'Banyaknya bilangan yang dapat disusun adalah ....'),
      ans: cnt, wrong: [m ** 3, m * (m - 1) * (m - 2), comb(m, 3), cnt + m, cnt - (m - 2), (m - 1) * (m - 1) * (m - 2)].filter((z) => z > 0),
      exp: kind === 0 ? steps(`Angka ratusan: ${m} pilihan. Angka puluhan: ${m - 1} pilihan (tidak boleh sama). Angka satuan: ${m - 2} pilihan.`, `Banyaknya ${m} × ${m - 1} × ${m - 2} = ${b(cnt)}.`)
        : kind === 1 ? steps(`Tentukan angka satuan dulu karena harus genap: ${ev2} pilihan.`, `Angka ratusan: ${m - 1} pilihan tersisa, angka puluhan: ${m - 2} pilihan.`, `Banyaknya ${ev2} × ${m - 1} × ${m - 2} = ${b(cnt)}.`)
          : steps(`Angka ratusan tidak boleh 0: ${m - 1} pilihan.`, `Angka puluhan: ${m - 1} pilihan (0 sudah boleh, tetapi tidak boleh sama dengan ratusan). Angka satuan: ${m - 2} pilihan.`, `Banyaknya ${m - 1} × ${m - 1} × ${m - 2} = ${b(cnt)}.`),
    };
  });

  add('handshake', 'komb', 1, 'Jabat tangan', (r) => {
    const m = r.int(6, 20), H = m * (m - 1) / 2, inv = r.bool();
    return inv ? {
      q: steps(`Dalam sebuah pertemuan, setiap orang berjabat tangan tepat satu kali dengan setiap orang lainnya. Seluruhnya terjadi ${b(H + ' jabat tangan')}.`, 'Banyaknya orang dalam pertemuan itu adalah ....'),
      ans: m, wrong: [m - 1, m + 1, m + 2, Math.round(H / 2), m - 2],
      exp: steps(`Jika ada ${v('n')} orang, banyak jabat tangan = ${fr(`${v('n')}(${v('n')} ${MIN} 1)`, 2)}.`, `${v('n')}(${v('n')} ${MIN} 1) = ${2 * H} = ${m} × ${m - 1}.`, `Jadi ada ${b(m)} orang.`),
    } : {
      q: steps(`Dalam sebuah turnamen catur, ${b(m + ' pemain')} masing-masing bertanding tepat satu kali melawan setiap pemain lain.`, 'Banyaknya pertandingan seluruhnya adalah ....'),
      ans: H, wrong: [m * (m - 1), m * m, H + m, H - m, m * 2],
      exp: steps(`Setiap pemain bertanding melawan ${m - 1} pemain lain: ${m} × ${m - 1} = ${m * (m - 1)}.`, `Tetapi setiap pertandingan terhitung dua kali, jadi ${m * (m - 1)} : 2 = ${b(H)}.`),
    };
  });

  add('paths', 'komb', 2, 'Lintasan terpendek', (r) => {
    const w = r.int(2, 5), h = r.int(2, 4), s = Math.min(46, 200 / w), X = (t) => f1(40 + t * s), Y = (t) => f1(30 + (h - t) * s); let o = '';
    for (let i = 0; i <= w; i++) o += ln(X(i), Y(0), X(i), Y(h)); for (let j = 0; j <= h; j++) o += ln(X(0), Y(j), X(w), Y(j));
    o += dot(X(0), Y(0)) + dot(X(w), Y(h)) + tx(X(0) - 12, Y(0) + 16, 'A') + tx(X(w) + 12, Y(h) - 6, 'B');
    const ans = comb(w + h, h);
    return {
      q: steps(`Seekor semut berjalan dari titik A ke titik B melalui garis-garis petak. Semut hanya boleh bergerak ${b('ke kanan')} atau ${b('ke atas')}.`, 'Banyaknya lintasan berbeda yang dapat dipilih semut adalah ....'), fig: svg(f1(80 + w * s), f1(64 + h * s), o),
      ans, wrong: [w * h, (w + 1) * (h + 1), 2 ** (w + h), ans + w, ans - h, w + h],
      exp: steps(`Semut harus melangkah ${w} kali ke kanan dan ${h} kali ke atas, total ${w + h} langkah.`, `Banyak lintasan = banyak cara memilih ${h} dari ${w + h} langkah sebagai langkah "ke atas".`,
        `C(${w + h}, ${h}) = ${b(ans)}. (Bisa juga dengan menuliskan banyak cara di setiap titik, seperti segitiga Pascal.)`),
    };
  });

  add('tricount', 'komb', 2, 'Menghitung segitiga', (r) => {
    const k = r.int(1, 5), dbl = r.bool(), P = [140, 22], y0 = 178, xs = Array.from({ length: k + 2 }, (_, i) => 25 + (230 * i) / (k + 1));
    let o = xs.map((px) => ln(P[0], P[1], f1(px), y0)).join('') + ln(25, y0, 255, y0);
    if (dbl) o += ln(f1((P[0] + 25) / 2), (P[1] + y0) / 2, f1((P[0] + 255) / 2), (P[1] + y0) / 2);
    const base = comb(k + 2, 2), ans = dbl ? 2 * base : base;
    return {
      q: steps('Perhatikan gambar berikut.', 'Banyaknya segitiga (berukuran apa pun) pada gambar tersebut adalah ....'), fig: svg(280, 200, o),
      ans, wrong: [k + 1, base + 1, base - 1, dbl ? base : 2 * base, ans + k + 1, 2 * (k + 1)],
      exp: steps(`Dari titik puncak ada ${k + 2} garis menuju alas. Setiap segitiga ditentukan oleh 2 dari ${k + 2} garis itu dan satu garis mendatar.`,
        `Banyak cara memilih 2 garis = C(${k + 2}, 2) = ${base}.`, dbl ? `Ada 2 garis mendatar, jadi banyak segitiga = 2 × ${base} = ${b(ans)}.` : `Jadi ada ${b(ans)} segitiga.`),
    };
  });

  add('venn', 'komb', 1, 'Diagram Venn', (r) => {
    const both = r.int(3, 12), onlyA = r.int(4, 14), onlyB = r.int(4, 14), none = r.int(2, 9), N = both + onlyA + onlyB + none, askBoth = r.bool();
    const [s1, s2] = r.pick([['bakso', 'soto'], ['basket', 'futsal'], ['Matematika', 'IPA']]);
    const fig = svg(280, 170, '<rect x="10" y="10" width="260" height="150" class="ln" rx="6"/>' + `<circle cx="112" cy="96" r="52" class="ln"/><circle cx="168" cy="96" r="52" class="ln"/>` + tx(92, 34, s1, 'lb sm') + tx(190, 34, s2, 'lb sm'));
    return {
      q: steps(`Dari ${b(N + ' siswa')}, sebanyak ${b(onlyA + both)} siswa menyukai ${s1}, ${b(onlyB + both)} siswa menyukai ${s2}, dan ${askBoth ? `${b(none)} siswa tidak menyukai keduanya` : `${b(both)} siswa menyukai keduanya`}.`, askBoth ? 'Banyaknya siswa yang menyukai keduanya adalah ....' : 'Banyaknya siswa yang tidak menyukai keduanya adalah ....'), fig,
      ans: askBoth ? both : none, wrong: askBoth ? [onlyA, onlyB, both + none, both + 1, both - 1, N - onlyA - onlyB - 2 * both].filter((z) => z > 0) : [N - (onlyA + both) - (onlyB + both), none + both, none + 1, none - 1, onlyA].filter((z) => z > 0),
      exp: askBoth ? steps(`Siswa yang menyukai paling sedikit satu = ${N} ${MIN} ${none} = ${N - none}.`, `Jika ${onlyA + both} + ${onlyB + both} = ${onlyA + onlyB + 2 * both} dijumlahkan, yang menyukai keduanya terhitung dua kali.`, `Yang menyukai keduanya = ${onlyA + onlyB + 2 * both} ${MIN} ${N - none} = ${b(both)}.`)
        : steps(`Yang menyukai paling sedikit satu = ${onlyA + both} + ${onlyB + both} ${MIN} ${both} = ${N - none}.`, `Yang tidak menyukai keduanya = ${N} ${MIN} ${N - none} = ${b(none)}.`),
    };
  });

  add('inttri', 'komb', 3, 'Segitiga bersisi bulat', (r) => {
    const P = r.int(10, 24), list = [];
    for (let a = 1; a <= P; a++) for (let c = a; c <= P; c++) { const d = P - a - c; if (d >= c && a + c > d) list.push(`(${a}, ${c}, ${d})`); }
    return {
      q: steps(`Sebuah segitiga memiliki keliling ${b(P)} dan panjang ketiga sisinya bilangan bulat.`, 'Banyaknya segitiga berbeda (tidak kongruen) yang memenuhi adalah ....'),
      ans: list.length, wrong: [list.length + 1, list.length - 1, list.length + 2, list.length + 3, Math.floor(P / 2)].filter((z) => z > 0),
      exp: steps(`Misalkan sisinya ${v('a')} \u2264 ${v('b')} \u2264 ${v('c')}. Syarat segitiga: ${v('a')} + ${v('b')} &gt; ${v('c')}, sehingga sisi terpanjang harus kurang dari setengah keliling (${v('c')} &lt; ${dec(P / 2)}).`,
        `Daftar semua kemungkinan: ${list.join(', ')}.`, `Banyaknya ${b(list.length)}.`),
    };
  });

  add('solcount', 'komb', 2, 'Banyak penyelesaian persamaan', (r) => {
    const kind = r.int(0, 2), [p, q, s] = ['p', 'q', 'r'].map(v);
    if (kind === 0) { const N = r.int(8, 40); return {
      q: steps(`Banyaknya pasangan bilangan cacah (${p}, ${q}) yang memenuhi ${b(`${p} + ${q} = ${N}`)} adalah ....`), ans: N + 1, wrong: [N, N - 1, 2 * N, N / 2 === Math.floor(N / 2) ? N / 2 : N + 2, N + 2],
      exp: steps('Bilangan cacah dimulai dari 0.', `${p} boleh bernilai 0, 1, 2, …, ${N} dan ${q} menyesuaikan. Jadi ada ${b(N + 1)} pasangan.`) }; }
    if (kind === 1) { const N = r.int(6, 15), ans = comb(N - 1, 2); return {
      q: steps(`Banyaknya tripel bilangan asli (${p}, ${q}, ${s}) yang memenuhi ${b(`${p} + ${q} + ${s} = ${N}`)} adalah ....`), ans, wrong: [comb(N + 2, 2), comb(N, 2), N - 1, ans + N, 3 * N],
      exp: steps(`Bayangkan ${N} bola berjajar. Ada ${N - 1} celah di antaranya.`, `Membagi menjadi 3 kelompok (masing-masing paling sedikit 1 bola) = memilih 2 celah untuk sekat.`, `C(${N - 1}, 2) = ${b(ans)}.`) }; }
    const N = r.int(4, 10), ans = comb(N + 2, 2);
    return { q: steps(`Banyaknya tripel bilangan cacah (${p}, ${q}, ${s}) yang memenuhi ${b(`${p} + ${q} + ${s} = ${N}`)} adalah ....`), ans, wrong: [comb(N - 1, 2), comb(N + 1, 2), N + 1, ans + N, 3 * N],
      exp: steps(`Bilangan cacah boleh 0. Susun ${N} bola dan 2 sekat dalam satu baris (${N + 2} tempat).`, `Banyak susunan = memilih 2 tempat untuk sekat = C(${N + 2}, 2) = ${b(ans)}.`) };
  });
})(typeof window !== 'undefined' ? window : globalThis);
