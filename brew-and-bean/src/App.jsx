import { useState, useEffect } from "react";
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
import { MENU } from "./data/menu";

const CART_KEY = "brewbean_cart";
const FAV_KEY = "brewbean_favs";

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

export default function App() {
  const [view, setView] = useState("home"); // "home" | "login"
  const [authMode, setAuthMode] = useState("signin");
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState(loadCart);
  const [favorites, setFavorites] = useState(loadFavs);
  const [cartOpen, setCartOpen] = useState(false);
  const [bill, setBill] = useState(null);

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
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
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
  };

  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: p.qty + delta } : p))
        .filter((p) => p.qty > 0)
    );
  };

  const clearCart = () => setCart([]);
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
        onSignOut={() => setUser(null)}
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
        onClear={clearCart}
        onCheckout={handleCheckout}
      />
      <Bill order={bill} onClose={() => setBill(null)} />
      <InstallBanner />
    </>
  );
}