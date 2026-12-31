// Papan corat-coret: kanvas untuk hitungan tangan, satu halaman coretan per soal.
// Apple Pencil / stylus menggambar; setelah pena terdeteksi, jari hanya menggeser halaman (telapak tangan diabaikan).
(function () {
  const E = (window.EMC = window.EMC || {});
  const SKEY = 'emc.scratch';
  const COLORS = [['#1b2440', 'Hitam'], ['#1d5fd0', 'Biru'], ['#c93838', 'Merah']];
  let el, cv, ctx, pages = {}, setId = null, key = null, tool = 'pen', color = COLORS[0][0];
  let active = null, penSeen = false, lastTouchY = null, saveT = null, dpr = 1;

  function load() { try { const d = JSON.parse(sessionStorage.getItem(SKEY)); if (d && d.id === setId) pages = d.pages || {}; } catch (e) { /* abaikan */ } }
  function save() {
    clearTimeout(saveT);
    saveT = setTimeout(() => { try { sessionStorage.setItem(SKEY, JSON.stringify({ id: setId, pages })); } catch (e) { /* penuh: coretan tetap ada di memori */ } }, 400);
  }
  const strokes = () => (pages[key] = pages[key] || []);

  function build() {
    el = document.createElement('aside');
    el.className = 'pad hidden';
    el.setAttribute('aria-label', 'Papan corat-coret');
    el.innerHTML =
      '<div class="pad-bar"><span class="pad-title">Corat-coret</span>' +
      COLORS.map((c, i) => '<button class="pad-btn col' + (i === 0 ? ' on' : '') + '" data-col="' + c[0] + '" title="Pena ' + c[1] + '" aria-label="Pena ' + c[1] + '"><i style="background:' + c[0] + '"></i></button>').join('') +
      '<button class="pad-btn" data-act="eraser" title="Penghapus">Hapus</button>' +
      '<span style="flex:1"></span>' +
      '<button class="pad-btn" data-act="undo" title="Urungkan coretan terakhir">↶ Urung</button>' +
      '<button class="pad-btn" data-act="clear" title="Bersihkan papan soal ini">Bersihkan</button></div>' +
      '<div class="pad-area"><canvas></canvas><span class="pad-hint">Tulis hitunganmu di sini</span></div>';
    document.body.appendChild(el);
    cv = el.querySelector('canvas');
    ctx = cv.getContext('2d');
    el.querySelector('.pad-bar').addEventListener('click', (e) => {
      const b = e.target.closest('.pad-btn'); if (!b) return;
      if (b.dataset.col) { tool = 'pen'; color = b.dataset.col; }
      else if (b.dataset.act === 'eraser') tool = 'eraser';
      else if (b.dataset.act === 'undo') { strokes().pop(); redraw(); save(); }
      else if (b.dataset.act === 'clear') { pages[key] = []; redraw(); save(); }
      el.querySelectorAll('.pad-btn.col').forEach((x) => x.classList.toggle('on', tool === 'pen' && x.dataset.col === color));
      el.querySelector('[data-act=eraser]').classList.toggle('on', tool === 'eraser');
    });
    cv.addEventListener('pointerdown', down);
    cv.addEventListener('pointermove', move);
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    // iOS: cegah gulir/zoom bawaan saat menggambar
    cv.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
    cv.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
    if (window.ResizeObserver) new ResizeObserver(fit).observe(cv.parentNode); else window.addEventListener('resize', fit);
  }

  function fit() {
    if (!cv || el.classList.contains('hidden')) return;
    const r = cv.parentNode.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    redraw();
  }
  const width = (s, p) => (s.e ? 26 : 2.6 * (s.pen ? 0.55 + 0.9 * (p || 0.5) : 1));
  function seg(s, a, b) {
    ctx.globalCompositeOperation = s.e ? 'destination-out' : 'source-over';
    ctx.strokeStyle = s.c; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineWidth = width(s, b[2]);
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  }
  function redraw() {
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const list = key ? strokes() : [];
    for (const s of list) { if (s.p.length === 1) seg(s, s.p[0], s.p[0]); for (let i = 1; i < s.p.length; i++) seg(s, s.p[i - 1], s.p[i]); }
    ctx.globalCompositeOperation = 'source-over';
    el.classList.toggle('empty', !list.length);
  }
  const pt = (e) => { const r = cv.getBoundingClientRect(); return [Math.round((e.clientX - r.left) * 10) / 10, Math.round((e.clientY - r.top) * 10) / 10, e.pointerType === 'pen' ? Math.round((e.pressure || 0.5) * 100) / 100 : 0.5]; };

  function down(e) {
    if (e.pointerType === 'pen') penSeen = true;
    if (e.pointerType === 'touch' && penSeen) { lastTouchY = e.clientY; return; } // jari = geser halaman
    if (active || (e.pointerType === 'mouse' && e.button !== 0)) return;
    e.preventDefault();
    try { cv.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ }
    const s = { c: color, e: tool === 'eraser' ? 1 : 0, pen: e.pointerType === 'pen' ? 1 : 0, p: [pt(e)] };
    active = { id: e.pointerId, s };
    strokes().push(s);
    seg(s, s.p[0], s.p[0]);
    el.classList.remove('empty');
  }
  function move(e) {
    if (e.pointerType === 'touch' && penSeen) {
      if (lastTouchY !== null) { window.scrollBy(0, lastTouchY - e.clientY); lastTouchY = e.clientY; }
      return;
    }
    if (!active || e.pointerId !== active.id) return;
    e.preventDefault();
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : null;
    for (const ev of evs && evs.length ? evs : [e]) {
      const p = pt(ev), s = active.s, q = s.p[s.p.length - 1];
      if (Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) < 0.8) continue;
      s.p.push(p); seg(s, q, p);
    }
  }
  function up(e) {
    if (e.pointerType === 'touch') lastTouchY = null;
    if (!active || e.pointerId !== active.id) return;
    active = null; ctx.globalCompositeOperation = 'source-over'; save();
  }

  E.scratch = {
    // Tampilkan papan untuk soal tertentu (id set + nomor soal).
    show(id, idx) {
      if (!el) build();
      if (setId !== id) { setId = id; pages = {}; load(); }
      const k = String(idx);
      document.body.classList.add('quizzing');
      const wasHidden = el.classList.contains('hidden');
      el.classList.remove('hidden');
      if (k !== key || wasHidden) { key = k; active = null; fit(); }
    },
    hide() {
      document.body.classList.remove('quizzing');
      if (el) el.classList.add('hidden');
      key = null; active = null;
    },
    // Buang semua coretan (dipanggil saat set selesai).
    reset() { pages = {}; setId = null; try { sessionStorage.removeItem(SKEY); } catch (e) { /* abaikan */ } },
  };
})();
