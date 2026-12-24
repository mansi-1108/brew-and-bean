import "./OrderHistory.css";
import "./Checkout.css";
import { serviceSummary } from "../data/fulfillment";
import { useStatuses } from "../data/orderStatus";
import StatusSteps from "./StatusSteps";

const formatDate = (iso) =>
  new Date(iso).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

export default function OrderHistory({ orders, account, onOpen, onBrowse, onSignIn }) {
  const statuses = useStatuses(); // updates by itself

  return (
    <main className="orders">
      <h2>My Orders</h2>
      <p className="orders-sub">
        {account
          ? `Past bills for ${account.name}`
          : "Orders placed as a guest on this device"}
      </p>

      {!account && (
        <p className="orders-note">
          Ordered while signed in?{" "}
          <button type="button" onClick={onSignIn}>
            Sign in
          </button>{" "}
          to see those bills.
        </p>
      )}

      {orders.length === 0 ? (
        <div className="orders-empty">
          <div>🧾</div>
          <h3>No orders yet</h3>
          <p>Your bills will appear here after you check out.</p>
          <button type="button" className="btn btn-green" onClick={onBrowse}>
            Browse the menu
          </button>
        </div>
      ) : (
        <ul className="orders-list">
          {orders.map((o) => {
            const service = serviceSummary(o.fulfillment, o.date);
            return (
            <li className="order-card" key={o.id}>
              <div className="order-top">
                <strong>{o.id}</strong>
                <span>{formatDate(o.date)}</span>
              </div>
              {service && (
                <p className="order-service">
                  {service.icon} {service.title} · {service.detail}
                </p>
              )}
              <StatusSteps status={statuses[o.id]} />
              <p className="order-items">
                {o.items.map((p) => `${p.qty} × ${p.name}`).join(", ")}
              </p>
              <div className="order-bottom">
                <span className="order-total">{o.total.toFixed(2)}</span>
                {o.starsEarned > 0 && (
                  <span className="order-stars">⭐ +{o.starsEarned}</span>
                )}
                <button type="button" className="btn btn-green small" onClick={() => onOpen(o)}>
                  View / print bill
                </button>
              </div>
            </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
