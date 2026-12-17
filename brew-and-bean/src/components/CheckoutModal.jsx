import { useState, useEffect } from "react";
import {
  SERVICE_TYPES,
  TABLE_COUNT,
  READY_MIN,
  buildPickupSlots,
  isOpenAt,
  plusMinutes,
  dayLabel,
  formatTime,
  whenText,
} from "../data/fulfillment";
import "./Checkout.css";

const TYPE_KEY = "brewbean_service_type";

// remember the last choice so repeat customers save a tap
const loadType = () => {
  try {
    const saved = localStorage.getItem(TYPE_KEY);
    return SERVICE_TYPES.some((t) => t.id === saved) ? saved : "dinein";
  } catch {
    return "dinein";
  }
};

export default function CheckoutModal({
  total,
  itemCount,
  couponDiscount = 0,
  coupon = null,
  couponProblem = "",
  onApplyCoupon,
  onRemoveCoupon,
  onClose,
  onConfirm,
}) {
  const [type, setType] = useState(loadType);
  const [table, setTable] = useState(null);
  const [slots, setSlots] = useState(() => buildPickupSlots(new Date()));
  const [openNow] = useState(() => isOpenAt(new Date()));
  // "asap" or an ISO time. If the cafe is closed, start with the first slot.
  const [pickup, setPickup] = useState(() =>
    isOpenAt(new Date()) ? "asap" : buildPickupSlots(new Date())[0] || null
  );
  const [error, setError] = useState("");
  const [code, setCode] = useState(""); // coupon being typed
  const [couponMsg, setCouponMsg] = useState("");

  // Esc closes the popup and the page behind it does not scroll
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  const chooseType = (id) => {
    setType(id);
    setError("");
  };

  const ready =
    type === "dinein" ? table !== null : type === "pickup" ? pickup !== null : true;

  const hint =
    type === "dinein" && table === null
      ? "Choose your table number to continue"
      : type === "pickup" && pickup === null
      ? "Choose a pickup time to continue"
      : "";

  const submitCoupon = () => {
    const result = onApplyCoupon(code);
    if (result.ok) {
      setCode("");
      setCouponMsg("");
    } else {
      setCouponMsg(result.message);
    }
  };

  const confirm = () => {
    if (!ready) return;
    const now = new Date();
    try {
      localStorage.setItem(TYPE_KEY, type);
    } catch {
      // storage blocked
    }

    if (type === "dinein") {
      onConfirm({ type, table, when: null, asap: false, readyBy: null });
      return;
    }

    if (type === "takeaway") {
      onConfirm({
        type,
        table: null,
        when: null,
        asap: false,
        readyBy: plusMinutes(now, READY_MIN.takeaway),
      });
      return;
    }

    // pickup
    if (pickup === "asap") {
      onConfirm({
        type,
        table: null,
        when: null,
        asap: true,
        readyBy: plusMinutes(now, READY_MIN.pickupAsap),
      });
      return;
    }

    // a time picked earlier may have passed while the popup stayed open
    if (new Date(pickup).getTime() < now.getTime() + 5 * 60000) {
      const fresh = buildPickupSlots(now);
      setSlots(fresh);
      setPickup(openNow ? "asap" : fresh[0] || null);
      setError("That pickup time has passed. Please choose a new one.");
      return;
    }

    onConfirm({ type, table: null, when: pickup, asap: false, readyBy: null });
  };

  return (
    <div className="co-overlay" onClick={onClose}>
      <div
        className="co-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Choose how you want your order"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="co-head">
          <div>
            <h3>How would you like your order?</h3>
            <p>
              {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
            </p>
          </div>
          <button
            type="button"
            className="co-close"
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="co-body">
          {/* Order type */}
          <div className="co-types" role="radiogroup" aria-label="Order type">
            {SERVICE_TYPES.map((t) => (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={type === t.id}
                className={`co-type ${type === t.id ? "on" : ""}`}
                onClick={() => chooseType(t.id)}
              >
                <span className="ico">{t.icon}</span>
                <strong>{t.label}</strong>
                <span className="sub">{t.hint}</span>
              </button>
            ))}
          </div>

          {/* Dine-in: table */}
          {type === "dinein" && (
            <div className="co-panel">
              <h4>Choose your table</h4>
              <div className="co-tables">
                {Array.from({ length: TABLE_COUNT }).map((_, i) => {
                  const n = i + 1;
                  return (
                    <button
                      key={n}
                      type="button"
                      className={`co-table ${table === n ? "on" : ""}`}
                      onClick={() => setTable(n)}
                      aria-pressed={table === n}
                    >
                      {n}
                      <small>TABLE</small>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Takeaway: info */}
          {type === "takeaway" && (
            <div className="co-panel">
              <div className="co-info">
                <span>🥡</span>
                <p>
                  We'll pack your order to go. It will be ready at the counter in
                  about <b>{READY_MIN.takeaway} minutes</b>.
                </p>
              </div>
            </div>
          )}

          {/* Pickup: time */}
          {type === "pickup" && (
            <div className="co-panel">
              <h4>Choose a pickup time</h4>

              {!openNow && (
                <div className="co-note">
                  We're closed right now.
                  {slots[0] ? ` Pickup times start ${whenText(slots[0])}.` : ""}
                </div>
              )}

              <div className="co-slots">
                {openNow && (
                  <button
                    type="button"
                    className={`co-slot ${pickup === "asap" ? "on" : ""}`}
                    onClick={() => {
                      setPickup("asap");
                      setError("");
                    }}
                    aria-pressed={pickup === "asap"}
                  >
                    ASAP
                    <small>about {READY_MIN.pickupAsap} min</small>
                  </button>
                )}

                {slots.map((iso) => {
                  const day = dayLabel(iso);
                  return (
                    <button
                      key={iso}
                      type="button"
                      className={`co-slot ${pickup === iso ? "on" : ""}`}
                      onClick={() => {
                        setPickup(iso);
                        setError("");
                      }}
                      aria-pressed={pickup === iso}
                    >
                      {formatTime(iso)}
                      {day !== "Today" && <small>{day}</small>}
                    </button>
                  );
                })}
              </div>

              {slots.length === 0 && !openNow && (
                <div className="co-note">No pickup times are available right now.</div>
              )}
            </div>
          )}

          {/* Coupon */}
          <div className="co-coupon">
            <h4>Coupon code</h4>

            {coupon ? (
              <div className="co-coupon-applied">
                <span className="co-coupon-icon">🏷️</span>
                <div>
                  <strong>{coupon.code}</strong>
                  <span>
                    {coupon.label}
                    {couponDiscount > 0 && ` · you save ${couponDiscount.toFixed(2)}`}
                  </span>
                </div>
                <button type="button" onClick={onRemoveCoupon}>
                  Remove
                </button>
              </div>
            ) : (
              <>
                <div className="co-coupon-row">
                  <input
                    type="text"
                    value={code}
                    placeholder="Enter code"
                    aria-label="Coupon code"
                    autoCapitalize="characters"
                    autoComplete="off"
                    spellCheck={false}
                    onChange={(e) => {
                      setCode(e.target.value.toUpperCase());
                      setCouponMsg("");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        submitCoupon();
                      }
                    }}
                  />
                  <button type="button" className="co-apply" onClick={submitCoupon}>
                    Apply
                  </button>
                </div>

                {(couponMsg || couponProblem) && (
                  <p className="co-coupon-msg" role="alert">
                    {couponMsg || couponProblem}
                  </p>
                )}
                <p className="co-coupon-tip">
                  Try <b>WELCOME10</b> for 10% off your bill.
                </p>
              </>
            )}
          </div>

          {error && <p className="co-error">⚠️ {error}</p>}
          {hint && <p className="co-hint">{hint}</p>}
        </div>

        <div className="co-foot">
          <div className="co-total">
            <span>Total</span>
            <strong>{Number(total).toFixed(2)}</strong>
            {couponDiscount > 0 && (
              <small className="co-save">You save {couponDiscount.toFixed(2)}</small>
            )}
          </div>
          <button
            type="button"
            className="co-confirm"
            onClick={confirm}
            disabled={!ready}
          >
            Place order
          </button>
        </div>
      </div>
    </div>
  );
}