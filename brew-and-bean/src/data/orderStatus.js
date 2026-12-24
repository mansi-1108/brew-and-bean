// Live order status: Preparing -> Ready -> Picked up.
// Saved in this browser, and open tabs update each other instantly.
// (Updating other phones or computers needs a server.)
import { useSyncExternalStore } from "react";

const KEY = "brewbean_status"; // { [orderId]: "preparing" | "ready" | "picked" }

export const STEPS = [
  { id: "preparing", label: "Preparing", icon: "👨‍🍳" },
  { id: "ready", label: "Ready", icon: "🔔" },
  { id: "picked", label: "Picked up", icon: "✅" },
];

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
};

let statuses = read();
const listeners = new Set();
const emit = () => listeners.forEach((fn) => fn());

// another tab changed a status
window.addEventListener("storage", (e) => {
  if (e.key === KEY) {
    statuses = read();
    emit();
  }
});

const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export function setStatus(orderId, status) {
  statuses = { ...read(), [orderId]: status };
  try {
    localStorage.setItem(KEY, JSON.stringify(statuses));
  } catch {
    // storage blocked: this tab still updates
  }
  emit();
}

export const useStatuses = () => useSyncExternalStore(subscribe, () => statuses);

// Orders that are still waiting to be collected, newest first.
// Orders older than 2 days are ignored.
export const activeOrders = (orders, map) =>
  orders
    .filter(
      (o) =>
        (map[o.id] === "preparing" || map[o.id] === "ready") &&
        Date.now() - new Date(o.date).getTime() < 48 * 3600000
    )
    .sort((a, b) => b.date.localeCompare(a.date));
