import { Link } from "react-router-dom";

const STATS = [
  { num: "10+", label: "Signature drinks" },
  { num: "20 hrs", label: "Cold brew steeped" },
  { num: "100%", label: "Ethically sourced" },
  { num: "5k+", label: "Happy customers" },
];

const VALUES = [
  { icon: "🌱", title: "Ethically Sourced", text: "Beans bought from farmers who are paid fairly.", color: "mint" },
  { icon: "🔥", title: "Roasted With Care", text: "Small batches, roasted fresh for rich flavor.", color: "caramel" },
  { icon: "💚", title: "Served With A Smile", text: "Every cup is a little moment of warmth.", color: "blush" },
];

export default function About() {
  return (
    <section className="story" id="about">
      {/* floating decorative shapes */}
      <span className="blob blob-1" />
      <span className="blob blob-2" />
      <span className="blob blob-3" />
      <span className="bean bean-1">☕</span>
      <span className="bean bean-2">🫘</span>
      <span className="bean bean-3">🫘</span>

      <div className="story-inner">
        <p className="story-eyebrow">OUR STORY</p>
        <h2 className="story-title">
          Where every cup tells <span>a story</span>
        </h2>

        <div className="story-card">
          <div className="story-visual">
            <div className="story-circle">☕</div>
            <span className="tag tag-1">Fresh roasted</span>
            <span className="tag tag-2">Made with love</span>
          </div>

          <div className="story-text">
            <h3>It started with a simple idea</h3>
            <p>
              We believe great coffee brings people together. Every cup is made
              from ethically sourced beans, roasted with care and served with a
              smile.
            </p>
            <p>
              From the first sip of a morning latte to a late-night cold brew,
              we want every moment to feel a little warmer.
            </p>
            <Link to="/menu" className="btn btn-green">Explore our menu</Link>
          </div>
        </div>

        <div className="stats">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <strong>{s.num}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="values">
          {VALUES.map((v) => (
            <div className={`value ${v.color}`} key={v.title}>
              <div className="value-icon">{v.icon}</div>
              <h4>{v.title}</h4>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}