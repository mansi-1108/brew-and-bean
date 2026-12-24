import { useState, useEffect, useRef, useCallback } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import Login from "./components/Login";
import Bill from "./components/Bill";
import InstallBanner from "./components/InstallBanner";
import Toast from "./components/Toast";
import OrderTracker from "./components/OrderTracker";
import { setStatus } from "./data/orderStatus";
import OrderHistory from "./components/OrderHistory";
import CustomizeModal from "./components/CustomizeModal";
import CheckoutModal from "./components/CheckoutModal";
import RouteEffects from "./components/RouteEffects";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Stores from "./pages/Stores";
import Admin from "./pages/Admin";
import useScrollReveal from "./hooks/useScrollReveal";
import useAccount from "./hooks/useAccount";
import useOrders from "./hooks/useOrders";
import { summarizeOrder, TAX_RATE } from "./data/rewards";
import { checkCoupon, applyCoupon } from "./data/coupons";
import { getMenu, useMenu } from "./data/menuStore";
import { isHomePath, isAuthPath } from "./routes";
import {
  isCustomizable,
  cleanOptions,
  makeLine,
  describeOptions,
} from "./data/options";

const CART_KEY = "brewbean_cart";
const FAV_KEY = "brewbean_favs";
const THEME_KEY = "brewbean_theme";

