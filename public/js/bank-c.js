/* Bank soal EMC — bagian C: tambahan Statistika & Peluang dan Kombinatorika & Logika */
(function (root) {
  const B = root.EMC;
  const { gcd, comb, isPrime, rp, v, fr, sup, eq, b, steps, frh, svg, tx, ln, f1, MIN } = B.h;
  const add = B.add;
  const DEG = '\u00b0';
  const dot = (px, py) => `<circle cx="${f1(px)}" cy="${f1(py)}" r="3.5" class="dot"/>`;
  const sum = (a) => a.reduce((p, c) => p + c, 0);
  const fact = (k) => (k <= 1 ? 1 : k * fact(k - 1));
  const table = (h1, r1, h2, r2) => `<div class="qtab-wrap"><table class="qtab"><tr><th>${h1}</th>${r1.map((z) => `<td>${z}</td>`).join('')}</tr><tr><th>${h2}</th>${r2.map((z) => `<td>${z}</td>`).join('')}</tr></table></div>`;

  // ================= STATISTIKA & PELUANG =================
  add('meanmiss', 'stat', 1, 'Nilai yang belum diketahui', (r) => {
    const cnt = r.int(5, 7), nama = r.pick(['Dina', 'Fajar', 'Laras', 'Rizky']); let m, d, x;
    do { m = r.int(72, 86); d = Array.from({ length: cnt - 1 }, () => m + r.int(-12, 12)); x = cnt * m - sum(d); } while (x < 55 || x > 100 || x === m);
    return {
      q: steps(`Nilai ${b(cnt - 1)} ulangan matematika ${nama} adalah sebagai berikut.`) + eq(d.join(', ')) + steps(`Agar rata-rata nilai ${b(cnt)} ulangan menjadi ${b(m)}, nilai ulangan ke-${cnt} haruslah ....`),
      ans: x, wrong: [m, Math.round(sum(d) / (cnt - 1)), x + cnt, x - cnt, x + 1, x - 1, 2 * m - x].filter((z) => z > 0 && z <= 100),
      exp: steps(`Jumlah ${cnt} nilai yang diinginkan = ${cnt} × ${m} = ${cnt * m}.`, `Jumlah ${cnt - 1} nilai yang sudah ada = ${d.join(' + ')} = ${sum(d)}.`, `Nilai ulangan ke-${cnt} = ${cnt * m} ${MIN} ${sum(d)} = ${b(x)}.`),
    };
  });

  add('meanout', 'stat', 2, 'Rata-rata setelah satu keluar', (r) => {
    let N, m, d, up, m2, x;
    do { N = r.int(6, 12); m = r.int(24, 50); d = r.int(1, 3); up = r.bool(); m2 = up ? m + d : m - d; x = N * m - (N - 1) * m2; } while (x < 2);
    return {
      q: steps(`Rata-rata ${b(N)} bilangan adalah ${b(m)}. Setelah satu bilangan dikeluarkan, rata-rata ${N - 1} bilangan sisanya menjadi ${b(m2)}.`, 'Bilangan yang dikeluarkan adalah ....'),
      ans: x, wrong: [m, m2, N * d, x + d, x - d, up ? m - N * d : m + N * d, N * m - N * m2].filter((z) => z > 0),
      exp: steps(`Jumlah ${N} bilangan = ${N} × ${m} = ${N * m}.`, `Jumlah ${N - 1} bilangan sisanya = ${N - 1} × ${m2} = ${(N - 1) * m2}.`, `Bilangan yang dikeluarkan = ${N * m} ${MIN} ${(N - 1) * m2} = ${b(x)}.`),
    };
  });

  add('twoclass', 'stat', 2, 'Rata-rata dua kelompok', (r) => {
    let n1, n2, m1, m2, M;
    do { n1 = r.pick([12, 15, 16, 18, 20, 24, 25, 30]); n2 = r.pick([10, 12, 15, 18, 20, 24, 30]); m1 = r.int(60, 88); m2 = r.int(60, 88); M = (n1 * m1 + n2 * m2) / (n1 + n2); }
    while (n1 === n2 || Math.abs(m1 - m2) < 3 || !Number.isInteger(M));
    return {
      q: steps(`Kelas 8A berisi ${b(n1 + ' siswa')} dengan rata-rata nilai ${b(m1)}. Kelas 8B berisi ${b(n2 + ' siswa')} dengan rata-rata nilai ${b(m2)}.`, 'Rata-rata nilai seluruh siswa kedua kelas adalah ....'),
      ans: M, wrong: [Math.round((m1 + m2) / 2), Math.floor((m1 + m2) / 2), m1, m2, M + 1, M - 1],
      exp: steps(`Jumlah nilai 8A = ${n1} × ${m1} = ${rp(n1 * m1)}. Jumlah nilai 8B = ${n2} × ${m2} = ${rp(n2 * m2)}.`, `Jumlah seluruhnya = ${rp(n1 * m1 + n2 * m2)}, banyak siswa = ${n1 + n2}.`,
        `Rata-rata = ${rp(n1 * m1 + n2 * m2)} : ${n1 + n2} = ${b(M)}. (Bukan sekadar rata-rata ${m1} dan ${m2}, karena banyak siswanya berbeda.)`),
    };
  });

  add('freqtab', 'stat', 2, 'Tabel frekuensi', (r) => {
    const vals = [5, 6, 7, 8, 9], kind = r.int(0, 2); let f, N, S, mode;
    do {
      f = vals.map(() => r.int(1, 8)); N = sum(f); S = sum(vals.map((z, i) => z * f[i]));
      const mx = Math.max(...f); mode = f.filter((z) => z === mx).length === 1 ? vals[f.indexOf(mx)] : null;
    } while ((kind === 0 && S % N) || (kind === 1 && N % 2 === 0) || (kind === 2 && mode === null));
    const mid = (N + 1) / 2; let cum = 0, med = null; const cums = f.map((z) => (cum += z));
    for (let i = 0; i < 5 && med === null; i++) if (cums[i] >= mid) med = vals[i];
    const [nm, ans, why] = kind === 0 ? ['Rata-rata', S / N, [`Jumlah nilai = ${vals.map((z, i) => `${z}×${f[i]}`).join(' + ')} = ${S}.`, `Banyak siswa = ${f.join(' + ')} = ${N}.`, `Rata-rata = ${S} : ${N} = ${b(S / N)}.`]]
      : kind === 1 ? ['Median', med, [`Banyak siswa = ${N}, jadi median adalah data ke-${mid} setelah diurutkan.`, `Frekuensi kumulatif: ${vals.map((z, i) => `sampai nilai ${z} ada ${cums[i]}`).join(', ')}.`, `Data ke-${mid} bernilai ${b(med)}.`]]
        : ['Modus', mode, [`Modus adalah nilai dengan frekuensi terbesar.`, `Frekuensi terbesar adalah ${Math.max(...f)}, yaitu pada nilai ${b(mode)}.`]];
    return {
      q: steps('Hasil ulangan matematika sekelompok siswa disajikan dalam tabel berikut.') + table('Nilai', vals, 'Banyak siswa', f) + steps(`${nm} nilai ulangan tersebut adalah ....`),
      ans, wrong: [5, 6, 7, 8, 9, Math.max(...f)].filter((z) => z !== ans),
      exp: steps(...why),
    };
  });

  add('pie', 'stat', 2, 'Diagram lingkaran', (r) => {
    const names = r.shuffle(['Futsal', 'Basket', 'Renang', 'Catur', 'Voli', 'Tari']).slice(0, 4), N = r.pick([36, 40, 60, 72, 90, 120]), u = 360 / N, mn = Math.ceil(54 / u); let c;
    do { c = [0, 0, 0].map(() => r.int(mn, Math.floor(N / 3))); c.push(N - sum(c)); } while (c[3] < mn || new Set(c).size < 3);
    const ang = c.map((z) => z * u), hid = r.int(0, 3), fills = ['#dcf1ec', '#fde6dc', '#fdf1cf', '#e6e9f5'], cx = 140, cy = 108, R = 92;
    let o = '', a0 = -90;
    ang.forEach((a, i) => {
      const a1 = a0 + a, p = (t, rr) => [cx + rr * Math.cos((t * Math.PI) / 180), cy + rr * Math.sin((t * Math.PI) / 180)], [x0, y0] = p(a0, R), [x1, y1] = p(a1, R), [lx, ly] = p((a0 + a1) / 2, R * 0.62);
      o += `<path d="M${cx} ${cy} L${f1(x0)} ${f1(y0)} A${R} ${R} 0 ${a > 180 ? 1 : 0} 1 ${f1(x1)} ${f1(y1)} Z" class="ln" style="fill:${fills[i]}"/>`;
      o += tx(f1(lx), f1(ly - 3), names[i], 'lb xs') + tx(f1(lx), f1(ly + 13), i === hid ? '?' : a + DEG, i === hid ? 'lb q' : 'lb sm');
      a0 = a1;
    });
    const others = ang.filter((_, i) => i !== hid);
    return {
      q: steps(`Diagram lingkaran berikut menunjukkan kegiatan ekstrakurikuler pilihan ${b(N + ' siswa')}. Setiap siswa memilih tepat satu kegiatan.`, `Banyaknya siswa yang memilih ${b(names[hid])} adalah .... orang.`), fig: svg(280, 212, o),
      ans: c[hid], wrong: [...c, ang[hid], c[hid] + 2, c[hid] - 2, Math.round(N / 4)].filter((z) => z > 0 && z !== c[hid]),
      exp: steps(`Besar sudut ${names[hid]} = 360${DEG} ${MIN} (${others.map((z) => z + DEG).join(' + ')}) = 360${DEG} ${MIN} ${sum(others)}${DEG} = ${ang[hid]}${DEG}.`,
        `Banyak siswa = ${fr(ang[hid] + DEG, '360' + DEG)} × ${N} = ${b(c[hid])} orang.`),
    };
  });

  add('consec', 'stat', 1, 'Rata-rata bilangan berurutan', (r) => {
    const k = r.pick([5, 7, 9]), kind = r.int(0, 2), step = kind === 0 ? 1 : 2, big = r.bool();
    let m = r.int(20, 60); if (kind === 1 && m % 2) m++; if (kind === 2 && m % 2 === 0) m++;
    const half = (k - 1) / 2, ans = big ? m + step * half : m - step * half, jenis = ['bilangan bulat', 'bilangan genap', 'bilangan ganjil'][kind];
    return {
      q: steps(`Rata-rata ${b(k)} ${jenis} berurutan adalah ${b(m)}.`, `Bilangan ${big ? 'terbesar' : 'terkecil'} di antara bilangan-bilangan itu adalah ....`),
      ans, wrong: [big ? m + half : m - half, big ? m + step * (k - 1) : m - step * (k - 1), big ? m + k : m - k, m, ans + step, ans - step].filter((z) => z > 0),
      exp: steps(`Karena banyaknya ganjil (${k}) dan selisihnya tetap, rata-rata sama dengan bilangan yang di tengah, yaitu ${m}.`, `Di ${big ? 'atas' : 'bawah'} bilangan tengah ada ${half} bilangan, masing-masing berselisih ${step}.`,
        `Bilangan ${big ? 'terbesar' : 'terkecil'} = ${m} ${big ? '+' : MIN} ${half} × ${step} = ${b(ans)}.`),
    };
  });

  add('cards', 'stat', 1, 'Peluang kartu bernomor', (r) => {
    const N = r.pick([20, 24, 25, 30, 36, 40, 50]), kind = r.int(0, 2), a = r.int(3, 7), M = r.pick([24, 30, 36, 48, 60]), list = [];
    for (let i = 1; i <= N; i++) if (kind === 0 ? i % a === 0 : kind === 1 ? isPrime(i) : M % i === 0) list.push(i);
    const fav = list.length, what = kind === 0 ? `kelipatan ${a}` : kind === 1 ? 'bilangan prima' : `faktor dari ${M}`;
    return {
      q: steps(`Sebuah kotak berisi ${b(N + ' kartu')} bernomor 1 sampai ${N}. Satu kartu diambil secara acak.`, `Peluang terambil kartu bernomor ${b(what)} adalah ....`),
      choices: B.fracChoices(r, [fav, N], [[fav + 1, N], [fav - 1, N], [fav + 2, N], [N - fav, N], [1, kind === 0 ? a + 1 : 4], [1, 2], [2, 3]]),
      exp: steps(`Bilangan 1 sampai ${N} yang merupakan ${what}: ${list.join(', ')} — ada ${fav}.`, `Peluang = ${gcd(fav, N) > 1 ? fr(fav, N) + ' = ' : ''}${b(frh(fav, N))}.`),
    };
  }, { choice: true });

  add('twodraw', 'stat', 3, 'Peluang dua pengambilan', (r) => {
    const R = r.int(3, 6), Q = r.int(2, 6), T = R + Q, kind = r.int(0, 2), tot = comb(T, 2);
    const fav = kind === 0 ? comb(R, 2) : kind === 1 ? R * Q : comb(R, 2) + comb(Q, 2);
    const txt = ['keduanya berwarna merah', 'keduanya berbeda warna', 'keduanya berwarna sama'][kind];
    return {
      q: steps(`Sebuah kantong berisi ${b(R + ' kelereng merah')} dan ${b(Q + ' kelereng biru')}. Dua kelereng diambil sekaligus secara acak.`, `Peluang ${b(txt)} adalah ....`),
      choices: B.fracChoices(r, [fav, tot], [[R * R, T * T], [R, T], [R * Q, T * T], [tot - fav, tot], [fav + 1, tot], [fav - 1, tot], [1, 2], [1, 3], [2, 5], [comb(Q, 2), tot]]),
      exp: steps(`Banyak cara mengambil 2 dari ${T} kelereng = ${fr(`${T} × ${T - 1}`, 2)} = ${tot}.`,
        kind === 0 ? `Banyak cara mengambil 2 merah dari ${R} = ${fr(`${R} × ${R - 1}`, 2)} = ${fav}.` : kind === 1 ? `Satu merah dan satu biru: ${R} × ${Q} = ${fav} cara.` : `Dua merah: ${comb(R, 2)} cara. Dua biru: ${comb(Q, 2)} cara. Jumlahnya ${fav} cara.`,
        `Peluang = ${gcd(fav, tot) > 1 ? fr(fav, tot) + ' = ' : ''}${b(frh(fav, tot))}.`),
    };
  }, { choice: true });

  add('expfreq', 'stat', 1, 'Frekuensi harapan', (r) => {
    const N = r.pick([60, 90, 120, 150, 180, 240, 300]), [what, list] = r.pick([['bilangan prima', [2, 3, 5]], ['faktor dari 6', [1, 2, 3, 6]], ['lebih dari 4', [5, 6]], ['kelipatan 3', [3, 6]], ['kurang dari 6', [1, 2, 3, 4, 5]], ['bilangan komposit', [4, 6]]]);
    const f = list.length, ans = (N * f) / 6;
    return {
      q: steps(`Sebuah dadu dilempar sebanyak ${b(N + ' kali')}.`, `Frekuensi harapan muncul mata dadu ${b(what)} adalah .... kali.`),
      ans, wrong: [N / 6, N / 2, (N * (6 - f)) / 6, ans + 10, ans - 10, N / 3, (N * 2) / 3].filter((z) => z > 0),
      exp: steps(`Mata dadu ${what}: ${list.join(', ')} — ada ${f} dari 6.`, `Peluangnya ${fr(f, 6)}${gcd(f, 6) > 1 ? ' = ' + frh(f, 6) : ''}.`, `Frekuensi harapan = ${frh(f, 6)} × ${N} = ${b(ans)} kali.`),
    };
  });

  add('linechart', 'stat', 1, 'Diagram garis', (r) => {
    const lab = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'], kind = r.int(0, 2); let d, inc;
    do { d = lab.map(() => 10 * r.int(2, 9)); inc = d.slice(1).map((z, i) => z - d[i]); } while (inc.some((z) => z === 0) || Math.max(...inc) < 20 || Math.min(...inc) > -10);
    const X = (i) => 70 + i * 42, Y = (val) => 170 - val * 1.5;
    let o = ln(50, 15, 50, 170) + ln(50, 170, 296, 170);
    for (let g = 10; g <= 100; g += 10) o += ln(50, Y(g), 296, Y(g), 'grid') + (g % 20 ? '' : tx(44, Y(g) + 4, g, 'lb xs', 'end'));
    d.forEach((z, i) => { if (i) o += ln(X(i - 1), Y(d[i - 1]), X(i), Y(z)); o += tx(X(i), 188, lab[i], 'lb xs'); });
    d.forEach((z, i) => (o += dot(X(i), Y(z))));
    const mxi = inc.indexOf(Math.max(...inc)), mx = Math.max(...d), mn = Math.min(...d);
    const ans = kind === 0 ? inc[mxi] : kind === 1 ? sum(d) : mx - mn;
    return {
      q: steps('Diagram garis berikut menunjukkan banyaknya sepeda yang terjual di sebuah toko selama enam bulan.', kind === 0 ? 'Kenaikan penjualan terbesar dari satu bulan ke bulan berikutnya adalah .... unit.' : kind === 1 ? 'Jumlah sepeda yang terjual selama enam bulan adalah .... unit.' : 'Selisih penjualan tertinggi dan terendah adalah .... unit.'), fig: svg(306, 196, o),
      ans, wrong: [inc[mxi], mx - mn, mx, mn, -Math.min(...inc), ans + 10, ans - 10, sum(d)].filter((z) => z > 0),
      exp: steps(`Data dari diagram: ${lab.map((l, i) => `${l} = ${d[i]}`).join(', ')}.`,
        kind === 0 ? `Perubahan tiap bulan: ${inc.map((z) => (z > 0 ? '+' + z : MIN + -z)).join(', ')}. Kenaikan terbesar terjadi dari ${lab[mxi]} ke ${lab[mxi + 1]}, yaitu ${b(ans)} unit.`
          : kind === 1 ? `Jumlah = ${d.join(' + ')} = ${b(ans)} unit.` : `Tertinggi ${mx}, terendah ${mn}. Selisih = ${mx} ${MIN} ${mn} = ${b(ans)} unit.`),
    };
  });

  add('boysgirls', 'stat', 3, 'Rata-rata putra dan putri', (r) => {
    let d1, d2, t; do { d1 = r.int(1, 4); d2 = r.int(1, 4); t = r.int(3, 8); } while (d1 === d2 || (d1 + d2) * t > 42);
    const M = r.int(66, 80), m1 = M - d1, m2 = M + d2, N = (d1 + d2) * t, girls = d1 * t, askG = r.bool(), ans = askG ? girls : N - girls;
    return {
      q: steps(`Sebuah kelas berisi ${b(N + ' siswa')}. Rata-rata nilai siswa putra adalah ${b(m1)}, rata-rata nilai siswa putri adalah ${b(m2)}, dan rata-rata nilai seluruh kelas adalah ${b(M)}.`, `Banyaknya siswa ${askG ? 'putri' : 'putra'} di kelas itu adalah .... orang.`),
      ans, wrong: [N - ans, N / 2, ans + 1, ans - 1, ans + 2, d1 + d2, t].filter((z) => z > 0 && z < N && Number.isInteger(z)),
      exp: steps(`Setiap putra kurang ${M} ${MIN} ${m1} = ${d1} dari rata-rata kelas; setiap putri lebih ${m2} ${MIN} ${M} = ${d2}.`, `Agar seimbang: ${d1} × (banyak putra) = ${d2} × (banyak putri), sehingga putra : putri = ${d2} : ${d1}.`,
        `Satu bagian = ${N} : ${d1 + d2} = ${t}. Putra = ${d2 * t}, putri = ${d1 * t}. Jadi banyak siswa ${askG ? 'putri' : 'putra'} adalah ${b(ans)} orang.`),
    };
  });

  // ================= KOMBINATORIKA & LOGIKA =================
  add('letters', 'komb', 2, 'Menyusun huruf', (r) => {
    const w = r.pick(['BUKU', 'KAKAK', 'RUMAH', 'PANDA', 'KATAK', 'MALAM', 'ANGKA', 'SISWA', 'TELITI', 'SARANA', 'CACAH', 'RATA', 'BOLA', 'MAMA', 'LOGIKA', 'SEPEDA']);
    const f = {}; for (const ch of w) f[ch] = (f[ch] || 0) + 1;
    const rep = Object.keys(f).filter((k) => f[k] > 1), L = w.length, den = rep.reduce((p, k) => p * fact(f[k]), 1), ans = fact(L) / den;
    return {
      q: steps(`Banyaknya susunan huruf berbeda yang dapat dibuat dari semua huruf pada kata ${b(w)} adalah ....`),
      ans, wrong: [fact(L), fact(L) / 2, ans * 2, ans / 2, fact(L - 1), ans + L, L * L].filter((z) => z > 0 && Number.isInteger(z)),
      exp: rep.length ? steps(`Kata ${w} terdiri dari ${L} huruf. Jika semua huruf berbeda, banyak susunannya ${L}! = ${rp(fact(L))}.`, `Huruf yang sama: ${rep.map((k) => `${k} muncul ${f[k]} kali`).join(', ')}. Menukar huruf yang sama tidak menghasilkan susunan baru, jadi dibagi ${rep.map((k) => f[k] + '!').join(' × ')} = ${den}.`, `Banyak susunan = ${rp(fact(L))} : ${den} = ${b(rp(ans))}.`)
        : steps(`Kata ${w} terdiri dari ${L} huruf yang semuanya berbeda.`, `Banyak susunan = ${L}! = ${Array.from({ length: L }, (_, i) => L - i).join(' × ')} = ${b(rp(ans))}.`),
    };
  });

  add('seats', 'komb', 2, 'Duduk berjajar', (r) => {
    const m = r.int(4, 6), adj = r.bool(), [p, q] = r.pick([['Andi', 'Budi'], ['Sinta', 'Tika'], ['Ayah', 'Ibu']]), tog = 2 * fact(m - 1), ans = adj ? tog : fact(m) - tog;
    return {
      q: steps(`${b(m + ' orang')} akan duduk berjajar pada ${m} kursi dalam satu baris. Dua di antaranya, ${p} dan ${q}, ${b(adj ? 'harus duduk bersebelahan' : 'tidak boleh duduk bersebelahan')}.`, 'Banyaknya susunan duduk yang mungkin adalah ....'),
      ans, wrong: [fact(m), fact(m - 1), adj ? fact(m) - tog : tog, fact(m) / 2, ans + m, 2 * fact(m - 2)].filter((z) => z > 0),
      exp: adj ? steps(`Anggap ${p} dan ${q} sebagai satu kesatuan, sehingga ada ${m - 1} "benda" yang disusun: ${m - 1}! = ${fact(m - 1)} cara.`, `${p} dan ${q} dapat bertukar tempat: 2 cara.`, `Banyak susunan = ${fact(m - 1)} × 2 = ${b(ans)}.`)
        : steps(`Seluruh susunan tanpa syarat: ${m}! = ${fact(m)}.`, `Susunan dengan ${p} dan ${q} bersebelahan: ${m - 1}! × 2 = ${tog}.`, `Yang tidak bersebelahan = ${fact(m)} ${MIN} ${tog} = ${b(ans)}.`),
    };
  });

  add('committee', 'komb', 2, 'Memilih panitia', (r) => {
    let p, q, a, c; do { p = r.int(4, 7); q = r.int(4, 7); a = r.int(1, 3); c = r.int(1, 3); } while (a + c < 3);
    const ca = comb(p, a), cc = comb(q, c), ans = ca * cc;
    return {
      q: steps(`Dari ${b(p + ' siswa putra')} dan ${b(q + ' siswa putri')} akan dipilih panitia yang terdiri dari ${b(a + ' putra')} dan ${b(c + ' putri')}.`, 'Banyaknya susunan panitia yang mungkin adalah ....'),
      ans, wrong: [ca + cc, comb(p + q, a + c), p * q, ans * 2, ans + p, ca * q, p * cc],
      exp: steps(`Memilih ${a} dari ${p} putra: C(${p}, ${a}) = ${ca} cara.`, `Memilih ${c} dari ${q} putri: C(${q}, ${c}) = ${cc} cara.`, `Kedua pilihan dilakukan bersama, jadi dikalikan: ${ca} × ${cc} = ${b(ans)}.`),
    };
  });

  add('routes', 'komb', 2, 'Banyak rute perjalanan', (r) => {
    const p = r.int(2, 5), q = r.int(2, 5), kind = r.int(0, 2), d = r.int(1, 3);
    const intro = `Dari kota A ke kota B terdapat ${b(p + ' jalan')}, dan dari kota B ke kota C terdapat ${b(q + ' jalan')}.`;
    if (kind === 0) return {
      q: steps(intro + ` Selain itu terdapat ${b(d + ' jalan')} langsung dari A ke C tanpa melewati B.`, 'Banyaknya cara pergi dari A ke C adalah ....'),
      ans: p * q + d, wrong: [p * q, p + q + d, p * q * d, (p + q) * d, p * q + d + 1, p + q],
      exp: steps(`Lewat B: ${p} × ${q} = ${p * q} cara.`, `Jalan langsung: ${d} cara.`, `Seluruhnya ${p * q} + ${d} = ${b(p * q + d)} cara.`),
    };
    const ans = kind === 1 ? p * q * q * p : p * q * (q - 1) * (p - 1);
    return {
      q: steps(intro, `Seseorang pergi dari A ke C melalui B, lalu pulang dari C ke A melalui B${kind === 2 ? ' ' + b('tanpa melewati jalan yang sama dua kali') : ''}. Banyaknya cara perjalanan pergi-pulang itu adalah ....`),
      ans, wrong: [p * q, 2 * p * q, kind === 1 ? p * q * (q - 1) * (p - 1) : p * q * q * p, 2 * (p + q), ans + p * q, p * q * (p + q)].filter((z) => z > 0),
      exp: kind === 1 ? steps(`Pergi: ${p} × ${q} = ${p * q} cara. Pulang: ${q} × ${p} = ${p * q} cara.`, `Pergi-pulang: ${p * q} × ${p * q} = ${b(ans)} cara.`)
        : steps(`Pergi: ${p} × ${q} = ${p * q} cara.`, `Pulang dari C ke B tersisa ${q - 1} jalan, dari B ke A tersisa ${p - 1} jalan: ${q - 1} × ${p - 1} = ${(q - 1) * (p - 1)} cara.`, `Pergi-pulang: ${p * q} × ${(q - 1) * (p - 1)} = ${b(ans)} cara.`),
    };
  });

  add('diagonals', 'komb', 1, 'Diagonal segi banyak', (r) => {
    const m = r.int(6, 20), D = (m * (m - 3)) / 2, inv = r.bool();
    return inv ? {
      q: steps(`Sebuah segi banyak cembung memiliki ${b(D + ' diagonal')}.`, 'Banyaknya sisi segi banyak tersebut adalah ....'),
      ans: m, wrong: [m - 1, m + 1, m + 2, m - 2, m + 3],
      exp: steps(`Segi-${v('n')} memiliki ${fr(`${v('n')}(${v('n')} ${MIN} 3)`, 2)} diagonal.`, `${v('n')}(${v('n')} ${MIN} 3) = ${2 * D} = ${m} × ${m - 3}.`, `Jadi segi banyak itu memiliki ${b(m)} sisi.`),
    } : {
      q: steps(`Banyaknya diagonal pada segi-${b(m)} cembung adalah ....`),
      ans: D, wrong: [(m * (m - 1)) / 2, m * (m - 3), D + m, D - m, m * 2, (m * (m - 2)) / 2].filter((z) => z > 0 && Number.isInteger(z)),
      exp: steps(`Dari setiap titik sudut dapat ditarik diagonal ke ${m} ${MIN} 3 = ${m - 3} titik lain (bukan ke dirinya sendiri dan dua tetangganya).`, `${m} × ${m - 3} = ${m * (m - 3)}, tetapi setiap diagonal terhitung dua kali.`, `Banyak diagonal = ${m * (m - 3)} : 2 = ${b(D)}.`),
    };
  });

  add('rectcount', 'komb', 2, 'Menghitung persegi panjang', (r) => {
    let w, h; do { w = r.int(2, 5); h = r.int(1, 3); } while (w <= h || w * h < 4);
    const sqr = r.bool() && h >= 2, s = Math.min(44, 220 / w), X = (t) => f1(30 + t * s), Y = (t) => f1(20 + t * s); let o = '';
    for (let i = 0; i <= w; i++) o += ln(X(i), Y(0), X(i), Y(h)); for (let j = 0; j <= h; j++) o += ln(X(0), Y(j), X(w), Y(j));
    const rect = comb(w + 1, 2) * comb(h + 1, 2), parts = []; for (let k = 1; k <= h; k++) parts.push((w - k + 1) * (h - k + 1));
    const ans = sqr ? sum(parts) : rect;
    return {
      q: steps(`Gambar berikut tersusun dari ${w * h} persegi kecil yang sama besar.`, sqr ? `Banyaknya ${b('persegi')} (berukuran apa pun) pada gambar tersebut adalah ....` : `Banyaknya ${b('persegi panjang')} (berukuran apa pun, termasuk persegi) pada gambar tersebut adalah ....`), fig: svg(f1(60 + w * s), f1(40 + h * s), o),
      ans, wrong: [w * h, sqr ? rect : sum(parts), (w + 1) * (h + 1), ans + w, ans - 1, ans + 1, 2 * w * h].filter((z) => z > 0),
      exp: sqr ? steps(...parts.map((z, i) => `Persegi berukuran ${i + 1}×${i + 1}: ${w - i} × ${h - i} = ${z}.`), `Jumlahnya ${parts.join(' + ')} = ${b(ans)}.`)
        : steps(`Setiap persegi panjang ditentukan oleh 2 garis tegak dan 2 garis mendatar.`, `Garis tegak ada ${w + 1}: C(${w + 1}, 2) = ${comb(w + 1, 2)} cara. Garis mendatar ada ${h + 1}: C(${h + 1}, 2) = ${comb(h + 1, 2)} cara.`, `Banyak persegi panjang = ${comb(w + 1, 2)} × ${comb(h + 1, 2)} = ${b(ans)}.`),
    };
  });

  add('digitsumcnt', 'komb', 2, 'Bilangan dengan jumlah angka tertentu', (r) => {
    const S = r.int(3, 9); let cnt = 0; for (let i = 100; i <= 999; i++) if (Math.floor(i / 100) + (Math.floor(i / 10) % 10) + (i % 10) === S) cnt++;
    const terms = Array.from({ length: S }, (_, i) => S - i);
    return {
      q: steps(`Banyaknya bilangan tiga angka yang jumlah angka-angkanya sama dengan ${b(S)} adalah ....`),
      ans: cnt, wrong: [comb(S + 2, 2), comb(S - 1, 2), cnt - 1, cnt + 1, cnt + S, S * 3].filter((z) => z > 0),
      exp: steps(`Misalkan angka ratusannya ${v('a')} (paling kecil 1). Maka angka puluhan + angka satuan = ${S} ${MIN} ${v('a')}, yang dapat dipenuhi dengan ${S} ${MIN} ${v('a')} + 1 cara.`,
        `Untuk ${v('a')} = 1, 2, …, ${S} banyak caranya ${terms.join(', ')}.`, `Jumlahnya ${terms.join(' + ')} = ${b(cnt)}.`),
    };
  });

  add('incexc', 'komb', 2, 'Habis dibagi a atau b', (r) => {
    const N = r.pick([100, 120, 150, 200, 250, 300]), [a, c] = r.pick([[2, 3], [3, 5], [2, 5], [4, 6], [3, 4], [2, 7], [6, 9], [3, 7]]), l = (a * c) / gcd(a, c), neg = r.bool();
    const na = Math.floor(N / a), nc = Math.floor(N / c), nl = Math.floor(N / l), either = na + nc - nl, ans = neg ? N - either : either;
    return {
      q: steps(`Banyaknya bilangan asli dari 1 sampai ${b(N)} yang ${b(neg ? `tidak habis dibagi ${a} maupun ${c}` : `habis dibagi ${a} atau ${c}`)} adalah ....`),
      ans, wrong: [na + nc, neg ? either : N - either, N - na - nc, nl, ans + nl, ans - 1, ans + 1].filter((z) => z > 0),
      exp: steps(`Habis dibagi ${a}: ${N} : ${a} → ${na} bilangan. Habis dibagi ${c}: ${N} : ${c} → ${nc} bilangan.`, `Yang habis dibagi keduanya (kelipatan ${l}) terhitung dua kali: ${nl} bilangan.`,
        `Habis dibagi ${a} atau ${c} = ${na} + ${nc} ${MIN} ${nl} = ${neg ? either : b(either)}.`, ...(neg ? [`Yang tidak habis dibagi keduanya = ${N} ${MIN} ${either} = ${b(ans)}.`] : [])),
    };
  });

  add('keys', 'komb', 2, 'Kunci dan gembok', (r) => {
    const m = r.int(4, 12), ans = (m * (m - 1)) / 2;
    return {
      q: steps(`Terdapat ${b(m + ' gembok')} dan ${b(m + ' kunci')} yang tercampur. Setiap kunci hanya dapat membuka tepat satu gembok.`, `Banyaknya percobaan ${b('paling banyak')} yang diperlukan agar pasangan semua kunci dan gembok ${b('pasti')} diketahui adalah ....`),
      ans, wrong: [m * m, (m * (m + 1)) / 2, m * (m - 1), 2 * m, ans + 1, ans - 1, m],
      exp: steps(`Ambil kunci pertama dan coba pada gembok satu per satu. Dalam keadaan paling sial, ${m - 1} percobaan gagal — maka gembok terakhir pasti pasangannya tanpa perlu dicoba. Jadi paling banyak ${m - 1} percobaan.`,
        `Kunci kedua paling banyak ${m - 2} percobaan, dan seterusnya sampai kunci terakhir yang tidak perlu dicoba.`, `Jumlahnya ${m - 1} + ${m - 2} + … + 1 = ${fr(`${m} × ${m - 1}`, 2)} = ${b(ans)}.`),
    };
  });

  add('stairs', 'komb', 3, 'Menaiki tangga', (r) => {
    const m = r.int(5, 11), f = [1, 2]; for (let i = 2; i < m; i++) f.push(f[i - 1] + f[i - 2]);
    const ans = f[m - 1];
    return {
      q: steps(`Sebuah tangga memiliki ${b(m + ' anak tangga')}. Setiap kali melangkah, Raka naik ${b('1 atau 2')} anak tangga.`, `Banyaknya cara berbeda Raka menaiki tangga itu sampai ke anak tangga teratas adalah ....`),
      ans, wrong: [2 ** (m - 1), f[m - 2], ans + f[m - 2], m * 2, ans - 1, ans + 1, (m * (m - 1)) / 2].filter((z) => z > 0),
      exp: steps(`Untuk mencapai anak tangga ke-${v('n')}, langkah terakhir berasal dari anak tangga ke-(${v('n')} ${MIN} 1) atau ke-(${v('n')} ${MIN} 2). Jadi banyak cara = jumlah banyak cara dua anak tangga sebelumnya.`,
        `Anak tangga ke-1: 1 cara, ke-2: 2 cara. Selanjutnya: ${f.join(', ')}.`, `Banyak cara mencapai anak tangga ke-${m} adalah ${b(ans)}.`),
    };
  });

  add('twolines', 'komb', 2, 'Segitiga dari titik pada dua garis', (r) => {
    let m, k; do { m = r.int(3, 6); k = r.int(2, 5); } while (m === k);
    let o = ln(20, 50, 280, 50) + ln(20, 130, 280, 130);
    for (let i = 0; i < m; i++) o += dot(40 + (220 * i) / (m - 1), 50);
    for (let i = 0; i < k; i++) o += dot(60 + (180 * i) / Math.max(1, k - 1), 130);
    const t1 = comb(m, 2) * k, t2 = comb(k, 2) * m, ans = t1 + t2;
    return {
      q: steps(`Pada gambar berikut terdapat dua garis sejajar. Pada garis atas terdapat ${b(m + ' titik')} dan pada garis bawah terdapat ${b(k + ' titik')}.`, 'Banyaknya segitiga yang titik-titik sudutnya dipilih dari titik-titik tersebut adalah ....'), fig: svg(300, 180, o),
      ans, wrong: [comb(m + k, 3), m * k, t1, t2, ans + m, comb(m, 2) * comb(k, 2), ans - k].filter((z) => z > 0),
      exp: steps('Tiga titik yang segaris tidak membentuk segitiga, jadi harus diambil 2 titik dari satu garis dan 1 titik dari garis lainnya.',
        `2 titik dari garis atas dan 1 dari bawah: C(${m}, 2) × ${k} = ${comb(m, 2)} × ${k} = ${t1}.`, `2 titik dari garis bawah dan 1 dari atas: C(${k}, 2) × ${m} = ${comb(k, 2)} × ${m} = ${t2}.`, `Jumlahnya ${t1} + ${t2} = ${b(ans)}.`),
    };
  });

  add('knockout', 'komb', 2, 'Turnamen sistem gugur', (r) => {
    let N; do { N = r.int(17, 130); } while ((N & (N - 1)) === 0);
    return {
      q: steps(`Sebuah turnamen bulu tangkis diikuti ${b(N + ' pemain')} dengan ${b('sistem gugur')}: pemain yang kalah langsung tersingkir dan tidak ada pertandingan yang berakhir seri. Bila jumlah pemain pada suatu babak ganjil, satu pemain langsung lolos ke babak berikutnya.`, 'Banyaknya pertandingan sampai diperoleh satu juara adalah ....'),
      ans: N - 1, wrong: [N, Math.floor(N / 2), N - 2, N + 1, 2 * N, Math.ceil(N / 2)],
      exp: steps('Setiap pertandingan menyingkirkan tepat satu pemain.', `Agar tersisa satu juara, ${N} ${MIN} 1 = ${N - 1} pemain harus tersingkir.`, `Jadi diperlukan ${b(N - 1)} pertandingan, bagaimanapun susunan babaknya.`),
    };
  });
})(typeof window !== 'undefined' ? window : globalThis);
