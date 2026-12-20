import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { verified, validSignature } from "../api/checkout.mjs";
test("only an exact paid order matches", () => {
  const row = { state: "pending", link_id: "plink_1", id: "o" };
  const link = {
    id: "plink_1",
    reference_id: "o",
    status: "paid",
    amount: 99900,
    amount_paid: 99900,
    currency: "INR",
  };
  assert.ok(verified(link, row));
  for (const change of [
    { amount: 1 },
    { amount_paid: 0 },
    { currency: "USD" },
    { id: "other" },
    { reference_id: "wrong" },
    { status: "created" },
  ])
    assert.ok(!verified({ ...link, ...change }, row));
  assert.ok(!verified(link, { ...row, state: "revoked" }));
});
test("webhook requires exact signed bytes", () => {
  const sig = createHmac("sha256", "test").update("event").digest("hex");
  assert.ok(validSignature("event", sig, "test"));
  assert.ok(!validSignature("other", sig, "test"));
  assert.ok(!validSignature("event", "bad", "test"));
});
