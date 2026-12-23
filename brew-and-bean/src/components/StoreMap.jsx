import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { STORES, directionsUrl } from "../data/stores";

// A coffee-cup pin drawn with CSS, so no marker image files are needed
const pin = (active) =>
  L.divIcon({
    className: "",
    html: `<div class="st-pin ${active ? "on" : ""}"><span>☕</span></div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 46],
    popupAnchor: [0, -46],
  });

// Text for the bubble on a pin (built as elements, not an HTML string)
const popupFor = (store) => {
  const box = document.createElement("div");
  const name = document.createElement("strong");
  name.textContent = store.name;
  const link = document.createElement("a");
  link.textContent = "Get directions →";
  link.href = directionsUrl(store);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  box.append(name, document.createElement("br"), link);
  return box;
};

// Free OpenStreetMap map (no API key). "selected" is a branch id or null.
export default function StoreMap({ selected, onSelect }) {
  const boxRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});

  // create the map once
  useEffect(() => {
    const map = L.map(boxRef.current, { scrollWheelZoom: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    STORES.forEach((s) => {
      markersRef.current[s.id] = L.marker([s.lat, s.lng], {
        icon: pin(false),
        title: s.name,
        alt: s.name,
      })
        .addTo(map)
        .bindPopup(popupFor(s))
        .on("click", () => onSelect(s.id));
    });

    map.fitBounds(STORES.map((s) => [s.lat, s.lng]), { padding: [50, 50] });
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, [onSelect]);

  // move to the branch picked in the list
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    STORES.forEach((s) => markersRef.current[s.id].setIcon(pin(s.id === selected)));

    const store = STORES.find((s) => s.id === selected);
    if (store) {
      map.setView([store.lat, store.lng], 15);
      markersRef.current[store.id].openPopup();
    }
  }, [selected]);

  return <div ref={boxRef} className="st-map" role="region" aria-label="Map of our cafes" />;
}
