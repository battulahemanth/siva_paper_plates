
import React from "react";
import "./OrderSuccess.css";
import { Link, useLocation } from "react-router-dom";
import { CheckCircle } from "lucide-react";

function OrderSuccess() {

  const { state } = useLocation();
  const order = state?.order;

  if (!order) {
    return (
      <div className="empty-cart">
        <h2>No order information found</h2>
        <Link to="/products">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="success-page">

      <CheckCircle size={75} />

      <h1>Order Ready in WhatsApp!</h1>

      <p>Your cart has been cleared. Tap Send in WhatsApp to complete your order.</p>

      <div className="success-details">

        <h3>Order Details</h3>

        <p>Order ID: {order.orderId}</p>

        <p>Customer: {order.customerName}</p>

        <p>Mobile: {order.phone}</p>

        <h2>Total: ₹{order.total}</h2>

        <p>Payment: Cash on Delivery</p>

        <p>Status: Pending</p>

      </div>

      <Link to="/products" className="primary-btn">
        Continue Shopping
      </Link>

    </div>
  );
}

export default OrderSuccess;
