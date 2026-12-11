
import { Link, useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart({
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
}) {
  const navigate = useNavigate();

  const cartTotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <div className="cart-heading">
        <span className="cart-heading-label">YOUR FOOD SELECTION</span>
        <h1>My Cart <span>🛒</span></h1>
        <p>Review your delicious choices before checkout.</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🍽️</div>
          <h2>Your cart is empty!</h2>
          <p>Add some delicious food to continue.</p>
          <Link className="continue-shopping-btn" to="/">
            Explore Menu
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item._id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>

                  <p className="cart-item-unit-price">
                    ₹{item.price} <span>/ item</span>
                  </p>

                  <div className="quantity-controls">
                    <button
                      type="button"
                      className="quantity-btn minus-btn"
                      onClick={() => decreaseQuantity(item._id)}
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      −
                    </button>

                    <span className="quantity-number">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      className="quantity-btn plus-btn"
                      onClick={() => increaseQuantity(item._id)}
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove Item
                  </button>
                </div>

                <div className="cart-item-total">
                  <span>Item Total</span>
                  <strong>
                    ₹{Number(item.price) * item.quantity}
                  </strong>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <span className="summary-label">PAYMENT SUMMARY</span>
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <strong>
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </strong>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>₹{cartTotal}</strong>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Total Amount</span>
              <strong>₹{cartTotal}</strong>
            </div>

            <button
              type="button"
              className="place-order-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
              <span> → </span>
            </button>

            <Link to="/" className="back-to-menu">
              ← Continue Shopping
            </Link>

            <p className="secure-note">
              ♡ Fresh food, delivered with care.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
