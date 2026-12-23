import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="eyebrow">NEW • WINTER COLLECTION</p>
        <h1>
          Sip into something <span>special.</span>
        </h1>
        <p className="hero-sub">
          Handcrafted espresso, cold brews and seasonal favorites, made fresh
          just for you.
        </p>
        <div className="hero-buttons">
          <Link to="/menu" className="btn btn-green">Order now</Link>
          <Link to="/rewards" className="btn btn-outline-light">Join rewards</Link>
        </div>
      </div>

      <div className="hero-image">
        <div className="cup">☕</div>
      </div>
    </section>
  );
}