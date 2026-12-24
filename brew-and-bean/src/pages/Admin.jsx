import { useState } from "react";
import Overview from "../components/admin/Overview";
import LiveOrders from "../components/admin/LiveOrders";
import MenuManager from "../components/admin/MenuManager";
import "./Admin.css";

// ⚠️ Change this PIN. It only keeps casual visitors out: anyone who reads the
// app's code can find it. A real shop needs a server with a proper login.
const ADMIN_PIN = "1234";
const UNLOCK_KEY = "brewbean_admin";

const wasUnlocked = () => {
  try {
    return sessionStorage.getItem(UNLOCK_KEY) === "1";
  } catch {
    return false;
  }
};

export default function Admin({ orders }) {
  const [unlocked, setUnlocked] = useState(wasUnlocked);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState("live");

  const unlock = (e) => {
    e.preventDefault();
    if (pin !== ADMIN_PIN) return setError("Wrong PIN. Try again.");
    try {
      sessionStorage.setItem(UNLOCK_KEY, "1");
    } catch {
      // storage blocked
    }
    setUnlocked(true);
  };

  const lock = () => {
    try {
      sessionStorage.removeItem(UNLOCK_KEY);
    } catch {
      // storage blocked
    }
    setPin("");
    setError("");
    setUnlocked(false);
  };

  if (!unlocked) {
    return (
      <main className="admin">
        <form className="ad-card ad-lock" onSubmit={unlock}>
          <h1>Admin</h1>
          <label>
            PIN
            <input
              type="password"
              inputMode="numeric"
              autoComplete="off"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
            />
          </label>
          {error && <p className="ad-error" role="alert">{error}</p>}
          <button className="btn btn-green full">Open dashboard</button>
        </form>
      </main>
    );
  }

  return (
    <main className="admin">
      <header className="ad-head">
        <h1>Admin dashboard</h1>
        <button type="button" className="btn btn-outline small" onClick={lock}>
          Lock
        </button>
      </header>

      <div className="ad-tabs">
        {[["live", "Live orders"], ["sales", "Orders & sales"], ["menu", "Menu items"]].map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`tab ${tab === id ? "active" : ""}`}
            aria-pressed={tab === id}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <p className="ad-note">
        Orders and menu changes are saved in this browser only.
      </p>

      {tab === "live" && <LiveOrders orders={orders} />}
      {tab === "sales" && <Overview orders={orders} />}
      {tab === "menu" && <MenuManager />}
    </main>
  );
}
