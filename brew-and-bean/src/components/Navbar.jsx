export default function Navbar({ cartCount, onCartClick, onSignIn, onHome, user, onSignOut }) {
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
        {user ? (
          <button className="btn btn-outline" onClick={onSignOut}>
            Hi, {user} · Sign out
          </button>
        ) : (
          <button className="btn btn-outline" onClick={onSignIn}>
            Sign in
          </button>
        )}
        <button className="btn btn-dark" onClick={onCartClick}>
          🛒 Cart ({cartCount})
        </button>
      </div>
    </header>
  );
}