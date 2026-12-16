export default function MenuCard({ item, onAdd }) {
  return (
    <div className="card">
      <img className="card-img" src={item.img} alt={item.name} />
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