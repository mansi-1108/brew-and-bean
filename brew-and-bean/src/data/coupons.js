// Coupon codes. Add or edit codes in COUPONS below.
//
//   percent        how much is taken off the bill (after any reward discount)
//   label          text shown to the customer
//   minItems       (optional) minimum number of items in the cart
//   firstOrderOnly (optional) true = only for customers with no past orders

export const COUPONS = {
  WELCOME10: { percent: 10, label: "10% off your bill" },
  BREW15: { percent: 15, label: "15% off when you order 3 or more items", minItems: 3 },
};

// rounds to 2 decimals; the tiny extra makes half-cents (0.285) round up
const money = (n) => Math.round((n + 1e-9) * 100) / 100;

// Checks a code typed by the customer.
// Returns { ok: true, coupon } or { ok: false, message }.
export function checkCoupon(rawCode, { itemCount = 0, orderCount = 0 } = {}) {
  const code = String(rawCode || "").trim().toUpperCase();
  if (!code) return { ok: false, message: "Enter a coupon code first." };

  const def = COUPONS[code];
  if (!def) return { ok: false, message: "That coupon code isn't valid." };

  if (def.firstOrderOnly && orderCount > 0) {
    return { ok: false, message: `${code} is only for your first order.` };
  }
  if (def.minItems && itemCount < def.minItems) {
    return {
      ok: false,
      message: `${code} needs at least ${def.minItems} items in your cart.`,
    };
  }

  return { ok: true, coupon: { code, percent: def.percent, label: def.label } };
}

// Takes the totals from summarizeOrder() and applies a coupon on top.
// The coupon comes off before GST, so the GST is recalculated.
// Pass the GST rate (TAX_RATE) as the third argument for exact cents.
// With no coupon the totals come back unchanged (couponDiscount is 0).
export function applyCoupon(totals, coupon, taxRate) {
  const none = { ...totals, couponDiscount: 0, coupon: null };
  if (!coupon) return none;

  const rewardDiscount = Number(totals.discount) || 0;
  const before = totals.subtotal - rewardDiscount; // amount left after the reward
  if (before <= 0) return none;

  const couponDiscount = money((before * coupon.percent) / 100);
  const after = before - couponDiscount;

  // GST on the smaller amount. If the original GST matches "rate x amount",
  // use the rate directly; otherwise scale the original GST down.
  const rateFits =
    typeof taxRate === "number" &&
    Math.abs(totals.tax - money(before * taxRate)) <= 0.0051;
  const tax = rateFits ? money(after * taxRate) : money(totals.tax * (after / before));

  const total = money(totals.total - couponDiscount - (totals.tax - tax));

  return { ...totals, couponDiscount, tax, total, coupon };
}