
import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { ShoppingCart, Leaf } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        <Leaf size={28} />
        <span>Siva Plates</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <Link to="/cart" className="cart-link">
        <ShoppingCart size={22} />
        <span>Cart ({cartCount})</span>
      </Link>

    </nav>
  );
}

export default Navbar;
