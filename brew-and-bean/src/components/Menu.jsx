import { useState } from "react";
import { MENU, CATEGORIES } from "../data/menu";
import MenuCard from "./MenuCard";
import "./Menu.css";

export default function Menu({ onAdd }) {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  // category filter first, then search filter
  const items = MENU.filter((m) => {
    const inCategory = active === "All" || m.cat === active;
    const matches =
      q === "" ||
      m.name.toLowerCase().includes(q) ||
      m.desc.toLowerCase().includes(q) ||
      m.cat.toLowerCase().includes(q);
    return inCategory && matches;
  });

  const clearAll = () => {
    setQuery("");
    setActive("All");
  };

  return (
    <section className="section" id="menu">
      <h2>Our Menu</h2>
      <p className="section-sub">Pick your favorite and make it yours.</p>

      {/* Search bar */}
      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search drinks, e.g. latte, caramel, cold..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search the menu"
        />
        {query && (
          <button
            type="button"
            className="search-clear"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* Category tabs */}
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

      {/* Result count while searching */}
      {q && items.length > 0 && (
        <p className="result-count">
          {items.length} {items.length === 1 ? "result" : "results"} for “{query.trim()}”
        </p>
      )}

      {/* Cards or empty state */}
      {items.length > 0 ? (
        <div className="grid">
          {items.map((item) => (
            <MenuCard key={item.id} item={item} onAdd={onAdd} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <div className="no-results-icon">☕</div>
          <h3>No drinks found</h3>
          <p>
            We couldn't find anything for “{query.trim()}”
            {active !== "All" ? ` in ${active}` : ""}.
          </p>
          <button className="btn btn-green" onClick={clearAll}>
            Show full menu
          </button>
        </div>
      )}
    </section>
  );
}