// Cart: only id, qty and choices are stored.
// Name, image and price are worked out again from the menu and options.js
const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    return saved
      .map((s) => {
        const item = getMenu().find((m) => m.id === s.id);
        const qty = Number(s.qty);
        return item && qty > 0
          ? makeLine(item, cleanOptions(item, s.options), qty)
          : null;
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
      ? saved.filter((id) => getMenu().some((m) => m.id === id))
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
  const location = useLocation();
  const navigate = useNavigate();
  const { pathname } = location;
  const { account, accountId, signIn, signOut, recordOrder } = useAccount();
  const { orders, allOrders, addOrder } = useOrders(accountId);
  const [rewardId, setRewardId] = useState(""); // reward picked in the cart
  const [couponCode, setCouponCode] = useState(""); // coupon typed at checkout
  const [cart, setCart] = useState(loadCart);
  const [favorites, setFavorites] = useState(loadFavs);
  const [theme, setTheme] = useState(getInitialTheme);
  const [cartOpen, setCartOpen] = useState(false);
  const [bill, setBill] = useState(null);
  const [checkingOut, setCheckingOut] = useState(false); // dine-in / takeaway / pickup popup
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);
  const [customizing, setCustomizing] = useState(null); // drink in the popup
  const closeCustomize = useCallback(() => setCustomizing(null), []);

  // Sections fade up as they scroll into view (home page only)
  useScrollReveal(isHomePath(pathname));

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

  // When the menu is edited: update prices and names in the cart,
  // and remove items that are no longer on the menu
  const menu = useMenu();
  useEffect(() => {
    setCart((prev) =>
      prev.flatMap((p) => {
        const item = menu.find((m) => m.id === p.id);
        return item ? [makeLine(item, cleanOptions(item, p.options), p.qty)] : [];
      })
    );
  }, [menu]);

  // Save the cart every time it changes
  useEffect(() => {
    try {
      const slim = cart.map((p) => ({ id: p.id, qty: p.qty, options: p.options }));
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

  // Same drink with the same choices raises the qty, otherwise it's a new line
  const addToCart = (item, options = null) => {
    const line = makeLine(item, options);
    setCart((prev) => {
      const found = prev.find((p) => p.key === line.key);
      if (found) {
        return prev.map((p) => (p.key === line.key ? { ...p, qty: p.qty + 1 } : p));
      }
      return [...prev, line];
    });
    showToast(`${item.name} added to cart`, "✓");
  };

  // "+ Add" button: drinks open the popup, bakery goes straight to the cart
  const handleAdd = (item) => {
    if (isCustomizable(item)) setCustomizing(item);
    else addToCart(item);
  };

  // "Add to cart" button inside the popup
  const confirmCustomize = (item, options) => {
    addToCart(item, options);
    closeCustomize();
  };

  const changeQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((p) => (p.key === key ? { ...p, qty: p.qty + delta } : p))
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

  const summary = summarizeOrder(cart, account, rewardId);

  // Coupon: checked again on every change, so it drops out by itself if the
  // cart no longer qualifies (for example fewer items than the code needs)
  const couponCheck = couponCode
    ? checkCoupon(couponCode, { itemCount: cartCount, orderCount: orders.length })
    : null;
  const coupon = couponCheck && couponCheck.ok ? couponCheck.coupon : null;
  const finalTotals = applyCoupon(summary, coupon, TAX_RATE);

  // "Apply" in the checkout popup. Returns the result so the popup can show errors.
  const applyCouponCode = (code) => {
    const result = checkCoupon(code, {
      itemCount: cartCount,
      orderCount: orders.length,
    });
    if (result.ok) {
      setCouponCode(result.coupon.code);
      showToast(`Coupon ${result.coupon.code} applied`, "🏷️");
    }
    return result;
  };

  const removeCoupon = () => {
    setCouponCode("");
    showToast("Coupon removed", "🏷️");
  };

  // "Checkout" in the cart: first ask how the customer wants the order
  const openCheckout = () => {
    if (cart.length === 0) return;
    setCheckingOut(true);
  };

  // Called by the popup: generate the bill, update the stars, then empty the cart
  const placeOrder = (fulfillment) => {
    if (cart.length === 0) return;

    const now = new Date();
    const totals = applyCoupon(
      summarizeOrder(cart, account, rewardId, now),
      coupon,
      TAX_RATE
    );

    // A frozen copy of the bill: later price changes won't alter old bills
    const order = {
      id: "BB" + String(now.getTime()).slice(-8),
      date: now.toISOString(),
      customer: account?.name || "Guest",
      fulfillment, // { type, table, when, asap, readyBy }
      items: cart.map((p) => ({
        key: p.key,
        name: p.name,
        qty: p.qty,
        price: p.price,
        extras: describeOptions(p.options),
      })),
      taxRate: TAX_RATE,
      ...totals,
      starsBalance: account
        ? account.stars - totals.starsSpent + totals.starsEarned
        : null,
    };

    setBill(order);
    addOrder(order);
    setStatus(order.id, "preparing"); // starts the live tracking
    recordOrder(totals);
    setRewardId("");
    setCouponCode("");
    clearCart();
    setCheckingOut(false);
    setCartOpen(false);
    showToast(
      totals.starsEarned > 0
        ? `Order placed! You earned ${totals.starsEarned} stars`
        : "Order placed! Your bill is ready",
      totals.starsEarned > 0 ? "⭐" : "🧾"
    );
  };

  // The page the customer was on before the login page (so we can go back to it)
  const cameFrom = location.state && location.state.from;
  const returnTo = cameFrom && !isAuthPath(cameFrom) ? cameFrom : "/";

  const openLogin = (mode = "signin") =>
    navigate(mode === "signup" ? "/signup" : "/login", {
      state: { from: pathname },
    });

  // /login and /signup are full pages without the top menu
  if (isAuthPath(pathname)) {
    return (
      <>
        <RouteEffects />
        <Login
          key={pathname}
          initialMode={pathname.startsWith("/signup") ? "signup" : "signin"}
          onBack={() => (cameFrom ? navigate(-1) : navigate("/", { replace: true }))}
          onLogin={(details) => {
            const name = signIn(details);
            setRewardId("");
            navigate(returnTo, { replace: true });
            showToast(`Welcome, ${name}!`, "👋");
          }}
        />
      </>
    );
  }

  return (
    <>
      <RouteEffects />
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        user={account?.name}
        onSignOut={() => {
          signOut();
          setRewardId("");
          showToast("Signed out", "👋");
        }}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <Routes>
        <Route
          path="/orders"
          element={
            <OrderHistory
              orders={orders}
              account={account}
              onOpen={setBill}
              onBrowse={() => navigate("/menu")}
              onSignIn={() => openLogin("signin")}
            />
          }
        />
        <Route path="/stores" element={<Stores />} />
        <Route path="/admin" element={<Admin orders={allOrders} />} />
        {/* "/", "/menu", "/rewards", "/about" and "/contact" are all the home page */}
        <Route
          path="/:section?"
          element={
            <Home
              account={account}
              favorites={favorites}
              onAdd={handleAdd}
              onToggleFav={toggleFav}
              onJoin={() => openLogin("signup")}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onChangeQty={changeQty}
        onClear={handleClearCart}
        onCheckout={openCheckout}
        account={account}
        summary={summary}
        rewardId={rewardId}
        onPickReward={setRewardId}
        onSignIn={() => {
          setCartOpen(false);
          openLogin("signin");
        }}
      />
      {customizing && (
        <CustomizeModal
          key={customizing.id}
          item={customizing}
          onClose={closeCustomize}
          onConfirm={confirmCustomize}
        />
      )}
      {checkingOut && (
        <CheckoutModal
          total={finalTotals.total}
          couponDiscount={finalTotals.couponDiscount}
          coupon={coupon}
          couponProblem={couponCheck && !couponCheck.ok ? couponCheck.message : ""}
          onApplyCoupon={applyCouponCode}
          onRemoveCoupon={removeCoupon}
          itemCount={cartCount}
          onClose={() => setCheckingOut(false)}
          onConfirm={placeOrder}
        />
      )}
      <Bill order={bill} onClose={() => setBill(null)} />
      <InstallBanner />
      <OrderTracker key={accountId || "guest"} orders={orders} onNotify={showToast} />
      <Toast toasts={toasts} />
    </>
  );
}
