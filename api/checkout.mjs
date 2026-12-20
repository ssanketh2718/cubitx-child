import { createClient } from "@supabase/supabase-js";
import { createHmac, timingSafeEqual } from "node:crypto";
export const config = { api: { bodyParser: false } };
export function price(plan, seats) {
  if (
    !["monthly", "annual"].includes(plan) ||
    !Number.isInteger(seats) ||
    seats < 1 ||
    seats > 3
  )
    throw Error("invalid plan");
  return ((plan === "monthly" ? 14900 : 99900) * (10 + 8 * (seats - 1))) / 10;
}
export function expires(plan, now = new Date()) {
  const end = new Date(now);
  if (plan === "monthly") {
    const d = end.getUTCDate();
    end.setUTCMonth(end.getUTCMonth() + 1, 1);
    const last = new Date(end);
    last.setUTCMonth(last.getUTCMonth() + 1, 0);
    end.setUTCDate(Math.min(d, last.getUTCDate()));
  } else end.setUTCDate(end.getUTCDate() + 365);
  return end.toISOString();
}
export function validSignature(raw, sig, key) {
  if (!key || typeof sig !== "string" || !/^[\da-f]{64}$/i.test(sig))
    return false;
  return timingSafeEqual(
    createHmac("sha256", key).update(raw).digest(),
    Buffer.from(sig, "hex"),
  );
}
export function verified(link, row) {
  const amount = row.amount_paise ?? 99900;
  return (
    row.state === "pending" &&
    !!row.link_id &&
    link.id === row.link_id &&
    link.reference_id === row.id &&
    link.status === "paid" &&
    link.currency === "INR" &&
    link.amount === amount &&
    link.amount_paid === amount
  );
}
async function provider(path, body) {
  const e = process.env;
  const r = await fetch("https://api.razorpay.com/v1/payment_links" + path, {
    method: body ? "POST" : "GET",
    signal: AbortSignal.timeout(8000),
    headers: {
      Authorization:
        "Basic " +
        Buffer.from(e.RAZORPAY_KEY_ID + ":" + e.RAZORPAY_KEY_SECRET).toString(
          "base64",
        ),
      "Content-Type": "application/json",
    },
    body: body && JSON.stringify(body),
  });
  if (!r.ok) throw Error("provider");
  return r.json();
}
function check({ data, error }) {
  if (error) throw Error("database");
  return data;
}
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  const fail = (status) =>
    res.status(status).json({ error: "Checkout unavailable" });
  if (req.method !== "POST") return fail(405);
  const e = process.env;
  if (
    !e.SUPABASE_URL ||
    !e.SUPABASE_SERVICE_ROLE_KEY ||
    !e.RAZORPAY_KEY_ID ||
    !e.RAZORPAY_KEY_SECRET ||
    !e.CX_ORIGIN
  )
    return fail(503);
  const db = createClient(e.SUPABASE_URL, e.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const orders = () => db.from("cx_orders");
  try {
    let row, account, seats, amount;
    const plan = req.query.plan ?? "annual";
    const webhook = req.headers["x-razorpay-signature"];
    if (webhook) {
      const parts = [];
      let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 131072) return fail(413);
        parts.push(Buffer.from(chunk));
      }
      const raw = Buffer.concat(parts);
      if (!validSignature(raw, webhook, e.RAZORPAY_WEBHOOK_SECRET))
        return fail(401);
      const event = JSON.parse(raw.toString());
      if (event.event !== "payment_link.paid") return res.status(204).end();
      row = check(
        await orders()
          .select("*")
          .eq("link_id", event.payload.payment_link.entity.id)
          .maybeSingle(),
      );
      if (!row) return fail(404);
      if (row.state !== "pending") return res.status(204).end();
    } else {
      if (
        req.headers.origin !== e.CX_ORIGIN ||
        !req.headers.authorization?.startsWith("Bearer ")
      )
        return fail(401);
      const { data, error } = await db.auth.getUser(
        req.headers.authorization.slice(7),
      );
      if (error || !data.user?.email_confirmed_at) return fail(401);
      account = data.user.id;
      const adult = check(
        await db
          .from("parents")
          .select("consent_given")
          .eq("id", account)
          .maybeSingle(),
      );
      if (!adult?.consent_given) return fail(403);
      const paid = check(
        await orders()
          .select("id")
          .eq("account", account)
          .eq("state", "paid")
          .gt("valid_until", new Date().toISOString())
          .limit(1),
      );
      if (paid.length) return res.json({ paid: true });
      if (req.query.action === "buy") {
        seats = check(
          await db.from("children").select("id").eq("parent_id", account),
        ).length;
        if (
          !["monthly", "annual"].includes(plan) ||
          seats < 1 ||
          seats > 3 ||
          Number(req.query.seats) !== seats
        )
          return fail(422);
        amount = price(plan, seats);
      }
      row = check(
        await orders()
          .select("*")
          .eq("account", account)
          .eq("state", "pending")
          .maybeSingle(),
      );
    }
    if (!webhook && req.query.action === "buy" && e.CX_BILLING !== "enabled")
      return fail(503);
    if (row) {
      if (
        !row.link_id &&
        !webhook &&
        Date.now() - Date.parse(row.created_at) > 1900000
      ) {
        check(
          await orders()
            .update({ state: "expired" })
            .eq("id", row.id)
            .eq("state", "pending")
            .is("link_id", null),
        );
        return fail(409);
      }
      if (!row.link_id) return fail(409);
      const link = await provider("/" + encodeURIComponent(row.link_id));
      if (verified(link, row)) {
        check(
          await orders()
            .update({
              state: "paid",
              valid_until: expires(row.plan),
              checkout: null,
            })
            .eq("id", row.id)
            .eq("state", "pending"),
        );
        return res.json({ paid: true });
      }
      if (webhook) return fail(409);
      if (["expired", "cancelled"].includes(link.status)) {
        check(
          await orders()
            .update({ state: "expired" })
            .eq("id", row.id)
            .eq("state", "pending"),
        );
      } else if (link.status === "created" && row.checkout) {
        if (
          amount &&
          (row.amount_paise !== amount ||
            row.plan !== plan ||
            row.seats !== seats)
        )
          return fail(409);
        return res.json({ url: row.checkout });
      } else return fail(409);
    }
    if (req.query.action !== "buy") return res.json({ paid: false });
    if (e.CX_BILLING !== "enabled") return fail(503);
    const recent = check(
      await orders()
        .select("id")
        .eq("account", account)
        .gte("created_at", new Date(Date.now() - 86400000).toISOString())
        .limit(5),
    );
    if (recent.length >= 5) return fail(429);
    const order = check(
      await orders()
        .insert({ account, plan, seats, amount_paise: amount })
        .select("id")
        .single(),
    );
    const link = await provider("", {
      amount,
      currency: "INR",
      accept_partial: false,
      reference_id: order.id,
      description: `CubitX Family • ${plan} • ${seats} child profile(s)`,
      expire_by: Math.floor(Date.now() / 1000) + 1800,
      callback_url: e.CX_ORIGIN + "/family",
      callback_method: "get",
    });
    const u = new URL(link.short_url);
    if (
      u.protocol !== "https:" ||
      !["rzp.io", "razorpay.com", "rzp.link"].includes(u.hostname) ||
      !link.id
    )
      throw Error("link");
    check(
      await orders()
        .update({ link_id: link.id, checkout: u.href })
        .eq("id", order.id),
    );
    return res.json({ url: u.href });
  } catch {
    return fail(503);
  }
}
