export default function Navbar({
  cartCount,
  onCartClick,
  onSignIn,
  onHome,
  view,
  onOrders,
  onSection,
  user,
  onSignOut,
  theme,
  onToggleTheme,
}) {
  const isDark = theme === "dark";

  // On the home page the links just scroll; elsewhere, go home first
  const handleSection = (id) => (e) => {
    if (view === "home") return;
    e.preventDefault();
    onSection(id);
  };

  return (
    <header className="navbar" id="top">
      <div className="logo" onClick={onHome} style={{ cursor: "pointer" }}>
        <span className="logo-circle">☕</span>
        <span>Brew & Bean</span>
      </div>

      <nav className="nav-links">
        <a href="#menu" onClick={handleSection("menu")}>Menu</a>
        <a href="#rewards" onClick={handleSection("rewards")}>Rewards</a>
        <a
          href="#orders"
          className={view === "orders" ? "active" : ""}
          onClick={(e) => {
            e.preventDefault();
            onOrders();
          }}
        >
          Orders
        </a>
        <a href="#about" onClick={handleSection("about")}>Our Story</a>
        <a href="#footer" onClick={handleSection("footer")}>Contact</a>
      </nav>

      <div className="nav-actions">
        <button
          type="button"
          className="theme-btn"
          onClick={onToggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Light mode" : "Dark mode"}
        >
          {isDark ? "☀️" : "🌙"}
        </button>

        {user ? (
          <button className="btn btn-outline" onClick={onSignOut}>
            <span className="hide-mobile">Hi, {user} · </span>Sign out
          </button>
        ) : (
          <button className="btn btn-outline" onClick={onSignIn}>
            Sign in
          </button>
        )}
        <button className="btn btn-dark" onClick={onCartClick}>
          🛒 <span className="hide-mobile">Cart </span>({cartCount})
        </button>
      </div>
    </header>
  );
}