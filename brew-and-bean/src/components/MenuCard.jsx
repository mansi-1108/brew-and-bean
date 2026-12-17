import { useState, useRef, useEffect } from "react";
import { BESTSELLER_IDS, NON_VEG_IDS } from "../data/tags";

export default function MenuCard({ item, index = 0, onAdd, isFav, onToggleFav }) {
  const veg = !NON_VEG_IDS.includes(item.id);
  const best = BESTSELLER_IDS.includes(item.id);

  // image fade-in: the shimmer shows until the photo has loaded
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <div className="card" style={{ "--i": index }}>
      <div className={`card-img-wrap ${loaded ? "" : "loading"}`}>
        <img
          ref={imgRef}
          className={`card-img ${loaded ? "is-loaded" : ""}`}
          src={item.img}
          alt={item.name}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
        />

        {/* veg / non-veg mark */}
        <span
          className={`diet ${veg ? "veg" : "nonveg"}`}
          title={veg ? "Vegetarian" : "Non-vegetarian"}
        >
          <i />
        </span>

        {/* bestseller badge */}
        {best && <span className="badge-best">🔥 Bestseller</span>}

        <button
          type="button"
          className={`fav-btn ${isFav ? "on" : ""}`}
          onClick={() => onToggleFav(item.id)}
          aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFav}
        >
          {isFav ? "♥" : "♡"}
        </button>
      </div>

      <h3>{item.name}</h3>
      <p>{item.desc}</p>
      <div className="card-bottom">
        <span className="price">{item.price.toFixed(2)}</span>
        <button className="btn btn-green small" onClick={() => onAdd(item)}>
          + Add
        </button>
      </div>
    </div>
  );
}