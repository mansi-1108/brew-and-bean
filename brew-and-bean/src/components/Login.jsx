import { useState } from "react";
import "./Login.css";

const PERKS = [
  { icon: "⭐", text: "Earn stars on every order" },
  { icon: "🎁", text: "Free drink on your birthday" },
  { icon: "🚀", text: "Order ahead and skip the line" },
];

export default function Login({ onBack, onLogin, initialMode = "signin" }) {
  const [mode, setMode] = useState(initialMode); // "signin" | "signup"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  const isSignup = mode === "signup";

  const switchMode = (m) => {
    setMode(m);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup && !name.trim()) {
      return setError("Please enter your name.");
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return setError("Please enter a valid email address.");
    }
    if (password.length < 6) {
      return setError("Password must be at least 6 characters.");
    }

    setError("");
    onLogin({
      name: isSignup ? name.trim() : email.split("@")[0],
      email,
      remember,
      isSignup,
    });
  };

  return (
    <div className="auth">
      {/* ===== Left: brand panel ===== */}
      <aside className="auth-side">
        <span className="a-blob a-blob-1" />
        <span className="a-blob a-blob-2" />
        <span className="a-bean a-bean-1">🫘</span>
        <span className="a-bean a-bean-2">🫘</span>
        <span className="a-bean a-bean-3">🫘</span>

        <div className="side-content">
          <div className="side-logo">
            <span className="side-logo-circle">☕</span>
            <span>Brew & Bean</span>
          </div>

          <h1>
            Your daily cup,
            <br />
            <span>just a sign in away.</span>
          </h1>
          <p className="side-sub">
            Join Brew & Bean Rewards and make every sip count.
          </p>

          <ul className="perk-list">
            {PERKS.map((p) => (
              <li key={p.text}>
                <span className="perk-dot">{p.icon}</span>
                {p.text}
              </li>
            ))}
          </ul>
        </div>

        <p className="side-foot">☕ Handcrafted coffee, every day.</p>
      </aside>

      {/* ===== Right: form ===== */}
      <main className="auth-main">
        <button className="back-btn" onClick={onBack}>
          ← Back to home
        </button>

        <div className="auth-card">
          <div className="auth-badge">☕</div>
          <h2>{isSignup ? "Create your account" : "Welcome back"}</h2>
          <p className="auth-sub">
            {isSignup
              ? "Join today and get a free drink on your first order."
              : "Sign in to collect stars and order ahead."}
          </p>

          <div className="auth-tabs">
            <button
              type="button"
              className={!isSignup ? "active" : ""}
              onClick={() => switchMode("signin")}
            >
              Sign in
            </button>
            <button
              type="button"
              className={isSignup ? "active" : ""}
              onClick={() => switchMode("signup")}
            >
              Create account
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {isSignup && (
              <div className="field">
                <label htmlFor="name">Full name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}

            <div className="field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="pw-wrap">
                <input
                  id="password"
                  type={show ? "text" : "password"}
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="pw-toggle"
                  onClick={() => setShow(!show)}
                >
                  {show ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {!isSignup && (
              <div className="row-between">
                <label className="check">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
                <a href="#" className="link">Forgot password?</a>
              </div>
            )}

            {error && <p className="auth-error">⚠️ {error}</p>}

            <button type="submit" className="submit-btn">
              {isSignup ? "Create account" : "Sign in"}
            </button>
          </form>

          <div className="divider"><span>or continue with</span></div>

          <div className="social-row">
            <button type="button" className="social-btn">
              <b className="g">G</b> Google
            </button>
            <button type="button" className="social-btn">
              <b></b> Apple
            </button>
          </div>

          <p className="switch-text">
            {isSignup ? "Already a member?" : "New to Brew & Bean?"}{" "}
            <button
              type="button"
              className="link-btn"
              onClick={() => switchMode(isSignup ? "signin" : "signup")}
            >
              {isSignup ? "Sign in" : "Join now"}
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}