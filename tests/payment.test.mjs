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
import { price, expires } from "../api/checkout.mjs";
test("family pricing and month end", () => {
  assert.deepEqual(
    [1, 2, 3].map((n) => price("monthly", n)),
    [14900, 26820, 38740],
  );
  assert.deepEqual(
    [1, 2, 3].map((n) => price("annual", n)),
    [99900, 179820, 259740],
  );
  for (const n of [0, 4, 1.5]) assert.throws(() => price("annual", n));
  assert.equal(
    expires("monthly", new Date("2028-01-31Z")),
    "2028-02-29T00:00:00.000Z",
  );
  assert.ok(
    verified(
      {
        id: "x",
        reference_id: "y",
        amount: 26820,
        amount_paid: 26820,
        status: "paid",
        currency: "INR",
      },
      { link_id: "x", id: "y", amount_paise: 26820, state: "pending" },
    ),
  );
});
