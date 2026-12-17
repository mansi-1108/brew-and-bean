import { describeOptions } from "../data/options";

export default function CartDrawer({ open, cart, onClose, onChangeQty, onClear, onCheckout }) {
  const subtotal = cart.reduce((sum, p) => sum + p.price * p.qty, 0);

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
            <div className="total">
              <span>Subtotal</span>
              <strong>{subtotal.toFixed(2)}</strong>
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