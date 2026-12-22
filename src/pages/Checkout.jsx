
import React, { useState } from "react";
import "./Checkout.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {

  const navigate = useNavigate();

  const {
    cart,
    cartTotal,
    clearCart
  } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const placeOrder = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(form.pincode)) {
      setError("Enter a valid 6-digit pincode.");
      return;
    }

    setLoading(true);
    setError("");

    const order = {
      orderId: "SIVA" + Date.now(),
      customerName: form.name,
      phone: form.phone,
      email: form.email,
      address: form.address,
      city: form.city,
      pincode: form.pincode,
      products: cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      total: cartTotal,
      paymentMethod: "Cash on Delivery",
      status: "Pending",
      orderDate: new Date().toISOString()
    };

    try {
      const scriptURL =
        import.meta.env.VITE_GOOGLE_SCRIPT_URL;

      if (!scriptURL) {
        throw new Error(
          "Google Sheets URL is not configured."
        );
      }

      const response = await fetch(scriptURL, {
        method: "POST",
        body: new URLSearchParams({
          data: JSON.stringify(order)
        })
      });

      if (!response.ok) {
        throw new Error("Unable to submit order.");
      }

      const result = await response.json();

      if (result.success !== true) {
        throw new Error(
          result.message || "Order submission failed."
        );
      }

      clearCart();

      navigate("/order-success", {
        state: { order }
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate("/products")}>
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">

      <h1>Checkout</h1>

      <form onSubmit={placeOrder}>

        <div className="checkout-layout">

          <div className="checkout-form">

            <h2>Delivery Information</h2>

            <label>Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />

            <label>Mobile Number</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="10 digit mobile number"
              maxLength="10"
              required
            />

            <label>Email Address</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />

            <label>Delivery Address</label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="House number, street and area"
              required
            />

            <label>City</label>
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="Enter your city"
              required
            />

            <label>Pincode</label>
            <input
              name="pincode"
              value={form.pincode}
              onChange={handleChange}
              placeholder="6 digit pincode"
              maxLength="6"
              required
            />

            <h3>Payment Method</h3>

            <div className="payment-option">
              <input
                type="radio"
                checked
                readOnly
              />
              <span>Cash on Delivery</span>
            </div>

            {error && (
              <p className="error-message">{error}</p>
            )}

            <button
              type="submit"
              className="checkout-btn"
              disabled={loading}
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>

          </div>

          <div className="checkout-summary">

            <h2>Your Order</h2>

            {cart.map(item => (
              <div className="summary-item" key={item.id}>
                <span>
                  {item.name} × {item.quantity}
                </span>

                <strong>
                  ₹{item.price * item.quantity}
                </strong>
              </div>
            ))}

            <hr />

            <div className="cart-total">
              <strong>Total Amount</strong>
              <strong>₹{cartTotal}</strong>
            </div>

            <p>Payment: Cash on Delivery</p>

          </div>

        </div>

      </form>

    </div>
  );
}

export default Checkout;
