// Dine-in / takeaway / pickup: options, opening hours and helpers.
// Used by the checkout popup, the bill and the My Orders page.

// Opening hours as [open, close] in 24-hour time. Edit to match your cafe.
export const HOURS = {
  weekday: [7, 22], // Mon-Fri 7:00 AM - 10:00 PM
  weekend: [8, 23], // Sat-Sun 8:00 AM - 11:00 PM
};

export const TABLE_COUNT = 12; // tables numbered 1..12
export const PICKUP_LEAD_MIN = 20; // earliest scheduled pickup, minutes from now
export const SLOT_STEP_MIN = 15; // pickup times are offered every 15 minutes
export const MAX_SLOTS = 12; // how many pickup times to show

// Estimated preparation time (minutes)
export const READY_MIN = { takeaway: 10, pickupAsap: 15 };

export const SERVICE_TYPES = [
  { id: "dinein", icon: "🍽️", label: "Dine-in", hint: "Eat in, we bring it to your table" },
  { id: "takeaway", icon: "🥡", label: "Takeaway", hint: "Packed to go, ready in about 10 min" },
  { id: "pickup", icon: "🛍️", label: "Pickup", hint: "Choose a time to collect" },
];

const hoursFor = (date) => {
  const day = date.getDay(); // 0 = Sunday, 6 = Saturday
  return day === 0 || day === 6 ? HOURS.weekend : HOURS.weekday;
};

const minutesOfDay = (date) => date.getHours() * 60 + date.getMinutes();

export const isOpenAt = (date = new Date()) => {
  const [open, close] = hoursFor(date);
  const m = minutesOfDay(date);
  return m >= open * 60 && m < close * 60;
};

export const plusMinutes = (date, minutes) =>
  new Date(date.getTime() + minutes * 60000).toISOString();

// Pickup times inside opening hours, starting about 20 minutes from now.
// If the cafe is closed, the list simply starts when it opens again.
export function buildPickupSlots(now = new Date()) {
  const start = new Date(now.getTime() + PICKUP_LEAD_MIN * 60000);
  start.setSeconds(0, 0);
  const extra = start.getMinutes() % SLOT_STEP_MIN;
  if (extra) start.setMinutes(start.getMinutes() + (SLOT_STEP_MIN - extra));

  const slots = [];
  const limit = now.getTime() + 36 * 3600000; // look at most 36 hours ahead

  for (
    let t = start.getTime();
    t <= limit && slots.length < MAX_SLOTS;
    t += SLOT_STEP_MIN * 60000
  ) {
    const d = new Date(t);
    const [open, close] = hoursFor(d);
    const m = minutesOfDay(d);
    // last pickup is one step before closing time
    if (m >= open * 60 && m <= close * 60 - SLOT_STEP_MIN) {
      slots.push(d.toISOString());
    }
  }
  return slots;
}

export const formatTime = (iso) =>
  new Date(iso)
    .toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })
    .toUpperCase();

const sameDay = (a, b) => a.toDateString() === b.toDateString();

// "Today" / "Tomorrow" / "18 Dec" for a time, compared with a base date
export function dayLabel(iso, base = new Date()) {
  const d = new Date(iso);
  const b = new Date(base);
  if (sameDay(d, b)) return "Today";
  const next = new Date(b);
  next.setDate(b.getDate() + 1);
  if (sameDay(d, next)) return "Tomorrow";
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
}

// "6:30 PM" for today, "Tomorrow, 8:00 AM" for another day
export function whenText(iso, base = new Date()) {
  const label = dayLabel(iso, base);
  return label === "Today" ? formatTime(iso) : `${label}, ${formatTime(iso)}`;
}

// What to print on the bill and in My Orders.
// Returns null for old orders that have no service choice saved.
export function serviceSummary(f, orderDate) {
  if (!f || !f.type) return null;

  if (f.type === "dinein") {
    return { icon: "🍽️", title: "Dine-in", detail: `Table ${f.table}` };
  }
  if (f.type === "takeaway") {
    return {
      icon: "🥡",
      title: "Takeaway",
      detail: f.readyBy
        ? `Ready by ${whenText(f.readyBy, orderDate)}`
        : "Ready in about 10 min",
    };
  }
  if (f.asap) {
    return {
      icon: "🛍️",
      title: "Pickup",
      detail: f.readyBy
        ? `ASAP, ready by ${whenText(f.readyBy, orderDate)}`
        : "ASAP",
    };
  }
  return {
    icon: "🛍️",
    title: "Pickup",
    detail: `Pickup at ${whenText(f.when, orderDate)}`,
  };
}