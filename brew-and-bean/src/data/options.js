// Drink customization: all choices and their extra prices live here.
// The price in menu.js is the price of a Tall drink with no extras.

export const SIZES = [
  { id: "tall", label: "Tall", note: "354 ml", price: 0 },
  { id: "grande", label: "Grande", note: "473 ml", price: 40 },
  { id: "venti", label: "Venti", note: "591 ml", price: 80 },
];

export const MILKS = [
  { id: "none", label: "No milk", price: 0 },
  { id: "whole", label: "Whole milk", price: 0 },
  { id: "skim", label: "Skim milk", price: 0 },
  { id: "soy", label: "Soy milk", price: 40 },
  { id: "oat", label: "Oat milk", price: 50 },
  { id: "almond", label: "Almond milk", price: 50 },
];

export const SHOT_PRICE = 60;

export const SYRUPS = [
  { id: "none", label: "No syrup", price: 0 },
  { id: "vanilla", label: "Vanilla", price: 40 },
  { id: "caramel", label: "Caramel", price: 40 },
  { id: "hazelnut", label: "Hazelnut", price: 40 },
];

// Drinks served without added milk (ids from menu.js):
// Iced Americano, Cold Brew, Vanilla Sweet Cream Cold Brew
export const BLACK_DRINK_IDS = [4, 5, 6];

// items edited in the admin dashboard carry their own "black" setting
const isBlack = (item) => item.black ?? BLACK_DRINK_IDS.includes(item.id);

export const isCustomizable = (item) => item.cat !== "Bakery";

// "No milk" is only offered for drinks that don't need milk
export const milksFor = (item) =>
  isBlack(item) ? MILKS : MILKS.filter((m) => m.id !== "none");

export const defaultOptions = (item) => ({
  size: "tall",
  milk: isBlack(item) ? "none" : "whole",
  shot: false,
  syrup: "none",
});

// Makes sure saved choices are still valid; anything unknown gets the default
export const cleanOptions = (item, saved) => {
  if (!isCustomizable(item)) return null;

  const def = defaultOptions(item);
  const pick = (list, value, fallback) =>
    list.some((o) => o.id === value) ? value : fallback;

  return {
    size: pick(SIZES, saved?.size, def.size),
    milk: pick(milksFor(item), saved?.milk, def.milk),
    shot: saved?.shot === true,
    syrup: pick(SYRUPS, saved?.syrup, def.syrup),
  };
};

const find = (list, id) => list.find((o) => o.id === id);

// Price of one item including all extras
export const unitPrice = (item, options) => {
  if (!options) return item.price;

  return (
    item.price +
    find(SIZES, options.size).price +
    find(MILKS, options.milk).price +
    (options.shot ? SHOT_PRICE : 0) +
    find(SYRUPS, options.syrup).price
  );
};

// The choices as a list, used by the cart and the bill
export const describeOptions = (options) => {
  if (!options) return [];

  const size = find(SIZES, options.size);
  const milk = find(MILKS, options.milk);
  const syrup = find(SYRUPS, options.syrup);

  const list = [{ label: size.label, price: size.price }];
  if (milk.id !== "none") list.push({ label: milk.label, price: milk.price });
  if (options.shot) list.push({ label: "Extra shot", price: SHOT_PRICE });
  if (syrup.id !== "none") {
    list.push({ label: `${syrup.label} syrup`, price: syrup.price });
  }
  return list;
};

// Same drink + same choices = same cart line
export const cartKey = (id, options) =>
  options
    ? [id, options.size, options.milk, options.shot ? "shot" : "noshot", options.syrup].join("-")
    : String(id);

// Builds one line of the cart
export const makeLine = (item, options, qty = 1) => ({
  ...item,
  key: cartKey(item.id, options),
  options,
  price: unitPrice(item, options),
  qty,
});
