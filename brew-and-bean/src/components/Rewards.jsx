import { useState } from "react";

const PERKS = [
  {
    icon: "⭐",
    title: "Earn Stars",
    text: "Get stars on every purchase.",
    more: [
      "Earn 2 stars for every purchase",
      "Bonus stars on double-star days",
      "Stars never expire while you're active",
    ],
  },
  {
    icon: "🎁",
    title: "Free Treats",
    text: "Redeem stars for drinks and food.",
    more: [
      "25 stars: add an extra espresso shot",
      "50 stars: a free brewed coffee",
      "150 stars: a handcrafted drink or bakery item",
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

export default function Rewards({ user, onJoin }) {
  const [open, setOpen] = useState(null);

  const toggle = (title) => setOpen(open === title ? null : title);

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

      {user ? (
        <div className="member-badge">
          ✓ You're a member, welcome {user}! Your first drink is on us ☕
        </div>
      ) : (
        <button className="btn btn-gold" onClick={onJoin}>
          Join now
        </button>
      )}
    </section>
  );
}