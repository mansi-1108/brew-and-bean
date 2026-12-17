export default function MenuSkeleton({ count = 6 }) {
  return (
    <div className="grid" aria-busy="true" aria-label="Loading menu">
      {Array.from({ length: count }).map((_, i) => (
        <div className="card skeleton-card" key={i} style={{ "--i": i }}>
          <div className="sk sk-img" />
          <div className="sk sk-line sk-title" />
          <div className="sk sk-line sk-w90" />
          <div className="sk sk-line sk-w60" />
          <div className="sk-bottom">
            <div className="sk sk-price" />
            <div className="sk sk-btn" />
          </div>
        </div>
      ))}
    </div>
  );
}