
import { useState } from "react";
import "./Checkout.css";

function Checkout({ cart, clearCart }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="checkout-success">
        <div className="success-icon">✓</div>
        <h1>Order Placed Successfully!</h1>
        <p>Thank you, {name}!</p>
        <p>Your delicious food is on its way.</p>
        <a href="/">Continue Shopping</a>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>
      <p className="checkout-subtitle">
        Complete your details to place your order.
      </p>

      <div className="checkout-content">
        <form onSubmit={handlePlaceOrder} className="checkout-form">
          <h2>Delivery Details</h2>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            pattern="[0-9]{10}"
            title="Enter a 10-digit phone number"
            required
          />

          <label>Delivery Address</label>
          <textarea
            placeholder="Enter your complete delivery address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <h2>Payment Method</h2>

          <label className="payment-option">
            <input
              type="radio"
              value="Cash on Delivery"
              checked={payment === "Cash on Delivery"}
              onChange={(e) => setPayment(e.target.value)}
            />
            Cash on Delivery
          </label>

          <label className="payment-option">
            <input
              type="radio"
              value="UPI"
              checked={payment === "UPI"}
              onChange={(e) => setPayment(e.target.value)}
            />
            UPI Payment
          </label>

          <button type="submit" className="place-order-btn">
            Place Order
          </button>
        </form>

        <div className="checkout-summary">
          <h2>Your Order</h2>

          {cart.map((item) => (
            <div className="checkout-item" key={item._id}>
              <span>{item.name} × {item.quantity}</span>
              <span>₹{Number(item.price) * item.quantity}</span>
            </div>
          ))}

          <hr />

          <div className="checkout-total">
            <strong>Total Amount</strong>
            <strong>₹{total}</strong>
          </div>

          <p className="payment-note">
            Payment method: {payment}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
