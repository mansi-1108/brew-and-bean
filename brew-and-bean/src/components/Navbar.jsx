export default function Navbar({
  cartCount,
  onCartClick,
  onSignIn,
  onHome,
  user,
  onSignOut,
  theme,
  onToggleTheme,
}) {
  const isDark = theme === "dark";

  return (
    <header className="navbar" id="top">
      <div className="logo" onClick={onHome} style={{ cursor: "pointer" }}>
        <span className="logo-circle">☕</span>
        <span>Brew & Bean</span>
      </div>

      <nav className="nav-links">
        <a href="#menu">Menu</a>
        <a href="#rewards">Rewards</a>
        <a href="#about">Our Story</a>
        <a href="#footer">Contact</a>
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