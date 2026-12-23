
import React, { useState } from "react";
import "./Checkout.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { businessWhatsApp } from "../data/storeContact";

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

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const placeOrder = (e) => {
    e.preventDefault();
    setError("");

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

    const orderId = `SIVA${Date.now()}`;
    const productLines = cart.map((item, index) =>
      `${index + 1}. ${item.name}\n   Quantity: ${item.quantity}\n   Price: ₹${item.price} each\n   Subtotal: ₹${item.price * item.quantity}`
    );
    const message = [
      "*New order request - Siva Plates*",
      `Order reference: ${orderId}`,
      "",
      "*Customer details*",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email || "Not provided"}`,
      `Delivery address: ${form.address}, ${form.city}, ${form.pincode}`,
      "",
      "*Products*",
      ...productLines,
      "",
      `*Items total: ₹${cartTotal}*`,
      "Payment: Cash on Delivery",
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${businessWhatsApp}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    clearCart();
    navigate("/order-success", {
      state: {
        order: {
          orderId,
          customerName: form.name,
          phone: form.phone,
          total: cartTotal
        }
      }
    });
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
            >
              Send Order via WhatsApp
            </button>
            <p className="whatsapp-note">
              WhatsApp opens with your order details ready. Review the message
              and tap Send to submit your order.
            </p>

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
