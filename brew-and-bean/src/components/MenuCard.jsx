import { BESTSELLER_IDS, NON_VEG_IDS } from "../data/tags";

export default function MenuCard({ item, onAdd, isFav, onToggleFav }) {
  const veg = !NON_VEG_IDS.includes(item.id);
  const best = BESTSELLER_IDS.includes(item.id);

  return (
    <div className="card">
      <div className="card-img-wrap">
        <img className="card-img" src={item.img} alt={item.name} />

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