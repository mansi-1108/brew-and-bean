import { useEffect, useState } from "react";
import BarChart from "./BarChart";
import { ordersOn, totalsFor, lastDays, byHour, topItems } from "../../data/sales";
import { serviceSummary } from "../../data/fulfillment";

export default function Overview({ orders }) {
  const [now, setNow] = useState(() => new Date());

  // so "today" moves on at midnight
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const today = ordersOn(orders, now).sort((a, b) => b.date.localeCompare(a.date));
  const t = totalsFor(today);
  const tiles = [
    ["Sales today (incl. GST)", t.sales.toFixed(2)],
    ["Orders today", t.count],
    ["Average order", t.average.toFixed(2)],
    ["Items sold today", t.items],
  ];

  return (
    <>
      <div className="ad-tiles">
        {tiles.map(([label, value]) => (
          <div className="ad-card ad-tile" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <div className="ad-charts">
        <BarChart title="Sales, last 7 days" data={lastDays(orders, now)} />
        <BarChart title="Today's sales by hour" data={byHour(today)} />
        <BarChart
          title="Best sellers today (quantity)"
          data={topItems(today)}
          format={String}
          horizontal
        />
      </div>

      <div className="ad-card">
        <h2>Today's orders</h2>
        {today.length === 0 ? (
          <p className="ad-empty">No orders yet today.</p>
        ) : (
          <div className="ad-scroll">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Items</th>
                  <th className="num">Total</th>
                </tr>
              </thead>
              <tbody>
                {today.map((o) => {
                  const service = serviceSummary(o.fulfillment, o.date);
                  return (
                    <tr key={o.id}>
                      <td>
                        {new Date(o.date).toLocaleTimeString("en-IN", {
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </td>
                      <td>{o.id}</td>
                      <td>{o.customer}</td>
                      <td>{service ? `${service.title}: ${service.detail}` : "-"}</td>
                      <td>{o.items.map((p) => `${p.qty} × ${p.name}`).join(", ")}</td>
                      <td className="num">{o.total.toFixed(2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
