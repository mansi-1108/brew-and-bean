// The live menu = the drinks in menu.js + the changes made in the admin dashboard.
// Changes are saved in this browser only (there is no server).
import { useSyncExternalStore } from "react";
import { MENU } from "./menu";
import { BESTSELLER_IDS, NON_VEG_IDS } from "./tags";
import { BLACK_DRINK_IDS } from "./options";

const KEY = "brewbean_menu"; // { [id]: saved changes or new item }
const FIELDS = ["name", "cat", "price", "desc", "veg", "best", "black", "available", "image"];

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
};

const defaults = MENU.map((m) => ({
  ...m,
  veg: !NON_VEG_IDS.includes(m.id),
  best: BESTSELLER_IDS.includes(m.id),
  black: BLACK_DRINK_IDS.includes(m.id),
  available: true,
}));

function build(saved) {
  const builtIn = defaults.map((m) => {
    const change = saved[m.id];
    return change ? { ...m, ...change, img: change.image || m.img } : m;
  });
  const added = Object.values(saved)
    .filter((s) => !defaults.some((m) => m.id === s.id))
    .map((s) => ({ ...s, img: s.image || "/icons/icon-192.png", custom: true }));

  const all = [...builtIn, ...added];
  return { all, visible: all.filter((m) => m.available) };
}

let saved = read();
let snapshot = build(saved);
const listeners = new Set();

const publish = (next) => {
  saved = next;
  snapshot = build(saved);
  listeners.forEach((fn) => fn());
};

// Returns false if the browser's storage is full or blocked
const write = (next) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  publish(next);
  return true;
};

// update open tabs when the menu is edited in another tab
window.addEventListener("storage", (e) => {
  if (e.key === KEY) publish(read());
});

const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export const getMenu = () => snapshot.visible; // what customers see
export const useMenu = () => useSyncExternalStore(subscribe, () => snapshot.visible);
export const useAllItems = () => useSyncExternalStore(subscribe, () => snapshot.all);

// Add a new item (no id) or edit an existing one
export function saveItem(item) {
  const id = item.id ?? Date.now();
  const clean = { id };
  FIELDS.forEach((f) => {
    if (item[f] !== undefined) clean[f] = item[f];
  });
  return write({ ...saved, [id]: clean });
}

// Removes an added item, or restores a built-in item to what menu.js says
export function removeItem(id) {
  const next = { ...saved };
  delete next[id];
  return write(next);
}
