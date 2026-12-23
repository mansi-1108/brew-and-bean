// Cafe branches shown on the /stores page.
// ⚠️ SAMPLE DATA: replace the names, addresses, phones and coordinates with yours.
// To get coordinates: right-click your shop in Google Maps and click the numbers.

import { HOURS } from "./fulfillment";

export const STORES = [
  {
    id: "bandra",
    name: "Brew & Bean Bandra",
    address: "Sample address: Hill Road, Bandra West, Mumbai 400050",
    phone: "+91 98765 43210",
    lat: 19.0551,
    lng: 72.8305,
    hours: HOURS, // same hours as checkout
  },
  {
    id: "andheri",
    name: "Brew & Bean Andheri",
    address: "Sample address: Lokhandwala Complex, Andheri West, Mumbai 400053",
    phone: "+91 98765 43211",
    lat: 19.1426,
    lng: 72.8246,
    hours: HOURS,
  },
  {
    id: "colaba",
    name: "Brew & Bean Colaba",
    address: "Sample address: Colaba Causeway, Colaba, Mumbai 400005",
    phone: "+91 98765 43212",
    lat: 18.9151,
    lng: 72.8260,
    // a branch can have its own hours, as [open, close] in 24-hour time
    hours: { weekday: [8, 22], weekend: [8, 24] },
  },
];

// Opens Google Maps (the app on phones) with directions to the branch
export const directionsUrl = (s) =>
  `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`;

// 7 -> "7:00 AM", 22.5 -> "10:30 PM", 24 -> "12:00 AM"
export const hourText = (h) => {
  const hour = Math.floor(h) % 24;
  const min = String(Math.round((h % 1) * 60)).padStart(2, "0");
  return `${hour % 12 || 12}:${min} ${hour < 12 ? "AM" : "PM"}`;
};

// Open or closed right now, always in Indian time (even for a visitor abroad)
export function storeStatus(store, now = new Date()) {
  const ist = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const day = ist.getDay(); // 0 = Sunday, 6 = Saturday
  const time = ist.getHours() + ist.getMinutes() / 60;
  const hoursOn = (d) =>
    d % 7 === 0 || d % 7 === 6 ? store.hours.weekend : store.hours.weekday;
  const [open, close] = hoursOn(day);

  if (time >= open && time < close) {
    return { open: true, text: `Open now · closes ${hourText(close)}` };
  }
  if (time < open) {
    return { open: false, text: `Closed · opens ${hourText(open)}` };
  }
  return { open: false, text: `Closed · opens tomorrow ${hourText(hoursOn(day + 1)[0])}` };
}
