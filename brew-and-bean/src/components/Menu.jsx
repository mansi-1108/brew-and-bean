import { useState } from "react";
import { MENU, CATEGORIES } from "../data/menu";
import MenuCard from "./MenuCard";
import "./Menu.css";

const FAV_TAB = "Favorites";

export default function Menu({ onAdd, favorites, onToggleFav }) {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const tabs = [...CATEGORIES, FAV_TAB];

  // category (or favorites) filter first, then search filter
  const items = MENU.filter((m) => {
    const inTab =
      active === "All"
        ? true
        : active === FAV_TAB
        ? favorites.includes(m.id)
        : m.cat === active;

    const matches =
      q === "" ||
      m.name.toLowerCase().includes(q) ||
      m.desc.toLowerCase().includes(q) ||
      m.cat.toLowerCase().includes(q);

    return inTab && matches;
  });

  const clearAll = () => {
    setQuery("");
    setActive("All");
  };

  const noFavsYet = active === FAV_TAB && favorites.length === 0 && !q;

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

      {/* Category tabs + Favorites tab */}
      <div className="tabs">
        {tabs.map((c) => (
          <button
            key={c}
            className={`tab ${active === c ? "active" : ""} ${
              c === FAV_TAB ? "tab-fav" : ""
            }`}
            onClick={() => setActive(c)}
          >
            {c === FAV_TAB ? `♥ Favorites (${favorites.length})` : c}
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
            <MenuCard
              key={item.id}
              item={item}
              onAdd={onAdd}
              isFav={favorites.includes(item.id)}
              onToggleFav={onToggleFav}
            />
          ))}
        </div>
      ) : noFavsYet ? (
        <div className="no-results">
          <div className="no-results-icon">♡</div>
          <h3>No favorites yet</h3>
          <p>Tap the heart on any drink to save it here for quick ordering.</p>
          <button className="btn btn-green" onClick={clearAll}>
            Browse the menu
          </button>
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