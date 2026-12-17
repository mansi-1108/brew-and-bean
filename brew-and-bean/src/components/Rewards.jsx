import { useState } from "react";
import StarProgress from "./StarProgress";
import { REWARDS, STARS_PER_100, isUnlocked } from "../data/rewards";
import "./Rewards.css";

const PERKS = [
  {
    icon: "⭐",
    title: "Earn Stars",
    text: "Get stars on every purchase.",
    more: [
      `Earn ${STARS_PER_100} stars for every 100 spent`,
      "Double stars every Wednesday",
      "Your stars don't expire",
    ],
  },
  {
    icon: "🎁",
    title: "Free Treats",
    text: "Redeem stars for drinks and food.",
    more: [
      "25 stars: a free extra espresso shot",
      "50 stars: a free black coffee",
      "150 stars: any drink or bakery item",
    ],
  },
  {
    icon: "🚀",
    title: "Order Ahead",
    text: "Skip the line and pick up fast.",
    more: [
      "Order from your phone in seconds",
      "Pick up at the counter, no waiting",
      "Reorder your favorites with one tap",
    ],
  },
];

export default function Rewards({ account, onJoin }) {
  const [open, setOpen] = useState(null);

  const toggle = (title) => setOpen(open === title ? null : title);
  const ready = REWARDS.filter((r) => isUnlocked(r, account));

  return (
    <section className="rewards" id="rewards">
      <h2>Brew & Bean Rewards</h2>
      <p className="section-sub light">
        Join today and get a free drink on your first order.
      </p>

      <div className="perks">
        {PERKS.map((p) => (
          <button
            type="button"
            key={p.title}
            className={`perk ${open === p.title ? "open" : ""}`}
            onClick={() => toggle(p.title)}
          >
            <div className="perk-icon">{p.icon}</div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>

            <ul className="perk-more">
              {p.more.map((m) => (
                <li key={m}>✓ {m}</li>
              ))}
            </ul>

            <span className="perk-hint">
              {open === p.title ? "Show less ▲" : "Learn more ▼"}
            </span>
          </button>
        ))}
      </div>

      {account ? (
        <div className="member-card">
          <h3>Welcome, {account.name}!</h3>
          <StarProgress stars={account.stars} />
          {ready.length > 0 && (
            <>
              <ul className="ready-list">
                {ready.map((r) => (
                  <li key={r.id}>✓ {r.label}</li>
                ))}
              </ul>
              <p className="member-note">Choose your reward in the cart.</p>
            </>
          )}
        </div>
      ) : (
        <button className="btn btn-gold" onClick={onJoin}>
          Join now
        </button>
      )}
    </section>
  );
}