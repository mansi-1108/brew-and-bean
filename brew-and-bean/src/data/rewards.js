// All reward rules live here. Change the numbers to suit your shop.
import { SHOT_PRICE, isCustomizable } from "./options";

export const TAX_RATE = 0.05; // 5% GST
export const STARS_PER_100 = 2; // stars for every full 100 spent
export const DOUBLE_STAR_DAY = 3; // 0 = Sunday ... 3 = Wednesday
export const FREE_DRINK_STARS = 150;

const BLACK_COFFEE_IDS = [4, 5]; // Iced Americano, Cold Brew

// The most expensive value in a list (0 if the list is empty)
const best = (values) => Math.max(0, ...values);

// discount(cart) says how much money the reward takes off this cart
export const REWARDS = [
  {
    id: "welcome",
    stars: 0,
    label: "Welcome drink (first order)",
    discount: (cart) => best(cart.filter(isCustomizable).map((p) => p.price)),
  },
  {
    id: "shot",
    stars: 25,
    label: "Free extra shot",
    discount: (cart) => (cart.some((p) => p.options?.shot) ? SHOT_PRICE : 0),
  },
  {
    id: "coffee",
    stars: 50,
    label: "Free black coffee",
    // the drink itself is free, extras are still paid
    discount: (cart) =>
      best(
        cart
          .filter((p) => BLACK_COFFEE_IDS.includes(p.id))
          .map((p) => p.price - (p.options?.shot ? SHOT_PRICE : 0))
      ),
  },
  {
    id: "any",
    stars: FREE_DRINK_STARS,
    label: "Free drink or bakery item",
    discount: (cart) => best(cart.map((p) => p.price)),
  },
];

// Is this reward unlocked for this member?
export const isUnlocked = (reward, account) => {
  if (!account) return false;
  if (reward.id === "welcome") return !account.welcomeUsed;
  return account.stars >= reward.stars;
};

// Every number for an order: used by the cart and by checkout
export const summarizeOrder = (cart, account, rewardId, date = new Date()) => {
  const subtotal = cart.reduce((sum, p) => sum + p.price * p.qty, 0);

  // only use the chosen reward if it is unlocked and fits this cart
  const chosen = REWARDS.find((r) => r.id === rewardId);
  const reward =
    chosen && isUnlocked(chosen, account) && chosen.discount(cart) > 0
      ? chosen
      : null;

  const discount = reward ? reward.discount(cart) : 0;
  const taxable = subtotal - discount;
  const tax = taxable * TAX_RATE;

  // stars are earned on what is actually paid (before GST); guests get none
  const multiplier = date.getDay() === DOUBLE_STAR_DAY ? 2 : 1;
  const starsEarned = account
    ? Math.floor(taxable / 100) * STARS_PER_100 * multiplier
    : 0;

  return {
    subtotal,
    discount,
    rewardId: reward?.id ?? null,
    rewardLabel: reward?.label ?? "",
    tax,
    total: taxable + tax,
    starsEarned,
    starsSpent: reward?.stars ?? 0,
  };
};