/* Halaman latihan anak: beranda (streak), kuis dengan pencatat waktu, hasil + pembahasan. */
(function () {
  const E = window.EMC, U = E.util, S = U.store;
  const app = document.getElementById('app');
  const K = { cache: 'emc.state', outbox: 'emc.outbox', current: 'emc.current', recent: 'emc.recent', last: 'emc.last' };
  const state = { config: Object.assign({}, U.DEFAULT_CONFIG), sessions: [], online: false };
  let cur = null, tickId = null, mark = null, lastSave = 0;

  const FLAME = '<svg viewBox="0 0 48 48"><path d="M24 4c2 8-8 12-8 22a8 8 0 0 0 3 6c-1-5 2-8 5-11 1 5 6 7 6 13a8 8 0 0 0 4-7c4 4 4 17-10 17S8 34 12 24C15 16 23 13 24 4z" fill="#e4572e"/><path d="M24 44c-5 0-8-3-8-7 0-5 5-7 7-12 3 4 9 7 9 12 0 4-3 7-8 7z" fill="#f2b233"/></svg>';

  const summary = (s) => ({ id: s.id, day: s.day, startedAt: s.startedAt, finishedAt: s.finishedAt, durationMs: s.durationMs, nPG: s.nPG, pgCorrect: s.pgCorrect, nIsian: s.nIsian, isianCorrect: s.isianCorrect, score: s.score, plus: s.plus, label: s.label });

  // ---------- data ----------
  function mergeOutbox() {
    const ids = new Set(state.sessions.map((s) => s.id));
    for (const s of S.get(K.outbox, [])) if (!ids.has(s.id)) state.sessions.push(summary(s));
    state.sessions.sort((a, b) => b.finishedAt - a.finishedAt);
  }
  async function load() {
    const cached = S.get(K.cache, null);
    if (cached) { state.config = Object.assign({}, U.DEFAULT_CONFIG, cached.config); state.sessions = cached.sessions || []; }
    try {
      const d = await U.api('/api/state');
      state.config = Object.assign({}, U.DEFAULT_CONFIG, d.config); state.sessions = d.sessions || []; state.online = true;
      S.set(K.cache, { config: state.config, sessions: state.sessions });
    } catch (e) { state.online = false; }
    mergeOutbox();
  }
  async function sync() {
    let out = S.get(K.outbox, []), sent = 0;
    for (const s of out.slice()) {
      try { await U.api('/api/sessions', { method: 'POST', body: s }); out = out.filter((x) => x.id !== s.id); S.set(K.outbox, out); sent++; }
      catch (e) { break; }
    }
    return sent;
  }
  const pending = () => S.get(K.outbox, []).length;

  // ---------- beranda ----------
  function home() {
    if (E.scratch) E.scratch.hide();
    stopTick();
    const c = state.config, st = U.streak(state.sessions, c.dailyTarget), today = U.dayKey();
    const name = c.childName ? U.esc(c.childName) : '';
    const best = state.sessions.slice().sort((a, b) => b.score - a.score || b.plus - a.plus)[0];
    let line;
    if (st.doneToday) line = 'Streak hari ini sudah aman. Mau tambah satu set lagi?';
    else if (c.dailyTarget > 1 && st.todayCount) line = 'Sudah ' + st.todayCount + ' dari ' + c.dailyTarget + ' set hari ini. Ayo lanjutkan!';
    else if (st.current > 0) line = 'Kerjakan ' + (c.dailyTarget > 1 ? c.dailyTarget + ' set' : 'satu set') + ' hari ini supaya streak tidak putus.';
    else line = 'Mulai streak barumu hari ini!';
    let week = '';
    for (let i = 6; i >= 0; i--) {
      const k = U.addDays(today, -i), cnt = st.perDay[k] || 0, done = cnt >= c.dailyTarget;
      week += '<div class="' + (done ? 'done ' : '') + (i === 0 ? 'today' : '') + '"><i>' + (done ? '✓' : cnt || '·') + '</i>' + U.dow(k) + '</div>';
    }
    const hist = state.sessions.slice(0, 15).map((s) =>
      '<li data-id="' + s.id + '"><span class="sc">' + U.labelHtml(s.label) + '</span><span><div class="d">' + U.fmtDay(s.day) + '</div><div class="m">pukul ' + U.fmtClock(s.finishedAt) + ' · ' + U.fmtDur(s.durationMs) + ' · PG ' + s.pgCorrect + '/' + s.nPG + ' · Isian ' + s.isianCorrect + '/' + s.nIsian + '</div></span><span class="go">›</span></li>').join('');
    app.innerHTML =
      '<div class="top"><div class="logo">EMC</div><div><h1>Latihan EMC</h1><div class="sub">' + (name ? 'Halo, ' + name + '! ' : '') + 'Simulasi kompetisi matematika</div></div><span class="sp"></span>' +
      (pending() ? '<span class="sync" title="Akan dikirim otomatis saat tersambung">' + pending() + ' set belum terkirim</span>' : !state.online ? '<span class="sync">mode luring</span>' : '') + '</div>' +
      '<section class="card"><div class="hero"><div class="flame ' + (st.current ? '' : 'off') + '">' + FLAME + '<b>' + st.current + '</b></div><div><h2>' + st.current + ' hari beruntun</h2><p>' + line + '</p></div></div><div class="week">' + week + '</div></section>' +
      '<div class="stats"><div class="stat"><div class="k">Set hari ini</div><div class="v">' + st.todayCount + '</div></div><div class="stat"><div class="k">Skor terbaik</div><div class="v">' + (best ? U.labelHtml(best.label) : '–') + '</div></div><div class="stat"><div class="k">Rekor streak</div><div class="v">' + st.best + ' <small>hari</small></div></div></div>' +
      '<button class="btn big" id="start">Mulai Latihan</button>' +
      '<p class="rules">' + c.nPG + ' pilihan ganda + ' + c.nIsian + ' isian · benar +' + c.point + ' · salah 0 · waktu dicatat</p>' +
      '<h2 class="sec-title">Riwayat latihan</h2><section class="card">' + (hist ? '<ul class="hist">' + hist + '</ul>' : '<p class="empty">Belum ada latihan. Yuk mulai set pertamamu!</p>') + '</section>';
    document.getElementById('start').onclick = startQuiz;
    app.querySelectorAll('.hist li').forEach((li) => (li.onclick = () => openHistory(li.dataset.id)));
    window.scrollTo(0, 0);
  }

  // ---------- kuis ----------
  function startQuiz() {
    const c = state.config;
    const seed = crypto.getRandomValues(new Uint32Array(1))[0];
    const items = E.buildSet({ nPG: c.nPG, nIsian: c.nIsian, topics: c.topics, level: c.level, recent: S.get(K.recent, []) }, seed);
    const id = crypto.randomUUID ? crypto.randomUUID() : 's-' + Date.now() + '-' + seed;
    cur = { id, cfg: { nPG: c.nPG, nIsian: c.nIsian, point: c.point, plusMiss: c.plusMiss }, startedAt: Date.now(), idx: 0, items: items.map((it) => Object.assign({}, it, { given: null, ms: 0 })) };
    S.set(K.current, cur);
    quiz();
  }
  const answered = (it) => it.given !== null && it.given !== '';
  const elapsed = () => cur.items.reduce((s, it) => s + it.ms, 0);
  function flush() {
    const now = performance.now();
    if (mark !== null && cur) cur.items[cur.idx].ms += now - mark;
    mark = document.hidden ? null : now;
    if (cur && now - lastSave > 3000) { S.set(K.current, cur); lastSave = now; }
  }
  function stopTick() { if (tickId) clearInterval(tickId); tickId = null; mark = null; }
  function startTick() {
    stopTick(); mark = document.hidden ? null : performance.now();
    tickId = setInterval(() => {
      flush();
      const t = document.getElementById('timer'), q = document.getElementById('qtimer');
      if (t) t.textContent = U.fmtTime(elapsed());
      if (q) q.textContent = 'soal ini ' + U.fmtTime(cur.items[cur.idx].ms);
    }, 250);
  }
  document.addEventListener('visibilitychange', () => { if (cur && tickId) flush(); });
  window.addEventListener('pagehide', () => { if (cur && tickId) { flush(); S.set(K.current, cur); } });

  let shownIdx = null;
  function go(i) { flush(); cur.idx = Math.max(0, Math.min(cur.items.length - 1, i)); S.set(K.current, cur); quiz(); }

  function quiz() {
    const it = cur.items[cur.idx], n = cur.items.length, nPG = cur.cfg.nPG, isPG = it.type === 'pg';
    const no = isPG ? cur.idx + 1 : cur.idx - nPG + 1;
    let chips = '';
    cur.items.forEach((q, i) => {
      if (i === nPG && nPG < n) chips += '<span class="chip-sep"></span>';
      chips += '<button class="chip' + (q.type === 'isian' ? ' isi' : '') + (answered(q) ? ' ans' : '') + (i === cur.idx ? ' cur' : '') + '" data-i="' + i + '" aria-label="Soal ' + (i + 1) + '">' + (q.type === 'isian' ? 'I' + (i - nPG + 1) : i + 1) + '</button>';
    });
    let body;
    if (isPG) {
      body = '<ol class="opts">' + it.opts.map((o, i) => '<li><button class="opt' + (it.given === i ? ' sel' : '') + '" data-o="' + i + '"><span class="let">' + 'ABCD'[i] + '</span><span>' + o + '</span></button></li>').join('') + '</ol>';
    } else {
      body = '<div class="isian"><input id="isi" type="text" inputmode="numeric" autocomplete="off" maxlength="13" placeholder="…" value="' + (it.given === null ? '' : U.esc(it.given)) + '" aria-label="Jawaban isian"><button class="btn ghost sm" id="neg" type="button" title="Ubah tanda negatif">+/−</button><span>Jawaban hanya berupa angka.</span></div>';
    }
    const last = cur.idx === n - 1;
    app.innerHTML =
      '<div class="qbar"><div class="qbar-row"><span class="timer" id="timer">' + U.fmtTime(elapsed()) + '</span><span class="qtimer" id="qtimer"></span><span style="flex:1"></span><span class="qtimer">' + cur.items.filter(answered).length + '/' + n + ' terjawab</span></div><div class="chips">' + chips + '</div></div>' +
      '<section class="card"><div class="qhead"><span class="n">' + (isPG ? 'Pilihan ganda ' : 'Isian ') + no + '</span><span class="t">' + (E.topics[it.topic] || '') + '</span></div>' +
      '<div class="qtext">' + it.q + '</div>' + (it.fig ? '<div class="figwrap">' + it.fig + '</div>' : '') + body + '</section>' +
      '<div class="qnav"><div><button class="btn ghost" id="prev"' + (cur.idx === 0 ? ' disabled' : '') + '>‹ Kembali</button>' +
      (last ? '<button class="btn dark" id="fin">Selesai &amp; lihat hasil</button>' : '<button class="btn" id="next">Lanjut ›</button>') +
      (last ? '' : '<button class="btn ghost" id="fin">Selesai</button>') + '</div></div>';
    app.querySelectorAll('.chip').forEach((b) => (b.onclick = () => go(+b.dataset.i)));
    app.querySelectorAll('.opt').forEach((b) => (b.onclick = () => { const o = +b.dataset.o; it.given = it.given === o ? null : o; flush(); S.set(K.current, cur); quiz(); }));
    const inp = document.getElementById('isi');
    if (inp) {
      const clean = () => { let val = inp.value.replace(/\u2212/g, '-'); const neg = val.trim().startsWith('-'); val = val.replace(/\D/g, '').slice(0, 12); inp.value = (neg ? '-' : '') + val; it.given = inp.value === '' || inp.value === '-' ? null : inp.value; };
      inp.oninput = () => { clean(); S.set(K.current, cur); };
      inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); last ? finishAsk() : go(cur.idx + 1); } };
      document.getElementById('neg').onclick = () => { inp.value = inp.value.startsWith('-') ? inp.value.slice(1) : '-' + inp.value; clean(); S.set(K.current, cur); inp.focus(); };
    }
    const prev = document.getElementById('prev'), next = document.getElementById('next');
    prev.onclick = () => go(cur.idx - 1);
    if (next) next.onclick = () => go(cur.idx + 1);
    document.getElementById('fin').onclick = finishAsk;
    const c = app.querySelector('.chip.cur'); if (c && c.scrollIntoView) c.scrollIntoView({ inline: 'center', block: 'nearest' });
    if (E.scratch) E.scratch.show(cur.id, cur.idx);
    if (shownIdx !== cur.id + ':' + cur.idx) { shownIdx = cur.id + ':' + cur.idx; window.scrollTo(0, 0); }
    if (!tickId) startTick();
  }

  document.addEventListener('keydown', (e) => {
    if (!cur || !tickId || document.querySelector('.modal') || e.target.tagName === 'INPUT') return;
    const it = cur.items[cur.idx];
    if (e.key === 'ArrowRight') go(cur.idx + 1);
    else if (e.key === 'ArrowLeft') go(cur.idx - 1);
    else if (it.type === 'pg') { const i = 'abcd'.indexOf(e.key.toLowerCase()); if (i >= 0) { it.given = i; flush(); S.set(K.current, cur); quiz(); } }
  });

  function modal(html) { const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = '<div class="card">' + html + '</div>'; document.body.appendChild(m); return m; }
  function finishAsk() {
    flush();
    const blank = cur.items.filter((q) => !answered(q)).length;
    const m = modal('<h3>Selesai mengerjakan?</h3><p>' + (blank ? 'Masih ada <b>' + blank + ' soal</b> yang belum dijawab. Jawaban salah tidak mengurangi nilai, jadi sebaiknya semua diisi.' : 'Semua soal sudah terjawab. Setelah selesai, jawaban tidak bisa diubah.') + '</p><div class="actions"><button class="btn ghost" id="m-no">Periksa lagi</button><button class="btn" id="m-yes">Ya, selesai</button></div>');
    m.querySelector('#m-no').onclick = () => m.remove();
    m.querySelector('#m-yes').onclick = () => { m.remove(); finish(); };
  }

  function finish() {
    flush(); stopTick();
    if (E.scratch) { E.scratch.hide(); E.scratch.reset(); }
    let pgC = 0, isC = 0;
    for (const it of cur.items) {
      if (it.type === 'pg') { it.correct = it.given === it.key; if (it.correct) pgC++; }
      else { it.correct = it.given !== null && /^-?\d+$/.test(it.given) && Number(it.given) === it.key; if (it.correct) isC++; }
      it.ms = Math.round(it.ms); delete it.seed;
    }
    const sc = U.score(cur.cfg, pgC, isC);
    const ses = { id: cur.id, day: U.dayKey(), startedAt: cur.startedAt, finishedAt: Date.now(), durationMs: cur.items.reduce((s, it) => s + it.ms, 0), nPG: cur.cfg.nPG, pgCorrect: pgC, nIsian: cur.cfg.nIsian, isianCorrect: isC, score: sc.score, plus: sc.plus, label: sc.label, point: cur.cfg.point, plusMode: sc.plusMode, items: cur.items };
    S.set(K.outbox, S.get(K.outbox, []).concat([ses]));
    S.set(K.last, [ses].concat(S.get(K.last, [])).slice(0, 3));
    S.set(K.recent, cur.items.map((it) => it.tid).concat(S.get(K.recent, [])).slice(0, 45));
    S.del(K.current); cur = null;
    state.sessions.unshift(summary(ses));
    result(ses, true);
    sync().then(() => { if (!pending()) S.set(K.cache, { config: state.config, sessions: state.sessions }); });
  }

  // ---------- hasil & pembahasan ----------
  function result(ses, fresh) {
    if (E.scratch) E.scratch.hide();
    stopTick();
    const pt = ses.point || state.config.point, n = ses.items.length;
    const plusMode = typeof ses.plusMode === 'boolean' ? ses.plusMode : /\+/.test(ses.label) || ses.nPG - ses.pgCorrect <= state.config.plusMiss;
    const max = ses.nPG * pt, ratio = ses.pgCorrect / ses.nPG;
    const msg = ratio === 1 && ses.isianCorrect === ses.nIsian ? 'Sempurna! Luar biasa!' : ratio >= 0.9 ? 'Hebat sekali!' : ratio >= 0.7 ? 'Bagus! Sedikit lagi.' : ratio >= 0.5 ? 'Lumayan. Pelajari pembahasannya, ya.' : 'Tetap semangat! Baca pembahasannya pelan-pelan.';
    const note = plusMode
      ? 'Pilihan ganda ' + ses.pgCorrect * pt + ' dari ' + max + '. Isian benar ' + ses.isianCorrect + ' dari ' + ses.nIsian + (ses.nIsian ? ' → menjadi tanda plus.' : '.')
      : 'Pilihan ganda ' + ses.pgCorrect * pt + ' + isian ' + ses.isianCorrect * pt + ' = ' + ses.score + '.';
    const slow = ses.items.map((it, i) => ({ it, i })).sort((a, b) => b.it.ms - a.it.ms)[0];
    const slowName = slow ? (slow.it.type === 'pg' ? 'PG ' + (slow.i + 1) : 'Isian ' + (slow.i - ses.nPG + 1)) : '';
    const wrong = ses.items.filter((it) => !it.correct).length;
    app.innerHTML =
      '<div class="top"><div class="logo">EMC</div><div><h1>' + (fresh ? 'Hasil latihan' : 'Riwayat latihan') + '</h1><div class="sub">' + U.fmtDay(ses.day) + ' · pukul ' + U.fmtClock(ses.finishedAt) + '</div></div></div>' +
      '<section class="card result"><div class="cap">Nilai</div><div class="big">' + U.labelHtml(ses.label) + '</div><div class="msg">' + msg + '</div><div class="note">' + note + '</div>' +
      '<div class="rgrid"><div class="stat"><div class="k">PG benar</div><div class="v">' + ses.pgCorrect + '<small> / ' + ses.nPG + '</small></div></div><div class="stat"><div class="k">Isian benar</div><div class="v">' + ses.isianCorrect + '<small> / ' + ses.nIsian + '</small></div></div>' +
      '<div class="stat"><div class="k">Waktu total</div><div class="v">' + U.fmtTime(ses.durationMs) + '</div></div><div class="stat"><div class="k">Rata-rata / soal</div><div class="v">' + U.fmtTime(ses.durationMs / n) + '</div></div></div>' +
      (slow ? '<div class="note">Soal terlama: ' + slowName + ' (' + U.fmtDur(slow.it.ms) + ')</div>' : '') + '</section>' +
      '<div class="actions"><button class="btn ghost" id="r-home">Beranda</button><button class="btn" id="r-again">Latihan lagi</button></div>' +
      '<h2 class="sec-title">Kunci jawaban &amp; pembahasan</h2>' +
      '<div class="filter"><button class="seg on" data-f="all">Semua (' + n + ')</button><button class="seg" data-f="wrong">Yang salah / kosong (' + wrong + ')</button></div>' +
      '<div id="rv">' + U.reviewHtml(ses.items, true) + '</div>';
    document.getElementById('r-home').onclick = () => load().then(home);
    document.getElementById('r-again').onclick = startQuiz;
    app.querySelectorAll('.seg').forEach((b) => (b.onclick = () => {
      app.querySelectorAll('.seg').forEach((x) => x.classList.toggle('on', x === b));
      app.querySelectorAll('.rv-item').forEach((a) => a.classList.toggle('hidden', b.dataset.f === 'wrong' && a.classList.contains('ok')));
    }));
    window.scrollTo(0, 0);
  }

  async function openHistory(id) {
    let ses = S.get(K.last, []).concat(S.get(K.outbox, [])).find((s) => s.id === id);
    if (!ses) {
      app.innerHTML = '<p class="empty">Memuat pembahasan…</p>';
      try { ses = await U.api('/api/sessions/' + id); }
      catch (e) { app.innerHTML = '<p class="empty">Pembahasan set ini belum bisa dibuka (' + U.esc(e.message) + ').</p><div class="actions"><button class="btn ghost" id="back">Kembali</button></div>'; document.getElementById('back').onclick = home; return; }
    }
    result(ses, false);
  }

  // ---------- mulai ----------
  (async function boot() {
    await load();
    if (pending() && (await sync())) await load();
    const saved = S.get(K.current, null);
    if (saved && saved.items && saved.items.length) {
      cur = saved;
      const m = modal('<h3>Lanjutkan latihan tadi?</h3><p>Ada satu set yang belum selesai (' + saved.items.filter(answered).length + ' dari ' + saved.items.length + ' soal terjawab, waktu ' + U.fmtTime(saved.items.reduce((s, it) => s + it.ms, 0)) + ').</p><div class="actions"><button class="btn ghost" id="m-no">Buang</button><button class="btn" id="m-yes">Lanjutkan</button></div>');
      home();
      m.querySelector('#m-no').onclick = () => { m.remove(); cur = null; S.del(K.current); };
      m.querySelector('#m-yes').onclick = () => { m.remove(); quiz(); };
    } else home();
  })();
})();
