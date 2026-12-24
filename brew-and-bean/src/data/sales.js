// Numbers for the admin dashboard, worked out from the saved bills.

const sameDay = (a, b) => a.toDateString() === b.toDateString();
const sum = (list, fn) => list.reduce((t, x) => t + fn(x), 0);

export const ordersOn = (orders, day) =>
  orders.filter((o) => sameDay(new Date(o.date), day));

export function totalsFor(orders) {
  const sales = sum(orders, (o) => o.total);
  return {
    sales,
    count: orders.length,
    average: orders.length ? sales / orders.length : 0,
    items: sum(orders, (o) => sum(o.items, (p) => p.qty)),
  };
}

// Sales for each of the last 7 days, oldest first
export function lastDays(orders, now = new Date(), days = 7) {
  return Array.from({ length: days }, (_, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() - (days - 1 - i));
    return {
      label: d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      value: totalsFor(ordersOn(orders, d)).sales,
    };
  });
}

// Today's sales hour by hour (7 AM to 11 PM, wider if there are other orders)
export function byHour(today) {
  const hours = today.map((o) => new Date(o.date).getHours());
  const first = Math.min(7, ...hours);
  const last = Math.max(23, ...hours);
  return Array.from({ length: last - first + 1 }, (_, i) => {
    const h = first + i;
    return {
      label: `${h % 12 || 12}${h < 12 ? "a" : "p"}`,
      value: sum(today.filter((o) => new Date(o.date).getHours() === h), (o) => o.total),
    };
  });
}

// The 5 items that sold the most
export function topItems(orders, limit = 5) {
  const qty = {};
  orders.forEach((o) =>
    o.items.forEach((p) => {
      qty[p.name] = (qty[p.name] || 0) + p.qty;
    })
  );
  return Object.entries(qty)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, limit);
}
