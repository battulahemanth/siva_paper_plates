
import React from "react";
import "./Cart.css";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

function Cart() {
  const navigate = useNavigate();

  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <ShoppingBag size={65} />
        <h2>Your Cart is Empty</h2>
        <p>Add some paper plates to your cart.</p>
        <Link to="/products" className="primary-btn">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">

      <h1>Shopping Cart</h1>
      <p>Review your selected products.</p>

      <div className="cart-layout">

        <div className="cart-items">

          {cart.map(item => (
            <div className="cart-item" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div className="cart-item-details">

                <h3>{item.name}</h3>

                <p>₹{item.price} / item</p>

                <div className="quantity-controls">

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.quantity - 1
                      )
                    }
                    disabled={item.quantity <= 1}
                  >
                    <Minus size={16} />
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.quantity + 1
                      )
                    }
                  >
                    <Plus size={16} />
                  </button>

                </div>

              </div>

              <div className="cart-item-price">

                <h3>
                  ₹{item.price * item.quantity}
                </h3>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 size={19} />
                </button>

              </div>

            </div>
          ))}

        </div>

        <div className="cart-summary">

          <h2>Order Summary</h2>

          <div>
            <span>Subtotal</span>
            <strong>₹{cartTotal}</strong>
          </div>

          <div>
            <span>Delivery</span>
            <strong>Calculated at checkout</strong>
          </div>

          <hr />

          <div className="cart-total">
            <span>Total</span>
            <strong>₹{cartTotal}</strong>
          </div>

          <button
            className="checkout-btn"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>

          <Link to="/products">
            Continue Shopping
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Cart;
