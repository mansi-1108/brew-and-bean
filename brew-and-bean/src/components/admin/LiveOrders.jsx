import { useState } from "react";
import { useStatuses, setStatus, activeOrders, STEPS } from "../../data/orderStatus";
import { serviceSummary } from "../../data/fulfillment";

const label = (id) => STEPS.find((s) => s.id === id).label;

// The counter screen: move each order along as it is made and collected
export default function LiveOrders({ orders }) {
  const statuses = useStatuses();
  const [last, setLast] = useState(null); // for "Undo"

  const active = activeOrders(orders, statuses).reverse(); // oldest first

  const move = (id, from, to) => {
    setStatus(id, to);
    setLast({ id, from, to });
  };

  return (
    <>
      {last && (
        <p className="ad-message" role="status">
          {last.id} marked {label(last.to)}.{" "}
          <button
            type="button"
            className="ad-link"
            onClick={() => {
              setStatus(last.id, last.from);
              setLast(null);
            }}
          >
            Undo
          </button>
        </p>
      )}

      <div className="ad-live">
        {["preparing", "ready"].map((column) => {
          const list = active.filter((o) => statuses[o.id] === column);
          const next = column === "preparing" ? "ready" : "picked";
          return (
            <section key={column}>
              <h2>
                {label(column)} ({list.length})
              </h2>
              {list.length === 0 && <p className="ad-empty">No orders here.</p>}
              {list.map((o) => {
                const service = serviceSummary(o.fulfillment, o.date);
                return (
                  <article className="ad-card" key={o.id}>
                    <strong>{o.id}</strong> · {o.customer}
                    {service && (
                      <p>
                        {service.icon} {service.title}: {service.detail}
                      </p>
                    )}
                    <ul>
                      {o.items.map((p) => (
                        <li key={p.key}>
                          {p.qty} × {p.name}
                          {p.extras?.length > 0 && (
                            <small> ({p.extras.map((x) => x.label).join(", ")})</small>
                          )}
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className="btn btn-green full"
                      onClick={() => move(o.id, column, next)}
                    >
                      Mark {label(next)}
                    </button>
                  </article>
                );
              })}
            </section>
          );
        })}
      </div>
    </>
  );
}
