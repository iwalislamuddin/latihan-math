/* Bank soal EMC — bagian A: Bilangan & Aljabar */
(function (root) {
  const B = root.EMC;
  const { gcd, lcm, isSquare, n, np, rp, v, fr, sq, sup, eq, b, steps, red, frh, lin, MIN } = B.h;
  const add = B.add;
  const x = v('x'), y = v('y');
  const TIMES = ' \u00d7 ', DOTS = ' + \u22ef + ';

  // ================= BILANGAN =================
  add('intops', 'bil', 1, 'Operasi bilangan bulat', (r) => {
    const a = r.int(3, 12), c1 = r.int(2, 9), c = r.int(2, 9), d = r.int(2, 9), e = r.int(2, 9), f = r.int(3, 12);
    const ans = -a * c1 + c * d + e * f;
    return {
      q: steps('Hasil dari operasi berikut adalah ....') + eq(`${a}${TIMES}(${n(-c1)}) ${MIN} ${c}${TIMES}(${n(-d)}) + (${n(-e)})(${n(-f)})`),
      ans, wrong: [-a * c1 - c * d + e * f, -a * c1 + c * d - e * f, a * c1 + c * d + e * f, -a * c1 - c * d - e * f],
      exp: steps(
        `Kerjakan perkalian lebih dulu: ${a}${TIMES}(${n(-c1)}) = ${n(-a * c1)}, lalu ${c}${TIMES}(${n(-d)}) = ${n(-c * d)}, dan (${n(-e)})(${n(-f)}) = ${e * f}.`,
        `Jadi ${n(-a * c1)} ${MIN} (${n(-c * d)}) + ${e * f} = ${n(-a * c1)} + ${c * d} + ${e * f} = ${b(n(ans))}.`,
        'Ingat: negatif × negatif = positif, dan mengurangi bilangan negatif sama dengan menambah.'),
    };
  });

  add('fraccomplex', 'bil', 1, 'Pecahan bersusun', (r) => {
    const a = r.pick([2, 3, 4, 5, 6]), bb = a * r.pick([2, 3]), k = r.pick([2, 3, 4, 5]);
    const top = `${fr(1, a)} + ${fr(1, bb)}`, bot = `${fr(1, k * a)} + ${fr(1, k * bb)}`;
    return {
      q: steps('Bentuk sederhana dari pecahan berikut adalah ....') + eq(fr(top, bot)),
      choices: [String(k), fr(1, k), String(k * k), fr(1, k * k), String(2 * k)],
      exp: steps(
        `Perhatikan penyebutnya: ${fr(1, k * a)} = ${fr(1, k)}${TIMES}${fr(1, a)} dan ${fr(1, k * bb)} = ${fr(1, k)}${TIMES}${fr(1, bb)}.`,
        `Jadi penyebut = ${fr(1, k)}${TIMES}(pembilang). Akibatnya hasil bagi = 1 : ${fr(1, k)} = ${b(k)}.`),
    };
  }, { choice: true });

  add('oddsum', 'bil', 1, 'Jumlah bilangan ganjil', (r) => {
    const m = r.int(8, 26), last = 2 * m - 1;
    return {
      q: steps('Perhatikan pola berikut.') + eq('1 + 3 = 4<br>1 + 3 + 5 = 9<br>1 + 3 + 5 + 7 = 16') +
        steps('Hasil dari penjumlahan berikut adalah ....') + eq(`1 + 3 + 5${DOTS}${last - 2} + ${last}`),
      ans: m * m, wrong: [(m - 1) * (m - 1), (m + 1) * (m + 1), m * (m + 1), m * last],
      exp: steps(
        `Jumlah ${v('n')} bilangan ganjil pertama selalu ${v('n')}${sup(2)} (lihat polanya: 2 suku → 4, 3 suku → 9, 4 suku → 16).`,
        `Banyak suku dari 1 sampai ${last} adalah (${last} + 1) : 2 = ${m}.`,
        `Jadi jumlahnya ${m}${sup(2)} = ${b(m * m)}.`),
    };
  });

  add('altsum', 'bil', 2, 'Deret berganti tanda', (r) => {
    const m = r.int(15, 70), even = m % 2 === 0;
    const ans = even ? m / 2 : -(m + 1) / 2;
    return {
      q: steps('Hasil dari penjumlahan berikut adalah ....') + eq(`${MIN}1 + 2 ${MIN} 3 + 4 ${MIN} 5 + 6 ${MIN} \u22ef ${even ? '+' : MIN} ${m}`),
      ans, wrong: [-ans, even ? -(m / 2 + 1) : (m - 1) / 2, even ? m / 2 + 1 : -(m - 1) / 2, even ? m : -m],
      exp: steps(
        `Kelompokkan berpasangan: (${MIN}1 + 2) + (${MIN}3 + 4) + \u22ef. Setiap pasangan bernilai 1.`,
        even ? `Dari 1 sampai ${m} ada ${m / 2} pasangan, jadi hasilnya ${b(m / 2)}.`
          : `Dari 1 sampai ${m - 1} ada ${(m - 1) / 2} pasangan (jumlahnya ${(m - 1) / 2}), lalu masih ada suku terakhir ${MIN}${m}. Hasilnya ${(m - 1) / 2} ${MIN} ${m} = ${b(n(ans))}.`),
    };
  });

  add('telescope', 'bil', 3, 'Deret teleskopik', (r) => {
    const s = r.pick([1, 2, 3, 5]), d = r.pick([1, 2, 2, 3]), k = r.int(4, 6);
    const a = Array.from({ length: k + 1 }, (_, i) => s + i * d);
    const terms = a.slice(0, k).map((t, i) => fr(1, t + '\u00b7' + a[i + 1])).join(' + ');
    const last = a[k];
    return {
      q: steps('Hasil penjumlahan berikut adalah ....') + eq(terms),
      choices: B.fracChoices(r, [k, s * last], [[k - 1, s * last], [k + 1, s * last], [k * d, s * last], [1, s * last], [k, last]]),
      exp: steps(
        `Gunakan ${fr(1, v('a') + '\u00b7' + v('b'))} = ${fr(1, v('b') + ' ' + MIN + ' ' + v('a'))}${TIMES}(${fr(1, v('a'))} ${MIN} ${fr(1, v('b'))}). Di sini selisih kedua faktor selalu ${d}.`,
        `Semua suku tengah saling menghapus, tersisa ${d === 1 ? '' : fr(1, d) + TIMES}(${fr(1, s)} ${MIN} ${fr(1, last)}) = ${d === 1 ? '' : fr(1, d) + TIMES}${fr(last - s, s * last)}.`,
        `Hasilnya ${b(frh(k, s * last))}.`),
    };
  }, { choice: true });

  add('repdec', 'bil', 2, 'Desimal berulang', (r) => {
    const den = r.pick([7, 7, 13]), num = r.int(1, den - 1), N = r.int(40, 2026);
    const digs = []; let rem = num;
    for (let i = 0; i < 6; i++) { rem *= 10; digs.push(Math.floor(rem / den)); rem %= den; }
    const pos = (N - 1) % 6, ans = digs[pos];
    return {
      q: steps(`Angka ke-${b(N)} di belakang koma pada bentuk desimal ${fr(num, den)} adalah ....`),
      ans, wrong: digs.filter((d2) => d2 !== ans),
      exp: steps(
        `${fr(num, den)} = 0,${digs.join('')}${digs.join('')}\u2026 — enam angka <b>${digs.join('')}</b> berulang terus.`,
        `${N} dibagi 6 bersisa ${N % 6}${N % 6 === 0 ? ' (artinya tepat di angka ke-6 dari blok)' : ''}.`,
        `Jadi angka ke-${N} sama dengan angka ke-${pos + 1} pada blok, yaitu ${b(ans)}.`),
    };
  });

  add('factmod', 'bil', 3, 'Sisa pembagian faktorial', (r) => {
    const top = r.int(10, 30), m = r.pick([6, 8, 9, 10, 12, 15, 20, 24]);
    let f = 1, K = 0; const parts = [];
    for (let k = 1; k <= top && !K; k++) { f *= k; if (f % m === 0) K = k; else parts.push(f); }
    const small = parts.reduce((s, t) => s + t, 0), sum = small % m;
    return {
      q: steps(`Faktorial didefinisikan sebagai ${v('n')}! = ${v('n')}${TIMES}(${v('n')} ${MIN} 1)${TIMES}\u22ef${TIMES}2${TIMES}1.`,
        `Sisa pembagian ${b(`1! + 2! + 3!${DOTS}${top}!`)} oleh ${b(m)} adalah ....`),
      ans: sum, wrong: [0, 1, 2, 3, 4, 5, 6, 7, 9].filter((w) => w < m),
      exp: steps(
        `${K}! = ${[...Array(K)].map((_, i) => i + 1).reduce((p, c) => p * c, 1)} habis dibagi ${m}, dan semua faktorial setelahnya juga (karena memuat ${K}! sebagai faktor).`,
        `Jadi cukup hitung suku sebelum itu: ${parts.map((p, i) => (i + 1) + '!').join(' + ')} = ${parts.join(' + ')} = ${small}.`,
        `${small} dibagi ${m} bersisa ${b(sum)}.`),
    };
  });

  add('fpbkpk', 'bil', 1, 'FPB dan KPK', (r) => {
    const g = r.int(2, 12); let p, q2;
    do { p = r.int(2, 9); q2 = r.int(2, 9); } while (p === q2 || gcd(p, q2) !== 1);
    const prod = g * p * g * q2, ans = g * p * q2;
    return {
      q: steps(`Hasil kali dua bilangan bulat positif adalah ${b(rp(prod))} dan FPB keduanya adalah ${b(g)}.`, 'KPK dari kedua bilangan tersebut adalah ....'),
      ans, wrong: [p * q2, g * p, g * q2, prod / (g * g) * 2, ans * 2],
      exp: steps('Untuk dua bilangan berlaku: <b>hasil kali = FPB × KPK</b>.', `KPK = ${rp(prod)} : ${g} = ${b(ans)}.`,
        `(Contoh pasangannya: ${g * p} dan ${g * q2}.)`),
    };
  });

  add('divisors', 'bil', 2, 'Banyak faktor', (r) => {
    let a, bb, c, N;
    do { a = r.int(1, 4); bb = r.int(1, 3); c = r.int(0, 2); N = 2 ** a * 3 ** bb * 5 ** c; } while (N > 2500 || N < 24);
    const ans = (a + 1) * (bb + 1) * (c + 1);
    const pf = [`2${sup(a)}`, `3${sup(bb)}`].concat(c ? [`5${sup(c)}`] : []).join(TIMES);
    return {
      q: steps(`Banyaknya faktor positif (pembagi) dari bilangan ${b(rp(N))} adalah ....`),
      ans, wrong: [a + bb + c, ans - 1, ans - 2, ans + 2, a * bb * Math.max(c, 1) + 2],
      exp: steps(`Faktorisasi prima: ${rp(N)} = ${pf}.`,
        'Banyak faktor = hasil kali dari (pangkat + 1) untuk setiap faktor prima.',
        `(${a} + 1)(${bb} + 1)${c ? `(${c} + 1)` : ''} = ${b(ans)}.`),
    };
  });

  add('twodigit', 'bil', 2, 'Bilangan dua angka', (r) => {
    const A = r.int(3, 9), Bd = r.int(1, A - 1), num = 10 * A + Bd, diff = 9 * (A - Bd), s = A + Bd;
    const wrong = [10 * Bd + A];
    for (let t = 1; t <= 9; t++) { const u = s - t; if (u >= 0 && u <= 9 && t !== A) wrong.push(10 * t + u); }
    return {
      q: steps(`Sebuah bilangan dua angka memiliki jumlah angka-angkanya ${b(s)}. Jika bilangan itu dikurangi bilangan yang diperoleh dengan menukar kedua angkanya, hasilnya ${b(diff)}.`, 'Bilangan tersebut adalah ....'),
      ans: num, wrong,
      exp: steps(`Misalkan bilangannya ${v('AB')} = 10${v('A')} + ${v('B')}. Kebalikannya 10${v('B')} + ${v('A')}.`,
        `Selisihnya 9(${v('A')} ${MIN} ${v('B')}) = ${diff}, jadi ${v('A')} ${MIN} ${v('B')} = ${A - Bd}.`,
        `Bersama ${v('A')} + ${v('B')} = ${s} diperoleh ${v('A')} = ${A} dan ${v('B')} = ${Bd}. Bilangannya ${b(num)}.`),
    };
  });

  add('lastdigit', 'bil', 2, 'Angka satuan perpangkatan', (r) => {
    const base = r.pick([2, 3, 7, 8, 12, 13, 17, 18, 23, 27]), e = r.int(21, 2026);
    const cyc = [1, 2, 3, 4].map((k) => (base % 10) ** k % 10);
    const idx = (e - 1) % 4, ans = cyc[idx];
    return {
      q: steps(`Angka satuan (digit terakhir) dari ${b(base + sup(e))} adalah ....`),
      ans, wrong: cyc.filter((c) => c !== ans).concat([0, 5]),
      exp: steps(`Angka satuan dari ${base}${sup(1)}, ${base}${sup(2)}, ${base}${sup(3)}, ${base}${sup(4)} berturut-turut ${cyc.join(', ')}, lalu berulang setiap 4.`,
        `${e} dibagi 4 bersisa ${e % 4}${e % 4 === 0 ? ' (sama dengan urutan ke-4)' : ''}.`,
        `Jadi angka satuannya sama dengan urutan ke-${idx + 1}, yaitu ${b(ans)}.`),
    };
  });

  add('diffsq', 'bil', 1, 'Selisih kuadrat', (r) => {
    const a = r.int(101, 3000), d = r.pick([1, 1, 2, 3]), c = a - d, ans = d * (a + c);
    return {
      q: steps('Nilai dari operasi berikut adalah ....') + eq(`${a}${sup(2)} ${MIN} ${c}${sup(2)}`),
      ans, wrong: [d * d, a + c + d, 2 * a, d * (a + c) + d * d, a - c],
      exp: steps(`Gunakan ${v('a')}${sup(2)} ${MIN} ${v('b')}${sup(2)} = (${v('a')} + ${v('b')})(${v('a')} ${MIN} ${v('b')}).`,
        `(${a} + ${c})(${a} ${MIN} ${c}) = ${a + c}${TIMES}${d} = ${b(ans)}.`),
    };
  });

  add('kpkword', 'bil', 1, 'KPK dalam cerita', (r) => {
    let t, L;
    do { t = [r.int(3, 12), r.int(4, 18), r.int(5, 24)]; L = lcm(lcm(t[0], t[1]), t[2]); }
    while (new Set(t).size < 3 || L > 720 || L === Math.max(...t) || L === t[0] * t[1] * t[2]);
    const [p, q2, s] = t;
    return {
      q: steps(`Tiga lampu hias menyala berkedip. Lampu merah berkedip setiap ${b(p)} detik, lampu kuning setiap ${b(q2)} detik, dan lampu hijau setiap ${b(s)} detik.`,
        'Jika ketiganya baru saja berkedip bersamaan, mereka akan berkedip bersamaan lagi untuk pertama kalinya setelah .... detik.'),
      ans: L, wrong: [p * q2 * s, lcm(p, q2), lcm(q2, s), p + q2 + s, L * 2, L / 2],
      exp: steps(`Ketiganya berkedip bersamaan pada kelipatan persekutuan dari ${p}, ${q2}, dan ${s}.`,
        `KPK(${p}, ${q2}) = ${lcm(p, q2)}, lalu KPK(${lcm(p, q2)}, ${s}) = ${b(L)}.`, `Jadi ${L} detik kemudian.`),
    };
  });

  add('sqcount', 'bil', 2, 'Banyak bilangan kuadrat/kubik', (r) => {
    if (r.bool()) {
      const A = r.int(10, 300), Bv = A + r.int(300, 3000);
      let lo = Math.floor(Math.sqrt(A)) + 1, hi = Math.ceil(Math.sqrt(Bv)) - 1;
      const ans = hi - lo + 1;
      return {
        q: steps(`Banyaknya bilangan kuadrat sempurna yang lebih dari ${b(A)} dan kurang dari ${b(rp(Bv))} adalah ....`),
        ans, wrong: [ans + 1, ans - 1, hi, ans + 2],
        exp: steps(`Bilangan kuadrat terkecil yang lebih dari ${A} adalah ${lo}${sup(2)} = ${lo * lo}.`,
          `Bilangan kuadrat terbesar yang kurang dari ${rp(Bv)} adalah ${hi}${sup(2)} = ${rp(hi * hi)}.`,
          `Banyaknya: dari ${lo} sampai ${hi} ada ${hi} ${MIN} ${lo} + 1 = ${b(ans)} bilangan.`),
      };
    }
    const a = r.int(4, 10), c = a + r.int(6, 11), A = 2 ** a, Bv = 2 ** c;
    let lo = 1; while (lo ** 3 <= A) lo++;
    let hi = lo; while ((hi + 1) ** 3 < Bv) hi++;
    const ans = hi - lo + 1;
    return {
      q: steps(`Banyaknya bilangan kubik (pangkat tiga sempurna) di antara ${b('2' + sup(a))} dan ${b('2' + sup(c))} adalah ....`),
      ans, wrong: [ans + 1, ans - 1, hi, ans + 2, c - a],
      exp: steps(`2${sup(a)} = ${rp(A)} dan 2${sup(c)} = ${rp(Bv)}.`,
        `Kubik terkecil yang lebih dari ${rp(A)}: ${lo}${sup(3)} = ${rp(lo ** 3)}. Kubik terbesar yang kurang dari ${rp(Bv)}: ${hi}${sup(3)} = ${rp(hi ** 3)}.`,
        `Banyaknya ${hi} ${MIN} ${lo} + 1 = ${b(ans)}.`),
    };
  });

  add('digitsum', 'bil', 3, 'Jumlah digit', (r) => {
    const e = r.int(8, 30), m = r.int(2, 99), L = String(m).length;
    const tail = String(10 ** L - m).padStart(L, '0');
    const ds = (s) => [...s].reduce((p, c) => p + +c, 0);
    const ans = 9 * (e - L) + ds(tail);
    return {
      q: steps(`Jumlah semua digit dari bilangan ${b(`10${sup(e)} ${MIN} ${m}`)} adalah ....`),
      ans, wrong: [9 * e, 9 * (e - L), 9 * (e - L) + ds(String(m)), ans + 9, ans - 9, 9 * e - m],
      exp: steps(`10${sup(e)} adalah angka 1 diikuti ${e} nol. Setelah dikurangi ${m} hasilnya bilangan ${e} digit: ${e - L} buah angka 9, lalu diakhiri <b>${tail}</b> (karena ${10 ** L} ${MIN} ${m} = ${10 ** L - m}).`,
        `Jumlah digit = 9${TIMES}${e - L} + ${[...tail].join(' + ')} = ${9 * (e - L)} + ${ds(tail)} = ${b(ans)}.`),
    };
  });

  add('expo', 'bil', 1, 'Sifat eksponen', (r) => {
    const p = r.pick([2, 3]), a = r.int(2, 6), c = r.int(1, 5), d = r.int(1, 5), ans = 2 * a + 3 * c - d;
    return {
      q: steps('Perhatikan persamaan berikut.') + eq(`${p}${sup(x)} = ${fr(`${p * p}${sup(a)}${TIMES}${p ** 3}${sup(c)}`, `${p}${sup(d)}`)}`) + steps(`Nilai ${x} yang memenuhi adalah ....`),
      ans, wrong: [a + c - d, 2 * a + 3 * c + d, 2 * a + 3 * c, a + c + d, 6 * a * c - d],
      exp: steps(`Ubah semua ke basis ${p}: ${p * p}${sup(a)} = ${p}${sup(2 * a)} dan ${p ** 3}${sup(c)} = ${p}${sup(3 * c)}.`,
        `Pembilang: ${p}${sup(2 * a + ' + ' + 3 * c)} = ${p}${sup(2 * a + 3 * c)}. Dibagi ${p}${sup(d)} menjadi ${p}${sup(2 * a + 3 * c + ' ' + MIN + ' ' + d)}.`,
        `Jadi ${x} = ${b(ans)}.`),
    };
  });

  add('sqrtmul', 'bil', 1, 'Perkalian bentuk akar', (r) => {
    const t = r.pick([2, 3, 5, 6, 7]); let u, w;
    do { u = r.int(1, 5); w = r.int(2, 5); } while (u === w);
    const ans = u * w * t;
    return {
      q: steps('Bentuk sederhana dari perkalian berikut adalah ....') + eq(`${sq(u * u * t)}${TIMES}${sq(w * w * t)}`),
      ans, wrong: [u * w, u * w * t * t, (u + w) * t, u * u * t + w * w * t, t],
      exp: steps(`${sq(v('a'))}${TIMES}${sq(v('b'))} = ${sq(v('a') + v('b'))}, jadi hasilnya ${sq(`${u * u * t}${TIMES}${w * w * t}`)} = ${sq(rp(u * u * t * w * w * t))}.`,
        `${rp(u * u * t * w * w * t)} = ${ans}${sup(2)}, sehingga hasilnya ${b(ans)}.`,
        `Cara lain: ${sq(u * u * t)} = ${u === 1 ? '' : u}${sq(t)} dan ${sq(w * w * t)} = ${w}${sq(t)}; hasil kalinya ${u * w}${TIMES}${t} = ${ans}.`),
    };
  });

  add('rational', 'bil', 2, 'Bilangan rasional', (r) => {
    const t = r.pick([2, 3, 5]); let u = r.int(1, 3), w = r.int(2, 4); if (u === w) w++;
    const good = `${sq(u * u * t)} \u00b7 ${sq(w * w * t)}`;
    const t2 = r.pick([2, 3, 5, 7].filter((k) => k !== t));
    const bad = r.shuffle([sq(t2), `${r.int(2, 5)}${sq(t * 4)}`, `${r.int(2, 4)}${sq(t)} \u00b7 ${sq(t2 * 9)}`, `${sq(t)} + ${sq(t * 4)}`, `${sq(t2 * t)}`]);
    return {
      q: steps('Manakah dari pilihan berikut yang merupakan bilangan <b>rasional</b>?'),
      choices: [good, ...bad],
      exp: steps('Bilangan rasional dapat ditulis sebagai pecahan dua bilangan bulat.',
        `${good} = ${sq(u * u * t * w * w * t)} = ${u * w * t}, bilangan bulat, jadi <b>rasional</b>.`,
        'Pilihan lain masih memuat bentuk akar yang tidak bisa dihilangkan, sehingga irasional.'),
    };
  }, { choice: true });

  add('contfrac', 'bil', 2, 'Pecahan berlanjut', (r) => {
    const a = r.pick([1, 1, 2]), m = r.int(2, 5);
    // a + 1/(a + 1/(a + 1/m))
    const s1 = [a * m + 1, m];            // a + 1/m
    const s2 = [a * s1[0] + s1[1], s1[0]]; // a + m/(am+1)
    const s3 = [a * s2[0] + s2[1], s2[0]];
    return {
      q: steps('Nilai dari pecahan berikut adalah ....') + eq(`${a} + ${fr(1, `${a} + ${fr(1, `${a} + ${fr(1, m)}`)}`)}`),
      choices: B.fracChoices(r, s3, [[s3[1], s3[0]], s2, [s2[1], s2[0]], [s3[0] + 1, s3[1]], [s3[0], s3[1] + 1]]),
      exp: steps('Kerjakan dari bagian paling bawah.',
        `${a} + ${fr(1, m)} = ${frh(s1[0], s1[1])}.`,
        `${a} + 1 : ${frh(s1[0], s1[1])} = ${a} + ${frh(s1[1], s1[0])} = ${frh(s2[0], s2[1])}.`,
        `${a} + 1 : ${frh(s2[0], s2[1])} = ${a} + ${frh(s2[1], s2[0])} = ${b(frh(s3[0], s3[1]))}.`),
    };
  }, { choice: true });

  add('clubs', 'bil', 3, 'Persen dua kelompok', (r) => {
    const P = [10, 20, 25, 30, 40, 50, 60, 75]; let I, p, q2;
    do { I = r.int(3, 18); p = r.pick(P); q2 = r.pick(P); } while (p === q2 || (I * 100) % p || (I * 100) % q2);
    const A = I * 100 / p, Bn = I * 100 / q2;
    const [k1, k2] = r.pick([['klub robotik', 'klub sains'], ['ekskul basket', 'ekskul renang'], ['klub catur', 'klub musik']]);
    return {
      q: steps(`Diketahui ${b(p + '%')} anggota ${k1} juga mengikuti ${k2}, sedangkan ${b(q2 + '%')} anggota ${k2} juga mengikuti ${k1}.`,
        `Jika anggota ${k2} ada ${b(Bn)} orang, banyaknya anggota ${k1} adalah .... orang.`),
      ans: A, wrong: [Bn, I, Math.round(Bn * p / q2), Math.round(Bn * p / 100), A + I],
      exp: steps(`Anggota yang ikut keduanya = ${q2}% × ${Bn} = ${I} orang.`,
        `${I} orang itu sama dengan ${p}% dari anggota ${k1}.`, `Jadi anggota ${k1} = ${I} × 100 : ${p} = ${b(A)} orang.`),
    };
  });

  add('interest', 'bil', 2, 'Bunga tunggal', (r) => {
    const P = r.pick([500000, 800000, 1000000, 2000000, 4000000, 5000000]), p = r.pick([1, 2, 3, 4, 5]), t = r.int(3, 12);
    const per = P * p / 100, fin = P + per * t, nama = r.pick(['Dina', 'Raka', 'Sita', 'Fajar']);
    return {
      q: steps(`Tabungan ${nama} mendapat bunga tunggal ${b(p + '%')} per bulan tanpa potongan apa pun. ${nama} menabung ${b('Rp' + rp(P))} dan tidak pernah menambah atau mengambilnya.`,
        `Tabungan ${nama} akan menjadi ${b('Rp' + rp(fin))} setelah .... bulan.`),
      ans: t, wrong: [t + 1, t - 1, t * 2, t + p, p],
      exp: steps(`Bunga tunggal dihitung dari tabungan awal: ${p}% × Rp${rp(P)} = Rp${rp(per)} per bulan.`,
        `Total bunga = Rp${rp(fin)} ${MIN} Rp${rp(P)} = Rp${rp(fin - P)}.`, `Lama menabung = ${rp(fin - P)} : ${rp(per)} = ${b(t)} bulan.`),
    };
  });

  add('weekday', 'bil', 1, 'Hari ke-n', (r) => {
    const D = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], s = r.int(0, 6), N = r.int(30, 500);
    const ans = D[(s + N) % 7];
    return {
      q: steps(`Hari ini hari ${b(D[s])}. Maka ${b(N)} hari lagi adalah hari ....`),
      choices: [ans, ...r.shuffle(D.filter((d) => d !== ans))],
      exp: steps('Hari berulang setiap 7 hari, jadi cukup lihat sisa pembagian oleh 7.', `${N} = 7 × ${Math.floor(N / 7)} + ${N % 7}.`,
        `${N % 7 === 0 ? 'Sisanya 0, jadi harinya tetap' : `Maju ${N % 7} hari dari ${D[s]}`}: hari ${b(ans)}.`),
    };
  }, { choice: true });

  add('discount', 'bil', 1, 'Diskon bertingkat', (r) => {
    const H = r.pick([80000, 120000, 150000, 200000, 250000, 400000]), p = r.pick([10, 20, 25, 30, 40, 50]), q2 = r.pick([10, 20, 25, 50]);
    const s1 = H * (100 - p) / 100, ans = s1 * (100 - q2) / 100;
    if (!Number.isInteger(ans)) return B.templates.find((t) => t.id === 'discount').fn(r);
    const barang = r.pick(['sepatu', 'tas', 'jaket', 'jam tangan']);
    return {
      q: steps(`Harga sebuah ${barang} ${b('Rp' + rp(H))}. Toko memberi diskon ${b(p + '%')}, lalu harga setelah diskon itu dipotong lagi ${b(q2 + '%')} untuk anggota.`,
        `Harga yang dibayar anggota adalah .... rupiah.`),
      ans, fmt: (z) => 'Rp' + rp(z), wrong: [H * (100 - p - q2) / 100, s1, H * (100 - q2) / 100, H - s1, ans + H / 10].filter((z) => z > 0),
      exp: steps(`Setelah diskon ${p}%: ${100 - p}% × Rp${rp(H)} = Rp${rp(s1)}.`, `Dipotong lagi ${q2}%: ${100 - q2}% × Rp${rp(s1)} = ${b('Rp' + rp(ans))}.`,
        `Hati-hati: dua diskon berturut-turut <b>tidak</b> sama dengan diskon ${p + q2}%.`),
    };
  });

  add('ratio', 'bil', 1, 'Perbandingan', (r) => {
    let a, c; do { a = r.int(2, 9); c = r.int(2, 9); } while (a <= c || gcd(a, c) !== 1);
    const u = r.int(3, 12) * 1000, useSum = r.bool();
    const [n1, n2] = r.pick([['Ani', 'Budi'], ['Kiki', 'Lala'], ['Tio', 'Umar']]);
    return {
      q: steps(`Perbandingan uang ${n1} dan ${n2} adalah ${b(a + ' : ' + c)}. ${useSum ? 'Jumlah' : 'Selisih'} uang mereka ${b('Rp' + rp(useSum ? (a + c) * u : (a - c) * u))}.`,
        `Uang ${n1} adalah .... rupiah.`),
      ans: a * u, fmt: (z) => 'Rp' + rp(z), wrong: [c * u, (a + c) * u, (a - c) * u, a * u + u, a * u - u].filter((z) => z > 0),
      exp: steps(`Misalkan uang ${n1} = ${a} bagian dan uang ${n2} = ${c} bagian.`,
        `${useSum ? `Jumlah = ${a + c}` : `Selisih = ${a - c}`} bagian = Rp${rp(useSum ? (a + c) * u : (a - c) * u)}, jadi 1 bagian = Rp${rp(u)}.`,
        `Uang ${n1} = ${a} × Rp${rp(u)} = ${b('Rp' + rp(a * u))}.`),
    };
  });

  add('scale', 'bil', 1, 'Skala peta', (r) => {
    const k = r.pick([50000, 100000, 200000, 250000, 500000]); let c;
    do { c = r.int(2, 16); } while ((c * k) % 100000);
    const ans = c * k / 100000;
    return {
      q: steps(`Pada peta berskala ${b('1 : ' + rp(k))}, jarak kota P dan kota Q adalah ${b(c + ' cm')}.`, 'Jarak sebenarnya kedua kota adalah .... km.'),
      ans, wrong: [ans * 10, ans * 100, c * k / 1000000 === Math.floor(c * k / 1000000) ? c * k / 1000000 : ans + 5, ans * 2],
      exp: steps(`Jarak sebenarnya = ${c} × ${rp(k)} cm = ${rp(c * k)} cm.`, `1 km = 100.000 cm, jadi ${rp(c * k)} cm = ${b(ans)} km.`),
    };
  });

  add('lifefrac', 'bil', 2, 'Pecahan dari keseluruhan', (r) => {
    const [a, c, d, den] = r.pick([[6, 5, 2, 15 / 2], [4, 6, 2, 12], [3, 4, 3, 12], [4, 5, 2, 20], [3, 6, 3, 6], [5, 10, 2, 5], [4, 8, 2, 8]]);
    const T = r.int(2, 9) * (den === 7.5 ? 2 : 1) * 10, L = T * den;
    return {
      q: steps(`Pak Harun membagi lahannya: ${fr(1, a)} bagian ditanami padi, ${fr(1, c)} bagian ditanami jagung, dan ${fr(1, d)} bagian ditanami sayuran. Sisanya seluas ${b(T + ' m' + sup(2))} dijadikan kolam ikan.`,
        `Luas seluruh lahan Pak Harun adalah .... m${sup(2)}.`),
      ans: L, wrong: [T * a, T * c, T * d, L / 2, L * 2, L + T],
      exp: steps(`Bagian yang ditanami: ${fr(1, a)} + ${fr(1, c)} + ${fr(1, d)} = ${frh(c * d + a * d + a * c, a * c * d)}.`,
        `Sisanya 1 ${MIN} ${frh(c * d + a * d + a * c, a * c * d)} = ${frh(T, L)} bagian, dan itu sama dengan ${T} m${sup(2)}.`,
        `Luas lahan = ${T} : ${frh(T, L)} = ${b(L)} m${sup(2)}.`),
    };
  });

  // ================= ALJABAR =================
  add('ratiochain', 'alj', 2, 'Perbandingan berantai', (r) => {
    const k = r.pick([2, 3, 4]), t = r.int(1, 5), sum = t * (1 + k + k * k + k ** 3), ans = t * (1 + k ** 3);
    const [a, bb, c, d] = ['a', 'b', 'c', 'd'].map(v);
    return {
      q: steps(`Empat bilangan ${a}, ${bb}, ${c}, ${d} memenuhi`) + eq(`${fr(a, bb)} = ${fr(bb, c)} = ${fr(c, d)} = ${fr(1, k)} &nbsp; dan &nbsp; ${a} + ${bb} + ${c} + ${d} = ${sum}`) + steps(`Nilai ${a} + ${d} adalah ....`),
      ans, wrong: [t * k ** 3, t * (1 + k), t * (k + k * k), sum - t, ans + t],
      exp: steps(`Dari perbandingan: ${bb} = ${k}${a}, ${c} = ${k * k}${a}, ${d} = ${k ** 3}${a}.`,
        `Jumlahnya ${a}(1 + ${k} + ${k * k} + ${k ** 3}) = ${1 + k + k * k + k ** 3}${a} = ${sum}, jadi ${a} = ${t} dan ${d} = ${t * k ** 3}.`,
        `${a} + ${d} = ${t} + ${t * k ** 3} = ${b(ans)}.`),
    };
  });

  add('system', 'alj', 1, 'Sistem persamaan cerita', (r) => {
    let X, Y, a, c;
    do { X = r.int(2, 9); Y = r.int(2, 9); a = r.int(2, 5); c = r.int(2, 5); } while (X === Y || a === c);
    const P = a * X + c * Y, Q = c * X + a * Y;
    const [i1, i2, unit, pre] = r.pick([['pensil', 'penghapus', 'ribu rupiah', 'Harga'], ['apel', 'jeruk', 'ribu rupiah', 'Harga'], ['kucing', 'kelinci', 'ons pakan per hari', 'Kebutuhan pakan']]);
    return {
      q: steps(`${pre} ${a} ${i1} dan ${c} ${i2} adalah ${b(P)} ${unit}, sedangkan ${pre.toLowerCase()} ${c} ${i1} dan ${a} ${i2} adalah ${b(Q)} ${unit}.`,
        `${pre} satu ${i1} dan satu ${i2} adalah .... ${unit}.`),
      ans: X + Y, wrong: [X, Y, Math.abs(P - Q), X + Y + 1, X + Y - 1, P + Q],
      exp: steps(`Misalkan ${x} = ${i1}, ${y} = ${i2}: ${a}${x} + ${c}${y} = ${P} dan ${c}${x} + ${a}${y} = ${Q}.`,
        `Jumlahkan kedua persamaan: ${a + c}${x} + ${a + c}${y} = ${P + Q}.`, `Bagi dengan ${a + c}: ${x} + ${y} = ${b(X + Y)}.`,
        `(Jika dicari satu per satu: ${x} = ${X}, ${y} = ${Y}.)`),
    };
  });

  add('sqdiff', 'alj', 1, 'Identitas kuadrat', (r) => {
    const k = r.int(2, 30) * r.pick([1, 1, -1]);
    return {
      q: steps(`Jika ${x}${y} = ${n(k)}, maka nilai dari`) + eq(`(${x} + ${y})${sup(2)} ${MIN} (${x} ${MIN} ${y})${sup(2)}`) + steps('adalah ....'),
      ans: 4 * k, wrong: [2 * k, k * k, -4 * k, 0, 4 * k * k],
      exp: steps(`(${x} + ${y})${sup(2)} = ${x}${sup(2)} + 2${x}${y} + ${y}${sup(2)} dan (${x} ${MIN} ${y})${sup(2)} = ${x}${sup(2)} ${MIN} 2${x}${y} + ${y}${sup(2)}.`,
        `Selisihnya 4${x}${y} = 4 × ${np(k)} = ${b(n(4 * k))}.`),
    };
  });

  add('recip', 'alj', 2, 'x + 1/x', (r) => {
    const k = r.int(3, 9), cube = r.bool();
    const lhs = `${x} + ${fr(1, x)} = ${k}`;
    if (!cube) return {
      q: steps(`Jika ${lhs}, maka nilai ${x}${sup(2)} + ${fr(1, x + sup(2))} adalah ....`),
      ans: k * k - 2, wrong: [k * k, k * k + 2, k * k - 1, 2 * k],
      exp: steps(`Kuadratkan kedua ruas: (${x} + ${fr(1, x)})${sup(2)} = ${x}${sup(2)} + 2 + ${fr(1, x + sup(2))} = ${k * k}.`, `Jadi ${x}${sup(2)} + ${fr(1, x + sup(2))} = ${k * k} ${MIN} 2 = ${b(k * k - 2)}.`),
    };
    return {
      q: steps(`Jika ${lhs}, maka nilai ${x}${sup(3)} + ${fr(1, x + sup(3))} adalah ....`),
      ans: k ** 3 - 3 * k, wrong: [k ** 3, k ** 3 - 3, k ** 3 + 3 * k, k ** 3 - k, 3 * k],
      exp: steps(`(${x} + ${fr(1, x)})${sup(3)} = ${x}${sup(3)} + ${fr(1, x + sup(3))} + 3(${x} + ${fr(1, x)}).`,
        `${k ** 3} = ${x}${sup(3)} + ${fr(1, x + sup(3))} + 3 × ${k}.`, `Jadi ${x}${sup(3)} + ${fr(1, x + sup(3))} = ${k ** 3} ${MIN} ${3 * k} = ${b(k ** 3 - 3 * k)}.`),
    };
  });

  add('sumprod', 'alj', 2, 'Jumlah dan hasil kali', (r) => {
    let X, Y; do { X = r.int(1, 9); Y = r.int(1, 9); } while (X === Y);
    const s = X + Y, p = X * Y, cube = r.bool();
    if (!cube) return {
      q: steps(`Diketahui ${x} + ${y} = ${s} dan ${x}${y} = ${p}. Nilai ${x}${sup(2)} + ${y}${sup(2)} adalah ....`),
      ans: s * s - 2 * p, wrong: [s * s, s * s - p, s * s + 2 * p, s * s - 4 * p, p * p].filter((z) => z > 0),
      exp: steps(`(${x} + ${y})${sup(2)} = ${x}${sup(2)} + 2${x}${y} + ${y}${sup(2)}.`, `${x}${sup(2)} + ${y}${sup(2)} = ${s}${sup(2)} ${MIN} 2 × ${p} = ${s * s} ${MIN} ${2 * p} = ${b(s * s - 2 * p)}.`),
    };
    return {
      q: steps(`Diketahui ${x} + ${y} = ${s} dan ${x}${y} = ${p}. Nilai ${x}${sup(3)} + ${y}${sup(3)} adalah ....`),
      ans: s ** 3 - 3 * p * s, wrong: [s ** 3, s ** 3 - 3 * p, s ** 3 - p * s, s ** 3 + 3 * p * s].filter((z) => z > 0),
      exp: steps(`${x}${sup(3)} + ${y}${sup(3)} = (${x} + ${y})${sup(3)} ${MIN} 3${x}${y}(${x} + ${y}).`, `= ${s}${sup(3)} ${MIN} 3 × ${p} × ${s} = ${s ** 3} ${MIN} ${3 * p * s} = ${b(s ** 3 - 3 * p * s)}.`),
    };
  });

  add('lineq', 'alj', 1, 'Persamaan pecahan', (r) => {
    const X = r.int(2, 7), c = r.int(1, 4), [m, d] = red(c * X - 1, X);
    return {
      q: steps('Perhatikan persamaan berikut.') + eq(`${fr(1, x)} + ${fr(m, d)} = ${c}`) + steps(`Nilai ${x} yang memenuhi adalah ....`),
      ans: X, wrong: [X + 1, X - 1, X * 2, d + 1, m].filter((z) => z > 0),
      exp: steps(`${fr(1, x)} = ${c} ${MIN} ${fr(m, d)} = ${fr(c * d, d)} ${MIN} ${fr(m, d)} = ${frh(c * d - m, d)}.`, `Karena ${fr(1, x)} = ${fr(1, X)}, maka ${x} = ${b(X)}.`),
    };
  });

  add('line', 'alj', 1, 'Persamaan garis', (r) => {
    const m = r.pick([-3, -2, -1, 1, 2, 3]), x1 = r.int(-3, 3), y1 = r.int(-4, 5), dx = r.int(1, 4), x2 = x1 + dx, y2 = y1 + m * dx, c = y1 - m * x1;
    const f = (mm, cc) => `${y} = ${lin(mm, cc)}`;
    const choices = [f(m, c), f(-m, y1 + m * x1), f(m, c === 0 ? 2 : -c), f(-m, c), f(m, c + 2), f(m + 1, c), f(m, c - 1)];
    return {
      q: steps(`Diberikan titik A(${n(x1)}, ${n(y1)}) dan B(${n(x2)}, ${n(y2)}).`, 'Persamaan garis yang melalui kedua titik tersebut adalah ....'),
      choices,
      exp: steps(`Gradien = ${fr(`${n(y2)} ${MIN} ${np(y1)}`, `${n(x2)} ${MIN} ${np(x1)}`)} = ${fr(n(y2 - y1), dx)} = ${n(m)}.`,
        `Substitusi titik A ke ${y} = ${n(m)}${x} + ${v('c')}: ${n(y1)} = ${n(m)} × ${np(x1)} + ${v('c')}, jadi ${v('c')} = ${n(c)}.`,
        `Persamaannya ${b(f(m, c))}.`),
    };
  }, { choice: true });

  add('func', 'alj', 1, 'Fungsi linear', (r) => {
    let a; do { a = r.int(-4, 5); } while (a === 0);
    const c = r.int(-9, 9), p = r.int(-2, 3), q2 = p + r.int(1, 4), t = q2 + r.int(1, 5), f = (z) => a * z + c;
    const fx = `${v('f')}(${x})`;
    return {
      q: steps(`Fungsi ${fx} = ${v('a')}${x} + ${v('b')} memenuhi ${v('f')}(${n(p)}) = ${n(f(p))} dan ${v('f')}(${n(q2)}) = ${n(f(q2))}.`, `Nilai ${v('f')}(${t}) adalah ....`),
      ans: f(t), wrong: [f(t) + a, f(t) - a, a * t, f(t + 1) + 1, -f(t)],
      exp: steps(`Dari ${n(p)} ke ${n(q2)} nilai ${x} naik ${q2 - p}, nilai fungsi berubah ${n(f(q2) - f(p))}. Jadi ${v('a')} = ${n(a)}.`,
        `${v('f')}(${n(p)}) = ${n(a)} × ${np(p)} + ${v('b')} = ${n(f(p))}, maka ${v('b')} = ${n(c)}.`, `${v('f')}(${t}) = ${n(a)} × ${t} + ${np(c)} = ${b(n(f(t)))}.`),
    };
  });

  add('quad', 'alj', 2, 'Akar persamaan kuadrat', (r) => {
    let p, q2; do { p = r.int(-6, 8); q2 = r.int(-6, 8); } while (!p || !q2 || p === q2);
    const s = p + q2, pr = p * q2, kind = r.bool();
    const eqn = `${x}${sup(2)} ${s === 0 ? '' : (s > 0 ? MIN + ' ' : '+ ') + (Math.abs(s) === 1 ? '' : Math.abs(s)) + x} ${pr > 0 ? '+ ' : MIN + ' '}${Math.abs(pr)} = 0`;
    const x1 = v('x') + '<sub>1</sub>', x2 = v('x') + '<sub>2</sub>';
    const ans = kind ? s * s - 2 * pr : s * s - 4 * pr;
    return {
      q: steps(`Akar-akar persamaan ${b(eqn)} adalah ${x1} dan ${x2}.`, `Nilai ${kind ? `${x1}${sup(2)} + ${x2}${sup(2)}` : `(${x1} ${MIN} ${x2})${sup(2)}`} adalah ....`),
      ans, wrong: [s * s, s * s + 2 * pr, s * s - pr, kind ? s * s - 4 * pr : s * s - 2 * pr, pr * pr].filter((z) => z >= 0),
      exp: steps(`Jumlah akar ${x1} + ${x2} = ${n(s)} dan hasil kali akar ${x1}${x2} = ${n(pr)}.`,
        kind ? `${x1}${sup(2)} + ${x2}${sup(2)} = (${x1} + ${x2})${sup(2)} ${MIN} 2${x1}${x2} = ${s * s} ${MIN} 2 × ${np(pr)} = ${b(ans)}.`
          : `(${x1} ${MIN} ${x2})${sup(2)} = (${x1} + ${x2})${sup(2)} ${MIN} 4${x1}${x2} = ${s * s} ${MIN} 4 × ${np(pr)} = ${b(ans)}.`,
        `(Akar-akarnya ${n(p)} dan ${n(q2)}.)`),
    };
  });

  add('age', 'alj', 1, 'Soal umur', (r) => {
    const c = r.int(6, 14), k = r.pick([3, 4, 5]), t = r.int(3, 8), S = (k + 1) * c + 2 * t;
    return {
      q: steps(`Umur ayah sekarang ${b(k + ' kali')} umur Dimas. ${b(t + ' tahun')} lagi, jumlah umur mereka menjadi ${b(S + ' tahun')}.`, 'Umur ayah sekarang adalah .... tahun.'),
      ans: k * c, wrong: [c, k * c + t, c + t, k * c - k, k * (c + 1)],
      exp: steps(`Misalkan umur Dimas sekarang ${x}, umur ayah ${k}${x}.`, `${t} tahun lagi: (${x} + ${t}) + (${k}${x} + ${t}) = ${S}, sehingga ${k + 1}${x} = ${S - 2 * t} dan ${x} = ${c}.`, `Umur ayah = ${k} × ${c} = ${b(k * c)} tahun.`),
    };
  });

  add('work', 'alj', 2, 'Kerja bersama', (r) => {
    const [n1, n2] = r.pick([['Pak Ali', 'Pak Bayu'], ['Rina', 'Sari'], ['Tukang A', 'Tukang B']]);
    const job = r.pick(['mengecat sebuah rumah', 'memasang pagar', 'merakit satu set meja']);
    if (r.bool()) {
      const [a, c] = r.pick([[3, 6], [4, 12], [6, 12], [10, 15], [12, 24], [20, 30], [10, 40], [15, 30], [20, 5], [24, 8], [18, 9], [28, 21], [30, 6]]);
      const ans = a * c / (a + c);
      return {
        q: steps(`${n1} dapat ${job} dalam ${b(a + ' hari')}, sedangkan ${n2} dapat menyelesaikan pekerjaan yang sama dalam ${b(c + ' hari')}.`, 'Jika mereka bekerja bersama, pekerjaan itu selesai dalam .... hari.'),
        ans, wrong: [(a + c) / 2, a + c, Math.abs(a - c), ans + 1, ans + 2].filter(Number.isInteger),
        exp: steps(`Dalam 1 hari ${n1} mengerjakan ${fr(1, a)} bagian dan ${n2} mengerjakan ${fr(1, c)} bagian.`, `Bersama: ${fr(1, a)} + ${fr(1, c)} = ${frh(a + c, a * c)} bagian per hari.`, `Waktu = 1 : ${frh(a + c, a * c)} = ${b(ans)} hari.`),
      };
    }
    let a, c, d;
    do { a = r.pick([6, 8, 10, 12, 15, 20]); c = r.pick([4, 6, 8, 9, 10, 12, 15, 18]); d = r.int(2, a - 2); } while ((c * (a - d)) % a || a === c);
    const ans = c * (a - d) / a;
    return {
      q: steps(`${n1} dapat ${job} sendirian dalam ${b(a + ' hari')}, sedangkan ${n2} dalam ${b(c + ' hari')}. ${n1} bekerja sendirian selama ${b(d + ' hari')}, lalu berhenti dan pekerjaan dilanjutkan oleh ${n2} sendirian.`,
        `${n2} menyelesaikan sisa pekerjaan dalam .... hari.`),
      ans, wrong: [c - d, a - d, c, ans + 1, ans + 2, d],
      exp: steps(`Selama ${d} hari ${n1} menyelesaikan ${frh(d, a)} pekerjaan, tersisa ${frh(a - d, a)}.`, `${n2} butuh ${c} hari untuk seluruh pekerjaan, jadi untuk sisanya: ${frh(a - d, a)} × ${c} = ${b(ans)} hari.`),
    };
  });

  add('avgspeed', 'alj', 2, 'Kecepatan rata-rata', (r) => {
    const [v1, v2] = r.pick([[40, 60], [30, 60], [20, 30], [60, 90], [45, 90], [12, 24], [10, 15], [24, 40], [36, 45]]);
    const ans = 2 * v1 * v2 / (v1 + v2), L = lcm(v1, v2);
    return {
      q: steps(`Sebuah kendaraan berangkat dari kota A ke kota B dengan kecepatan ${b(v1 + ' km/jam')}, lalu langsung kembali ke kota A melalui jalan yang sama dengan kecepatan ${b(v2 + ' km/jam')}.`, 'Kecepatan rata-rata seluruh perjalanan adalah .... km/jam.'),
      ans, wrong: [(v1 + v2) / 2, v1, v2, ans + 2, ans - 2].filter(Number.isInteger),
      exp: steps('Kecepatan rata-rata = jarak total : waktu total (bukan rata-rata dua kecepatan!).',
        `Misalkan jarak A–B = ${L} km. Waktu pergi ${L / v1} jam, waktu pulang ${L / v2} jam.`,
        `Kecepatan rata-rata = ${2 * L} : ${L / v1 + L / v2} = ${b(ans)} km/jam.`),
    };
  });

  add('meet', 'alj', 1, 'Berpapasan', (r) => {
    const v1 = r.int(4, 9) * 10, v2 = r.int(3, 8) * 10 + 5, t = r.int(2, 5), D = (v1 + v2) * t, askD = r.bool();
    return {
      q: steps(`Jarak kota P dan kota Q adalah ${b(D + ' km')}. Arya berangkat dari P menuju Q dengan kecepatan ${b(v1 + ' km/jam')}. Pada saat yang sama Bima berangkat dari Q menuju P dengan kecepatan ${b(v2 + ' km/jam')} melalui jalan yang sama.`,
        askD ? 'Mereka berpapasan pada jarak .... km dari kota P.' : 'Mereka berpapasan setelah .... jam.'),
      ans: askD ? v1 * t : t, wrong: askD ? [v2 * t, D / 2, v1 * (t + 1), v1 * (t - 1)].filter(Number.isInteger) : [t + 1, t - 1, t + 2, t * 2],
      exp: steps(`Karena saling mendekat, jarak mereka berkurang ${v1} + ${v2} = ${v1 + v2} km setiap jam.`, `Waktu berpapasan = ${D} : ${v1 + v2} = ${t} jam.`,
        askD ? `Dalam ${t} jam Arya menempuh ${v1} × ${t} = ${b(v1 * t)} km dari P.` : `Jadi mereka berpapasan setelah ${b(t)} jam.`),
    };
  });

  add('ineq', 'alj', 1, 'Pertidaksamaan', (r) => {
    const k = r.int(2, 4), c = r.int(1, 6) * r.pick([1, -1]), lo = r.int(-15, 5), hi = lo + r.int(9, 30);
    const sol = []; for (let z = -100; z <= 100; z++) { const val = k * z + c; if (val > lo && val <= hi) sol.push(z); }
    const ans = sol.length;
    return {
      q: steps(`Banyaknya bilangan bulat ${x} yang memenuhi pertidaksamaan berikut adalah ....`) + eq(`${n(lo)} &lt; ${lin(k, c)} \u2264 ${n(hi)}`),
      ans, wrong: [ans + 1, ans - 1, ans + 2, hi - lo],
      exp: steps(`Kurangi semua ruas dengan ${np(c)}: ${n(lo - c)} &lt; ${k}${x} \u2264 ${n(hi - c)}.`,
        `Bagi dengan ${k}: ${frh(lo - c, k)} &lt; ${x} \u2264 ${frh(hi - c, k)}.`,
        `Bilangan bulat yang memenuhi: ${n(sol[0])} sampai ${n(sol[sol.length - 1])}, banyaknya ${b(ans)}.`),
    };
  });

  add('seq', 'alj', 1, 'Pola barisan', (r) => {
    const kind = r.int(0, 3); let f, desc;
    if (kind === 0) { const c = r.int(-1, 4); f = (i) => i * i + c; desc = `Suku ke-${v('n')} adalah ${v('n')}${sup(2)} ${c < 0 ? MIN + ' ' + -c : '+ ' + c} (selisih antarsuku: 3, 5, 7, 9, …).`; }
    else if (kind === 1) { const c = r.int(0, 6); f = (i) => i * (i + 1) / 2 + c; desc = 'Selisih antarsuku bertambah satu setiap kali: 2, 3, 4, 5, ….'; }
    else if (kind === 2) { const c = r.int(-1, 3); f = (i) => 2 ** i + c; desc = 'Selisih antarsuku selalu dua kali lipat selisih sebelumnya: 2, 4, 8, 16, ….'; }
    else { const a0 = r.int(1, 4), a1 = r.int(2, 6); const m = [a0, a1]; for (let i = 2; i < 8; i++) m.push(m[i - 1] + m[i - 2]); f = (i) => m[i - 1]; desc = 'Setiap suku adalah jumlah dua suku sebelumnya.'; }
    const t = [1, 2, 3, 4, 5].map(f), ans = f(6);
    return {
      q: steps('Perhatikan barisan bilangan berikut.') + eq(t.join(', ') + ', \u2026') + steps('Bilangan berikutnya yang paling tepat untuk melanjutkan pola adalah ....'),
      ans, wrong: [ans + 1, ans - 1, ans + 2, t[4] + (t[4] - t[3]), ans - 2],
      exp: steps(desc, `Suku berikutnya adalah ${b(ans)}.`),
    };
  });

  add('seqsum', 'alj', 3, 'Jumlah barisan berpola', (r) => {
    const c = r.pick([-1, 1, 3]), k = r.int(8, 10), f = (i) => 2 ** i + c;
    const ans = 2 ** (k + 1) - 2 + c * k;
    return {
      q: steps('Perhatikan barisan bilangan berikut.') + eq([1, 2, 3, 4, 5, 6].map(f).join(', ') + ', \u2026') + steps(`Jika pola tersebut diteruskan, jumlah ${b(k)} suku pertama barisan itu adalah ....`),
      ans, wrong: [2 ** (k + 1) - 2, 2 ** (k + 1) + c * k, 2 ** k + c * k, ans - f(k)],
      exp: steps(`Suku ke-${v('n')} adalah 2${sup(v('n'))} ${c < 0 ? MIN + ' ' + -c : '+ ' + c}.`,
        `Jumlah 2${sup(1)} + 2${sup(2)} + \u22ef + 2${sup(k)} = 2${sup(k + 1)} ${MIN} 2 = ${2 ** (k + 1) - 2}.`,
        `Tambahkan ${k} × ${np(c)} = ${n(c * k)}: hasilnya ${b(ans)}.`),
    };
  });

  add('arith', 'alj', 1, 'Barisan aritmetika', (r) => {
    const a1 = r.int(-5, 15); let d; do { d = r.int(-4, 7); } while (!d);
    const m = r.int(2, 5), k = m + r.int(2, 5), t = k + r.int(3, 12), U = (i) => a1 + (i - 1) * d;
    return {
      q: steps(`Pada suatu barisan aritmetika, suku ke-${m} adalah ${b(n(U(m)))} dan suku ke-${k} adalah ${b(n(U(k)))}.`, `Suku ke-${t} barisan tersebut adalah ....`),
      ans: U(t), wrong: [U(t) + d, U(t) - d, U(t + 2), U(k) + t * d, d * t],
      exp: steps(`Dari suku ke-${m} ke suku ke-${k} ada ${k - m} langkah dengan selisih total ${n(U(k) - U(m))}, jadi beda = ${n(d)}.`,
        `Suku ke-${t} = suku ke-${k} + ${t - k} × ${np(d)} = ${n(U(k))} + ${np((t - k) * d)} = ${b(n(U(t)))}.`),
    };
  });

  add('msq', 'alj', 2, 'Banyak penyelesaian bulat', (r) => {
    const N = r.int(10, 200); let c = 0, mx = 0;
    for (let m = -50; m <= 50; m++) if (m * m < N) { c++; mx = Math.max(mx, m); }
    const m = v('m'), nn = v('n');
    return {
      q: steps(`Dua bilangan bulat ${m} dan ${nn} dengan ${nn} &gt; 0 memenuhi persamaan ${b(`${m}${sup(2)} + ${nn} = ${N}`)}.`, `Banyaknya nilai ${m} yang mungkin adalah ....`),
      ans: c, wrong: [c - 1, c + 1, mx, mx + 1, c + 2],
      exp: steps(`Karena ${nn} = ${N} ${MIN} ${m}${sup(2)} harus positif, maka ${m}${sup(2)} &lt; ${N}.`,
        `Nilai ${m} yang memenuhi: ${MIN}${mx}, …, ${MIN}1, 0, 1, …, ${mx} (karena ${mx}${sup(2)} = ${mx * mx} &lt; ${N} tetapi ${mx + 1}${sup(2)} = ${(mx + 1) ** 2} tidak).`,
        `Banyaknya 2 × ${mx} + 1 = ${b(c)}.`),
    };
  });

  add('expeq', 'alj', 2, 'Persamaan eksponen', (r) => {
    const p = r.pick([2, 3, 5]), X = r.int(2, 5), plus = r.bool();
    const K = plus ? (p + 1) * p ** X : (p * p - 1) * p ** X;
    return {
      q: steps('Perhatikan persamaan berikut.') + eq(plus ? `${p}${sup(x + ' + 1')} + ${p}${sup(x)} = ${rp(K)}` : `${p}${sup(x + ' + 2')} ${MIN} ${p}${sup(x)} = ${rp(K)}`) + steps(`Nilai ${x} adalah ....`),
      ans: X, wrong: [X + 1, X - 1, X + 2, X * 2],
      exp: steps(plus ? `${p}${sup(x + ' + 1')} + ${p}${sup(x)} = ${p}${sup(x)}(${p} + 1) = ${p + 1} × ${p}${sup(x)}.` : `${p}${sup(x + ' + 2')} ${MIN} ${p}${sup(x)} = ${p}${sup(x)}(${p * p} ${MIN} 1) = ${p * p - 1} × ${p}${sup(x)}.`,
        `${p}${sup(x)} = ${rp(K)} : ${plus ? p + 1 : p * p - 1} = ${p ** X} = ${p}${sup(X)}.`, `Jadi ${x} = ${b(X)}.`),
    };
  });

  add('op', 'alj', 1, 'Operasi baru', (r) => {
    const a = v('a'), c = v('b');
    const [def, f] = r.pick([
      [`${a}${c} + ${a} ${MIN} ${c}`, (p, q) => p * q + p - q], [`${a}${sup(2)} ${MIN} ${c}`, (p, q) => p * p - q],
      [`2${a} + 3${c}`, (p, q) => 2 * p + 3 * q], [`${a}${c} ${MIN} ${a} ${MIN} ${c}`, (p, q) => p * q - p - q], [`(${a} + ${c})(${a} ${MIN} ${c})`, (p, q) => (p + q) * (p - q)]]);
    const p = r.int(2, 6), q2 = r.int(1, 5), s = r.int(1, 6), in1 = f(p, q2), ans = f(in1, s);
    const st = ' \u2605 ';
    return {
      q: steps(`Operasi \u2605 didefinisikan sebagai ${b(`${a}${st}${c} = ${def}`)}.`, `Nilai dari (${p}${st}${q2})${st}${s} adalah ....`),
      ans, wrong: [f(p, f(q2, s)), in1, f(in1, s) + s, f(s, in1), ans + 1],
      exp: steps(`Hitung yang di dalam kurung dulu: ${p}${st}${q2} = ${n(in1)}.`, `Lalu ${np(in1)}${st}${s} = ${b(n(ans))}.`),
    };
  });

  add('coef', 'alj', 1, 'Koefisien penjabaran', (r) => {
    const a = r.int(2, 6), c = r.int(1, 7) * r.pick([1, -1]), askSum = r.bool();
    const [p, q2, s] = ['p', 'q', 'r'].map(v);
    return {
      q: steps(`Jika (${lin(a, c)})${sup(2)} = ${p}${x}${sup(2)} + ${q2}${x} + ${s} untuk semua nilai ${x}, maka nilai ${askSum ? `${p} + ${q2} + ${s}` : q2} adalah ....`),
      ans: askSum ? (a + c) ** 2 : 2 * a * c, wrong: askSum ? [a * a + c * c, (a - c) ** 2, 2 * a * c, a + c] : [a * c, -2 * a * c, a * a + c * c, 2 * a + 2 * c],
      exp: steps(`(${lin(a, c)})${sup(2)} = ${a * a}${x}${sup(2)} ${2 * a * c < 0 ? MIN : '+'} ${Math.abs(2 * a * c)}${x} + ${c * c}.`,
        askSum ? `${p} + ${q2} + ${s} = ${a * a} + ${np(2 * a * c)} + ${c * c} = ${b(n((a + c) ** 2))}. (Cara cepat: substitusi ${x} = 1, hasilnya (${a} + ${np(c)})${sup(2)}.)` : `Jadi ${q2} = 2 × ${a} × ${np(c)} = ${b(n(2 * a * c))}.`),
    };
  });

  add('equiv', 'alj', 1, 'Bentuk ekuivalen', (r) => {
    const k = r.int(4, 9), j = r.int(1, k - 2), m = v('m'), nn = v('n');
    const f = (p, q) => `${p}${m} ${MIN} ${q}${nn}`;
    return {
      q: steps('Manakah bentuk yang <b>ekuivalen</b> (selalu bernilai sama) dengan bentuk berikut?') + eq(`${k}(${m} ${MIN} ${nn}) ${MIN} ${j}(${nn} ${MIN} ${m})`),
      choices: [f(k + j, k + j), f(k - j, k - j), f(k + j, k - j), f(k - j, k + j)],
      exp: steps(`${MIN}${j}(${nn} ${MIN} ${m}) = ${MIN}${j}${nn} + ${j}${m} = ${j}(${m} ${MIN} ${nn}).`, `Jadi seluruhnya (${k} + ${j})(${m} ${MIN} ${nn}) = ${b(f(k + j, k + j))}.`),
    };
  }, { choice: true });

  add('nonneg', 'alj', 2, 'Tidak pernah negatif', (r) => {
    const X2 = x + sup(2), Y2 = y + sup(2);
    const [good, why] = r.pick([
      [`${X2} + 2${Y2} ${MIN} 2${x}${y}`, `(${x} ${MIN} ${y})${sup(2)} + ${Y2}`], [`${X2} + ${Y2} ${MIN} 2${x}${y}`, `(${x} ${MIN} ${y})${sup(2)}`],
      [`2${X2} + ${Y2} + 2${x}${y}`, `(${x} + ${y})${sup(2)} + ${X2}`], [`${X2} + 5${Y2} ${MIN} 4${x}${y}`, `(${x} ${MIN} 2${y})${sup(2)} + ${Y2}`]]);
    const bad = r.shuffle([`${X2} ${MIN} ${Y2}`, `${x}${y} + ${Y2}`, `${X2} + 2${x}${y}`, `${x}${sup(3)} + ${Y2}`, `${X2} + ${y}`]);
    return {
      q: steps(`Manakah dari bentuk berikut yang <b>tidak pernah negatif</b> untuk semua bilangan bulat ${x} dan ${y}?`),
      choices: [good, ...bad],
      exp: steps(`${good} = ${why}.`, 'Jumlah bilangan kuadrat tidak mungkin negatif.',
        `Pilihan lain bisa negatif, misalnya dengan mencoba ${x} = 1, ${y} = ${MIN}2 atau ${x} = ${MIN}3, ${y} = 1.`),
    };
  }, { choice: true });

  add('infsol', 'alj', 2, 'Tak hingga solusi', (r) => {
    const P = r.int(2, 9), Q = r.int(2, 9), a = v('a'), c = v('b');
    return {
      q: steps(`Persamaan ${b(`${a}${x} + ${P} = ${Q}${x} ${MIN} ${c}`)} memiliki lebih dari satu penyelesaian untuk ${x}.`, `Nilai ${a} ${MIN} ${c} adalah ....`),
      ans: Q + P, wrong: [Q - P, P - Q, Q * P, -(Q + P), 0],
      exp: steps('Persamaan linear punya lebih dari satu penyelesaian hanya jika kedua ruasnya identik.',
        `Koefisien ${x}: ${a} = ${Q}. Konstanta: ${P} = ${MIN}${c}, jadi ${c} = ${MIN}${P}.`, `${a} ${MIN} ${c} = ${Q} ${MIN} (${MIN}${P}) = ${b(Q + P)}.`),
    };
  });
})(typeof window !== 'undefined' ? window : globalThis);
