// Cloudflare Pages Function: semua permintaan /api/* diteruskan ke logika server di src/worker.js
import worker from '../../src/worker.js';

export const onRequest = (ctx) => worker.fetch(ctx.request, ctx.env, ctx);
