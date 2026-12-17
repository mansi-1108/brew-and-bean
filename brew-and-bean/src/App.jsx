import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import CartDrawer from "./components/CartDrawer";
import Rewards from "./components/Rewards";
import About from "./components/About";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Bill from "./components/Bill";
import InstallBanner from "./components/InstallBanner";
import Toast from "./components/Toast";
import useScrollReveal from "./hooks/useScrollReveal";
import { MENU } from "./data/menu";

const CART_KEY = "brewbean_cart";
const FAV_KEY = "brewbean_favs";
const THEME_KEY = "brewbean_theme";

// Cart: only id + qty are stored, the rest is looked up from MENU
const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    return saved
      .map((s) => {
        const item = MENU.find((m) => m.id === s.id);
        const qty = Number(s.qty);
        return item && qty > 0 ? { ...item, qty } : null;
      })
      .filter(Boolean);
  } catch {
    return [];
  }
};

// Favorites: a list of drink ids
const loadFavs = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(FAV_KEY));
    return Array.isArray(saved)
      ? saved.filter((id) => MENU.some((m) => m.id === id))
      : [];
  } catch {
    return [];
  }
};

// Theme: saved choice, otherwise the phone/computer setting
const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // storage blocked
  }
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export default function App() {
  const [view, setView] = useState("home"); // "home" | "login"
  const [authMode, setAuthMode] = useState("signin");
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState(loadCart);
  const [favorites, setFavorites] = useState(loadFavs);
  const [theme, setTheme] = useState(getInitialTheme);
  const [cartOpen, setCartOpen] = useState(false);
  const [bill, setBill] = useState(null);
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);

  // Sections fade up as they scroll into view (home page only)
  useScrollReveal(view === "home");

  // Show a small message that disappears after ~2 seconds
  const showToast = (message, icon = "✓") => {
    const id = ++toastId.current;
    setToasts((prev) => [...prev.slice(-2), { id, message, icon }]); // max 3 at once
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2200);
  };

  // Apply + save the theme whenever it changes
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // storage blocked
    }
    // browser/status bar color on mobile
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#14211d" : "#00704a");
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    showToast(
      next === "dark" ? "Dark mode on" : "Light mode on",
      next === "dark" ? "🌙" : "☀️"
    );
  };

  // Save the cart every time it changes
  useEffect(() => {
    try {
      const slim = cart.map((p) => ({ id: p.id, qty: p.qty }));
      localStorage.setItem(CART_KEY, JSON.stringify(slim));
    } catch {
      // storage blocked: the app still works, it just won't save
    }
  }, [cart]);

  // Save favorites every time they change
  useEffect(() => {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
    } catch {
      // storage blocked
    }
  }, [favorites]);

  const toggleFav = (id) => {
    const wasFav = favorites.includes(id);
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    showToast(
      wasFav ? "Removed from favorites" : "Added to favorites",
      wasFav ? "♡" : "♥"
    );
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === item.id);
      if (found) {
        return prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + 1 } : p));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    showToast(`${item.name} added to cart`, "✓");
  };

  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: p.qty + delta } : p))
        .filter((p) => p.qty > 0)
    );
  };

  const clearCart = () => setCart([]);

  // "Clear cart" button in the drawer
  const handleClearCart = () => {
    clearCart();
    showToast("Cart cleared", "🗑️");
  };

  const cartCount = cart.reduce((sum, p) => sum + p.qty, 0);

  // Generate the bill, then empty the cart
  const handleCheckout = () => {
    if (cart.length === 0) return;

    setBill({
      id: "BB" + Math.floor(10000 + Math.random() * 90000),
      date: new Date().toISOString(),
      customer: user || "Guest",
      items: cart.map((p) => ({ ...p })), // snapshot of the cart
    });

    clearCart();
    setCartOpen(false);
    showToast("Order placed! Your bill is ready", "🧾");
  };

  const openLogin = (mode) => {
    setAuthMode(mode);
    setView("login");
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setView("home");
    window.scrollTo(0, 0);
  };

  if (view === "login") {
    return (
      <Login
        initialMode={authMode}
        onBack={goHome}
        onLogin={(name) => {
          setUser(name);
          goHome();
          showToast(`Welcome, ${name}!`, "👋");
        }}
      />
    );
  }

  return (
    <>
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        onSignIn={() => openLogin("signin")}
        onHome={goHome}
        user={user}
        onSignOut={() => {
          setUser(null);
          showToast("Signed out", "👋");
        }}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <Hero />
      <Menu
        onAdd={addToCart}
        favorites={favorites}
        onToggleFav={toggleFav}
      />
      <Rewards user={user} onJoin={() => openLogin("signup")} />
      <About />
      <Footer />
      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onChangeQty={changeQty}
        onClear={handleClearCart}
        onCheckout={handleCheckout}
      />
      <Bill order={bill} onClose={() => setBill(null)} />
      <InstallBanner />
      <Toast toasts={toasts} />
    </>
  );
}