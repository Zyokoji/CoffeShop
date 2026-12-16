
// Shown after checkout. Receives a snapshot of the placed order, so it
// keeps displaying the receipt even though the cart itself is cleared.
function OrderConfirmation({ order, onClose }) {
  const { number, items, total, itemCount } = order;

  return (
    <section
      className="confirmation"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirmation-title"
      aria-describedby="confirmation-message"
    >
      <span className="confirmation-icon" aria-hidden="true">
        ☕
      </span>

      <h2 id="confirmation-title">Order confirmed!</h2>

      <p className="confirmation-number">Order #{number}</p>

      <p id="confirmation-message" className="confirmation-message">
        Thanks! We're preparing your {itemCount === 1 ? "drink" : "drinks"}.
        Please pick up your order at the counter when your number is called.
      </p>

      <ul className="confirmation-items">
        {items.map((item) => (
          <li key={item.cartId} className="confirmation-item">
            <div>
              <p className="confirmation-item-name">
                {item.quantity} × {item.name}
              </p>
              {item.size && (
                <p className="confirmation-item-details">
                  {[item.size, item.milk, item.sweetness, ...item.extras].join(" · ")}
                </p>
              )}
            </div>

            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </li>
        ))}
      </ul>

      <div className="cart-total confirmation-total">
        <span>Total ({itemCount} {itemCount === 1 ? "item" : "items"})</span>
        <strong>${total.toFixed(2)}</strong>
      </div>

      <button
        type="button"
        className="checkout-button"
        onClick={onClose}
        autoFocus
      >
        Start a New Order
      </button>
    </section>
  );
}

export default OrderConfirmation;
