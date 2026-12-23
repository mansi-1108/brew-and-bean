import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

export default function Navbar({
  cartCount,
  onCartClick,
  user,
  onSignOut,
  theme,
  onToggleTheme,
}) {
  const isDark = theme === "dark";
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // remember this page so the login page can send the customer back to it
  const goSignIn = () => navigate("/login", { state: { from: pathname } });

  return (
    <header className="navbar" id="top">
      <Link to="/" className="logo">
        <span className="logo-circle">☕</span>
        <span>Brew & Bean</span>
      </Link>

      {/* NavLink adds the class "active" to the link of the page you are on */}
      <nav className="nav-links">
        <NavLink to="/menu">Menu</NavLink>
        <NavLink to="/rewards">Rewards</NavLink>
        <NavLink to="/orders">Orders</NavLink>
        <NavLink to="/stores">Stores</NavLink>
        <NavLink to="/about">Our Story</NavLink>
        <NavLink to="/contact">Contact</NavLink>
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
          <button className="btn btn-outline" onClick={goSignIn}>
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
