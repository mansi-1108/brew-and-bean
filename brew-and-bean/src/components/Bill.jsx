import "./Bill.css";
import "./Checkout.css";
import { serviceSummary } from "../data/fulfillment";

const CURRENCY = ""; // set to "₹" if you want a currency symbol on the bill

const fmt = (n) => `${CURRENCY}${n.toFixed(2)}`;

export default function Bill({ order, onClose }) {
  if (!order) return null;

  const { subtotal, discount, tax, total } = order;
  const service = serviceSummary(order.fulfillment, order.date);
  const totalItems = order.items.reduce((sum, p) => sum + p.qty, 0);

  const d = new Date(order.date);
  const dateText = d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const timeText = d.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="bill-overlay">
      <div className="bill-wrap">
        <div className="bill-print receipt">
          {/* Header */}
          <div className="r-head">
            <div className="r-logo">☕</div>
            <h2>Brew & Bean</h2>
            <p>Handcrafted coffee, every day</p>
            <p>Mumbai, India · hello@brewandbean.com</p>
          </div>

          <div className="r-dash" />

          {/* Order info */}
          <div className="r-info">
            <div><span>Order No.</span><strong>{order.id}</strong></div>
            <div><span>Date</span><strong>{dateText}</strong></div>
            <div><span>Time</span><strong>{timeText}</strong></div>
            <div><span>Customer</span><strong>{order.customer}</strong></div>
          </div>

          {/* Dine-in table / takeaway / pickup time (old bills don't have this) */}
          {service && (
            <div className="r-service">
              <span className="r-service-icon">{service.icon}</span>
              <div>
                <strong>{service.title}</strong>
                <span className="r-service-detail">{service.detail}</span>
              </div>
            </div>
          )}

          <div className="r-dash" />

          {/* Items */}
          <table className="r-table">
            <thead>
              <tr>
                <th className="left">Item</th>
                <th>Qty</th>
                <th>Price</th>
                <th className="right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((p) => (
                <tr key={p.key}>
                  <td className="left">
                    {p.name}
                    {p.extras.length > 0 && (
                      <ul className="r-opts">
                        {p.extras.map((o) => (
                          <li key={o.label}>
                            {o.label}
                            {o.price > 0 && ` (+${fmt(o.price)})`}
                          </li>
                        ))}
                      </ul>
                    )}
                  </td>
                  <td>{p.qty}</td>
                  <td>{fmt(p.price)}</td>
                  <td className="right">{fmt(p.price * p.qty)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="r-dash" />

          {/* Totals */}
          <div className="r-totals">
            <div><span>Items</span><span>{totalItems}</span></div>
            <div><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
            {discount > 0 && (
              <div><span>{order.rewardLabel}</span><span>-{fmt(discount)}</span></div>
            )}
            {order.couponDiscount > 0 && order.coupon && (
              <div>
                <span>Coupon {order.coupon.code} ({order.coupon.percent}%)</span>
                <span>-{fmt(order.couponDiscount)}</span>
              </div>
            )}
            <div><span>GST ({order.taxRate * 100}%)</span><span>{fmt(tax)}</span></div>
            <div className="grand">
              <span>Total</span>
              <span>{fmt(total)}</span>
            </div>
          </div>

          <div className="r-dash" />

          {order.starsBalance !== null && (
            <>
              <div className="r-totals">
                {order.starsSpent > 0 && (
                  <div><span>Stars used</span><span>-{order.starsSpent}</span></div>
                )}
                <div><span>Stars earned</span><span>+{order.starsEarned}</span></div>
                <div><span>Star balance</span><strong>⭐ {order.starsBalance}</strong></div>
              </div>
              <div className="r-dash" />
            </>
          )}

          <div className="r-foot">
            <p>Thank you for your order! ☕</p>
            <p className="small">Please visit us again</p>
            <div className="barcode" />
            <p className="small">{order.id}</p>
          </div>
        </div>

        {/* Buttons (hidden when printing) */}
        <div className="bill-actions">
          <button className="btn btn-outline" onClick={() => window.print()}>
            🖨️ Print / Save PDF
          </button>
          <button className="btn btn-green" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}