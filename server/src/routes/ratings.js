import { Router } from "express";
import { db } from "../db/index.js";
import { requireAuth } from "../middleware/requireAuth.js";

export const ratingsRouter = Router();

const ITEM_ID = /^[a-z]{2,8}-[A-Za-z0-9.-]{1,30}$/;
const RATINGS = ["r", "a", "g", ""]; // "" = cleared, i.e. not taught yet
const MAX_ITEMS = 1000;

async function loadRatings(userId) {
  const { rows } = await db.execute({
    sql: "SELECT item_id, rating, rated_at FROM topic_ratings WHERE user_id = ?",
    args: [userId],
  });
  return Object.fromEntries(rows.map((r) => [r.item_id, { r: r.rating, t: Number(r.rated_at) }]));
}

ratingsRouter.get("/", requireAuth, async (req, res) => {
  res.json(await loadRatings(req.session.userId));
});

// Body: { "<item id>": { r, t } }. Only the items sent are touched, and an older
// rating never replaces a newer one. Responds with the full saved set.
ratingsRouter.put("/", requireAuth, async (req, res) => {
  const body = req.body;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ error: "Ratings must be a JSON object." });
  }
  const entries = Object.entries(body);
  if (entries.length > MAX_ITEMS) return res.status(400).json({ error: "Too many ratings at once." });
  const valid = entries.every(([id, v]) =>
    ITEM_ID.test(id) && RATINGS.includes(v?.r) && Number.isSafeInteger(v?.t) && v.t > 0);
  if (!valid) return res.status(400).json({ error: "Some of those ratings aren't valid." });

  const now = Date.now(); // a wrong device clock mustn't lock a rating into the future
  if (entries.length) {
    await db.batch(entries.map(([id, v]) => ({
      sql: `INSERT INTO topic_ratings (user_id, item_id, rating, rated_at) VALUES (?, ?, ?, ?)
            ON CONFLICT (user_id, item_id) DO UPDATE SET rating = excluded.rating, rated_at = excluded.rated_at
            WHERE excluded.rated_at >= topic_ratings.rated_at`,
      args: [req.session.userId, id, v.r, Math.min(v.t, now)],
    })), "write");
  }
  res.json(await loadRatings(req.session.userId));
});
