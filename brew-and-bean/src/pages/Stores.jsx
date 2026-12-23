import { useCallback, useEffect, useRef, useState } from "react";
import StoreMap from "../components/StoreMap";
import Footer from "../components/Footer";
import { STORES, directionsUrl, hourText, storeStatus } from "../data/stores";
import "./Stores.css";

const range = ([open, close]) => `${hourText(open)} – ${hourText(close)}`;

export default function Stores() {
  const [selected, setSelected] = useState(null);
  const [now, setNow] = useState(() => new Date());
  const mapRef = useRef(null);
  const select = useCallback((id) => setSelected(id), []);

  // keep "Open now" correct while the page stays open
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const showOnMap = (id) => {
    setSelected(id);
    // on phones the map is above the list, so bring it into view
    if (window.matchMedia("(max-width: 900px)").matches) {
      mapRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <>
      <main className="stores">
        <h1>Find a Brew & Bean</h1>
        <p className="st-sub">Visit us, or get directions to your nearest cafe.</p>

        <div className="st-layout">
          <ul className="st-list">
            {STORES.map((s) => {
              const status = storeStatus(s, now);
              return (
                <li key={s.id} className={`st-card ${selected === s.id ? "on" : ""}`}>
                  <h2>{s.name}</h2>
                  <p className={`st-status ${status.open ? "open" : "closed"}`}>
                    {status.text}
                  </p>
                  <p>📍 {s.address}</p>
                  <p>
                    📞 <a href={`tel:${s.phone.replace(/\s/g, "")}`}>{s.phone}</a>
                  </p>

                  <dl className="st-hours">
                    <dt>Mon – Fri</dt>
                    <dd>{range(s.hours.weekday)}</dd>
                    <dt>Sat – Sun</dt>
                    <dd>{range(s.hours.weekend)}</dd>
                  </dl>

                  <div className="st-actions">
                    <a
                      className="btn btn-green small"
                      href={directionsUrl(s)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get directions
                    </a>
                    <button
                      type="button"
                      className="btn btn-outline small"
                      onClick={() => showOnMap(s.id)}
                    >
                      Show on map
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="st-map-wrap" ref={mapRef}>
            <StoreMap selected={selected} onSelect={select} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
