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
          <a href="#menu" className="btn btn-green">Order now</a>
          <a href="#rewards" className="btn btn-outline-light">Join rewards</a>
        </div>
      </div>

      <div className="hero-image">
        <div className="cup">☕</div>
      </div>
    </section>
  );
}