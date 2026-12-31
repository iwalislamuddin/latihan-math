// Latihan EMC — API (Cloudflare Worker + D1). Halaman statis dilayani dari folder public/.
const TOPICS = ['bil', 'alj', 'geo', 'stat', 'komb'];
const DEFAULT_CONFIG = {
  childName: '',
  nPG: 10,          // jumlah soal pilihan ganda per set
  nIsian: 2,        // jumlah soal isian per set
  point: 10,        // skor per soal benar
  plusMiss: 1,      // isian menjadi tanda "+" bila PG yang salah paling banyak sekian
  level: 'campuran',
  topics: TOPICS,
  dailyTarget: 1,   // minimal set per hari agar streak bertambah
};

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

let ready = false;
async function init(db) {
  if (ready) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY, day TEXT NOT NULL, started_at INTEGER, finished_at INTEGER, duration_ms INTEGER,
      n_pg INTEGER, pg_correct INTEGER, n_isian INTEGER, isian_correct INTEGER,
      score INTEGER, plus INTEGER, label TEXT, brief TEXT, data TEXT)`),
    db.prepare('CREATE INDEX IF NOT EXISTS idx_sessions_day ON sessions(day)'),
    db.prepare('CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT)'),
  ]);
  ready = true;
}

async function getConfig(db) {
  const row = await db.prepare("SELECT value FROM settings WHERE key = 'config'").first();
  let saved = {};
  try { saved = row ? JSON.parse(row.value) : {}; } catch { saved = {}; }
  return { ...DEFAULT_CONFIG, ...saved };
}

const clampInt = (v, lo, hi, def) => { v = Math.round(Number(v)); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : def; };
function cleanConfig(input, prev) {
  const c = { ...prev };
  if (typeof input.childName === 'string') c.childName = input.childName.trim().slice(0, 40);
  c.nPG = clampInt(input.nPG, 1, 40, prev.nPG);
  c.nIsian = clampInt(input.nIsian, 0, 10, prev.nIsian);
  c.point = clampInt(input.point, 1, 100, prev.point);
  c.plusMiss = clampInt(input.plusMiss, 0, c.nPG, prev.plusMiss);
  c.dailyTarget = clampInt(input.dailyTarget, 1, 10, prev.dailyTarget);
  if (['mudah', 'campuran', 'menantang'].includes(input.level)) c.level = input.level;
  if (Array.isArray(input.topics)) { const t = input.topics.filter((x) => TOPICS.includes(x)); if (t.length) c.topics = t; }
  return c;
}

function isAdmin(req, env) {
  const pw = env.ADMIN_PASSWORD;
  if (!pw) return null; // belum diatur
  const got = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (got.length !== pw.length) return false;
  let diff = 0;
  for (let i = 0; i < pw.length; i++) diff |= pw.charCodeAt(i) ^ got.charCodeAt(i);
  return diff === 0;
}

const SUMMARY = 'id, day, started_at AS startedAt, finished_at AS finishedAt, duration_ms AS durationMs, n_pg AS nPG, pg_correct AS pgCorrect, n_isian AS nIsian, isian_correct AS isianCorrect, score, plus, label';
const withBrief = (rows) => rows.map((r) => { let brief = []; try { brief = JSON.parse(r.brief || '[]'); } catch {} return { ...r, brief }; });

// isi kolom data: { point, plusMode, items }
function unpack(data) {
  try { const d = JSON.parse(data || '{}'); return Array.isArray(d) ? { items: d } : { point: d.point, plusMode: d.plusMode, items: d.items || [] }; }
  catch { return { items: [] }; }
}

async function handle(req, env) {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, '');
  const db = env.DB;
  if (!db) return json({ error: 'Database D1 belum terhubung (binding DB).' }, 500);
  await init(db);

  if (path === '/api/state' && req.method === 'GET') {
    const [config, list] = await Promise.all([getConfig(db), db.prepare(`SELECT ${SUMMARY} FROM sessions ORDER BY finished_at DESC LIMIT 1500`).all()]);
    return json({ config, sessions: list.results });
  }

  const one = path.match(/^\/api\/sessions\/([\w-]{8,64})$/);
  if (one && req.method === 'GET') {
    const row = await db.prepare(`SELECT ${SUMMARY}, data FROM sessions WHERE id = ?`).bind(one[1]).first();
    if (!row) return json({ error: 'Set tidak ditemukan.' }, 404);
    const extra = unpack(row.data);
    delete row.data;
    return json({ ...row, ...extra });
  }

  if (path === '/api/sessions' && req.method === 'POST') {
    const text = await req.text();
    if (text.length > 900000) return json({ error: 'Data terlalu besar.' }, 413);
    let s; try { s = JSON.parse(text); } catch { return json({ error: 'JSON tidak valid.' }, 400); }
    if (!s || typeof s.id !== 'string' || !/^[\w-]{8,64}$/.test(s.id) || !/^\d{4}-\d{2}-\d{2}$/.test(s.day || '') || !Array.isArray(s.items) || s.items.length > 60)
      return json({ error: 'Data set tidak lengkap.' }, 400);
    const num = (v) => clampInt(v, 0, 1e13, 0);
    const brief = s.items.map((it) => [String(it.tid || '').slice(0, 24), String(it.topic || '').slice(0, 8), it.type === 'isian' ? 1 : 0, it.correct ? 1 : 0, num(it.ms), it.given === null || it.given === undefined || it.given === '' ? 0 : 1]);
    await db.prepare(`INSERT OR IGNORE INTO sessions (id, day, started_at, finished_at, duration_ms, n_pg, pg_correct, n_isian, isian_correct, score, plus, label, brief, data)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .bind(s.id, s.day, num(s.startedAt), num(s.finishedAt), num(s.durationMs), num(s.nPG), num(s.pgCorrect), num(s.nIsian), num(s.isianCorrect), num(s.score), num(s.plus), String(s.label || '').slice(0, 12), JSON.stringify(brief), JSON.stringify({ point: num(s.point), plusMode: !!s.plusMode, items: s.items }))
      .run();
    return json({ ok: true });
  }

  if (path.startsWith('/api/admin/')) {
    const auth = isAdmin(req, env);
    if (auth === null) return json({ error: 'ADMIN_PASSWORD belum diatur di Cloudflare (wrangler pages secret put ADMIN_PASSWORD).' }, 503);
    if (!auth) return json({ error: 'Kata sandi salah.' }, 401);

    if (path === '/api/admin/login' && req.method === 'POST') return json({ ok: true });

    if (path === '/api/admin/overview' && req.method === 'GET') {
      const [config, list] = await Promise.all([getConfig(db), db.prepare(`SELECT ${SUMMARY}, brief FROM sessions ORDER BY finished_at DESC LIMIT 3000`).all()]);
      return json({ config, sessions: withBrief(list.results) });
    }
    if (path === '/api/admin/config' && req.method === 'PUT') {
      const body = await req.json().catch(() => null);
      if (!body) return json({ error: 'JSON tidak valid.' }, 400);
      const config = cleanConfig(body, await getConfig(db));
      await db.prepare("INSERT INTO settings (key, value) VALUES ('config', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(JSON.stringify(config)).run();
      return json({ config });
    }
    const del = path.match(/^\/api\/admin\/sessions\/([\w-]{8,64})$/);
    if (del && req.method === 'DELETE') {
      await db.prepare('DELETE FROM sessions WHERE id = ?').bind(del[1]).run();
      return json({ ok: true });
    }
    if (path === '/api/admin/export' && req.method === 'GET') {
      const list = await db.prepare(`SELECT ${SUMMARY}, data FROM sessions ORDER BY finished_at`).all();
      const sessions = list.results.map((r) => { const { data, ...rest } = r; return { ...rest, ...unpack(data) }; });
      return json({ exportedAt: Date.now(), config: await getConfig(db), sessions });
    }
  }
  return json({ error: 'Tidak ditemukan.' }, 404);
}

export default {
  async fetch(req, env) {
    try { return await handle(req, env); }
    catch (e) { return json({ error: 'Kesalahan server: ' + (e && e.message ? e.message : String(e)) }, 500); }
  },
};
