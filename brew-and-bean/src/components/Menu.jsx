import { useState } from "react";
import { MENU, CATEGORIES } from "../data/menu";
import MenuCard from "./MenuCard";

export default function Menu({ onAdd }) {
  const [active, setActive] = useState("All");

  const items =
    active === "All" ? MENU : MENU.filter((m) => m.cat === active);

  return (
    <section className="section" id="menu">
      <h2>Our Menu</h2>
      <p className="section-sub">Pick your favorite and make it yours.</p>

      <div className="tabs">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`tab ${active === c ? "active" : ""}`}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid">
        {items.map((item) => (
          <MenuCard key={item.id} item={item} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}