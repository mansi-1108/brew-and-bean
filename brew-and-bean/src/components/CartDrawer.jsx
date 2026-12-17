import { describeOptions } from "../data/options";
import { REWARDS, isUnlocked } from "../data/rewards";
import StarProgress from "./StarProgress";

export default function CartDrawer({
  open,
  cart,
  onClose,
  onChangeQty,
  onClear,
  onCheckout,
  account,
  summary,
  rewardId,
  onPickReward,
  onSignIn,
}) {
  // rewards that are unlocked AND can be used on what is in the cart
  const usable = REWARDS.filter(
    (r) => isUnlocked(r, account) && r.discount(cart) > 0
  );

  return (
    <>
      <div className={`overlay ${open ? "show" : ""}`} onClick={onClose} />
      <aside className={`drawer ${open ? "open" : ""}`}>
        <div className="drawer-head">
          <h3>Your Order</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="drawer-body">
          {cart.length === 0 ? (
            <p className="empty">Your cart is empty. Add something tasty! ☕</p>
          ) : (
            cart.map((p) => (
              <div className="cart-row" key={p.key}>
                <img className="cart-img" src={p.img} alt={p.name} />
                <div className="cart-info">
                  <strong>{p.name}</strong>
                  {p.options && (
                    <span className="cart-opts">
                      {describeOptions(p.options).map((o) => o.label).join(" · ")}
                    </span>
                  )}
                  <small>{p.price.toFixed(2)}</small>
                </div>
                <div className="qty">
                  <button onClick={() => onChangeQty(p.key, -1)}>−</button>
                  <span>{p.qty}</span>
                  <button onClick={() => onChangeQty(p.key, 1)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer-foot">
            {account ? (
              <div className="cart-rewards">
                <StarProgress stars={account.stars} />
                {usable.length > 0 && (
                  <label className="reward-pick">
                    Use a reward
                    <select
                      value={summary.rewardId ?? ""}
                      onChange={(e) => onPickReward(e.target.value)}
                    >
                      <option value="">No reward</option>
                      {usable.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.label}
                          {r.stars > 0 ? ` (${r.stars} stars)` : ""}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                <p className="cart-hint">
                  This order earns ⭐ {summary.starsEarned}
                </p>
              </div>
            ) : (
              <p className="cart-hint cart-rewards">
                <button type="button" className="link-btn" onClick={onSignIn}>
                  Sign in
                </button>{" "}
                to earn stars on this order.
              </p>
            )}

            {summary.discount > 0 && (
              <>
                <div className="cart-line">
                  <span>Items</span>
                  <span>{summary.subtotal.toFixed(2)}</span>
                </div>
                <div className="cart-line discount">
                  <span>Reward</span>
                  <span>−{summary.discount.toFixed(2)}</span>
                </div>
              </>
            )}
            <div className="total">
              <span>Subtotal</span>
              <strong>{(summary.subtotal - summary.discount).toFixed(2)}</strong>
            </div>
            <button className="btn btn-green full" onClick={onCheckout}>
              Checkout & get bill
            </button>
            <button className="btn btn-outline full" onClick={onClear}>
              Clear cart
            </button>
          </div>
        )}
      </aside>
    </>
  );
}