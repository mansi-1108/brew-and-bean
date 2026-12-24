import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useStatuses, activeOrders } from "../data/orderStatus";
import StatusSteps from "./StatusSteps";
import "./OrderStatus.css";

// Floating card that follows the customer's latest order,
// and sends a message when it is ready or picked up.
export default function OrderTracker({ orders, onNotify }) {
  const statuses = useStatuses();
  const { pathname } = useLocation();
  const previous = useRef(statuses);
  const [closed, setClosed] = useState(""); // which order + status was closed

  useEffect(() => {
    orders.forEach((o) => {
      const before = previous.current[o.id];
      const now = statuses[o.id];
      // no customer messages on the admin screen
      if (before === now || pathname === "/admin") return;
      if (now === "ready") onNotify(`Order ${o.id} is ready!`, "🔔");
      if (now === "picked") onNotify(`Order ${o.id} picked up. Enjoy!`, "✅");
    });
    previous.current = statuses;
    // only a status change should send a message
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statuses]);

  const active = activeOrders(orders, statuses);
  // show a ready order first, otherwise the newest one
  const order = active.find((o) => statuses[o.id] === "ready") || active[0];

  // My Orders already shows the status, and admin has its own screen
  if (!order || pathname === "/orders" || pathname === "/admin") return null;
  const mark = `${order.id}-${statuses[order.id]}`;
  if (closed === mark) return null;

  return (
    <aside className="os-tracker" aria-live="polite">
      <div className="os-top">
        <strong>Order {order.id}</strong>
        <Link to="/orders">
          {active.length > 1 ? `View all (${active.length})` : "View"}
        </Link>
        <button type="button" onClick={() => setClosed(mark)} aria-label="Hide order status">
          ✕
        </button>
      </div>
      <StatusSteps status={statuses[order.id]} />
    </aside>
  );
}
