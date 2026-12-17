import { useState } from "react";
import { MENU, CATEGORIES } from "../data/menu";
import { BESTSELLER_IDS, NON_VEG_IDS } from "../data/tags";
import MenuCard from "./MenuCard";
import "./Menu.css";

const FAV_TAB = "Favorites";

const SORTS = [
  { value: "default", label: "Recommended" },
  { value: "low", label: "Price: Low to High" },
  { value: "high", label: "Price: High to Low" },
  { value: "az", label: "Name: A to Z" },
];

export default function Menu({ onAdd, favorites, onToggleFav }) {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");
  const [vegOnly, setVegOnly] = useState(false);
  const [bestOnly, setBestOnly] = useState(false);

  const q = query.trim().toLowerCase();
  const tabs = [...CATEGORIES, FAV_TAB];

  // 1) tab + search + filters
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

    const passVeg = !vegOnly || !NON_VEG_IDS.includes(m.id);
    const passBest = !bestOnly || BESTSELLER_IDS.includes(m.id);

    return inTab && matches && passVeg && passBest;
  });

  // 2) sorting
  if (sort === "low") items.sort((a, b) => a.price - b.price);
  if (sort === "high") items.sort((a, b) => b.price - a.price);
  if (sort === "az") items.sort((a, b) => a.name.localeCompare(b.name));

  const filtersOn = vegOnly || bestOnly || sort !== "default";
  const searching = q !== "" || vegOnly || bestOnly;

  const clearFilters = () => {
    setVegOnly(false);
    setBestOnly(false);
    setSort("default");
  };

  const clearAll = () => {
    setQuery("");
    setActive("All");
    clearFilters();
  };

  const noFavsYet = active === FAV_TAB && favorites.length === 0 && !searching;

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

      {/* Filter chips + sort */}
      <div className="toolbar">
        <div className="chips">
          <button
            type="button"
            className={`chip ${vegOnly ? "on" : ""}`}
            onClick={() => setVegOnly(!vegOnly)}
            aria-pressed={vegOnly}
          >
            🌱 Vegetarian
          </button>
          <button
            type="button"
            className={`chip ${bestOnly ? "on" : ""}`}
            onClick={() => setBestOnly(!bestOnly)}
            aria-pressed={bestOnly}
          >
            🔥 Bestsellers
          </button>
          {filtersOn && (
            <button type="button" className="chip-clear" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </div>

        <label className="sort-wrap">
          <span>Sort by</span>
          <select
            className="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Result count while searching or filtering */}
      {searching && items.length > 0 && (
        <p className="result-count">
          {items.length} {items.length === 1 ? "drink" : "drinks"} found
          {q ? ` for “${query.trim()}”` : ""}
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
            Nothing matches
            {q ? ` “${query.trim()}”` : " these filters"}
            {active !== "All" ? ` in ${active}` : ""}. Try removing a filter.
          </p>
          <button className="btn btn-green" onClick={clearAll}>
            Show full menu
          </button>
        </div>
      )}
    </section>
  );
}