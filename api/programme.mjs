import {trail} from "../content/trail.mjs";
import {daily} from "../content/mix.mjs";
import { month } from "../content/month.mjs";
import { createClient } from "@supabase/supabase-js";
import { week } from "../content/week.mjs";
export function pack(day, paid) {
  return [...week, ...month][day - 2]?.slice(0, paid ? 5 : 2);
}
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  const fail = (n) => res.status(n).json({ error: "Unavailable" });
  if (req.method !== "GET") return fail(405);
  const day = Number(req.query.day);
  if (!Number.isInteger(day) || day < 2 || day > 30) return fail(400);
  const token = req.headers.authorization;
  if (!token?.startsWith("Bearer ")) return fail(401);
  try {
    const e = process.env;
    const db = createClient(
      e.VITE_SUPABASE_URL || e.SUPABASE_URL,
      e.VITE_SUPABASE_PUBLISHABLE_KEY || e.VITE_SUPABASE_ANON_KEY,
      {
        global: { headers: { Authorization: token } },
        auth: { persistSession: false, autoRefreshToken: false },
      },
    );
    const {
      data: { user },
    } = await db.auth.getUser(token.slice(7));
    if (!user) return fail(401);
    const [adult, child, paid] = await Promise.all([
      db
        .from("parents")
        .select("consent_given")
        .eq("id", user.id)
        .maybeSingle(),
      db
        .from("children")
        .select("id,class_level")
        .eq("parent_id", user.id)
        .eq("id", req.query.child)
        .maybeSingle(),
      db
        .from("cx_orders")
        .select("valid_until")
        .eq("account", user.id)
        .eq("state", "paid")
        .gt("valid_until", new Date().toISOString())
        .limit(1),
    ]);
    if (!adult.data?.consent_given || ![5,6,7].includes(Number(child.data?.class_level))) return fail(403);
    return res.json({
      rows: (req.query.trail === "1" ? trail : req.query.mix === "1" ? daily : pack)(day, !!paid.data?.length),
      limited: !!paid.error,
    });
  } catch {
    return fail(503);
  }
}
