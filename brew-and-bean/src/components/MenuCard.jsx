export default function MenuCard({ item, onAdd, isFav, onToggleFav }) {
  return (
    <div className="card">
      <div className="card-img-wrap">
        <img className="card-img" src={item.img} alt={item.name} />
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