
import React from "react";
import "./ProductCard.css";
import { ShoppingCart, CheckCircle } from "lucide-react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">

      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/400x300?text=Siva+Plates";
          }}
        />
      </div>

      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <div className="price-details">
          <h2>₹{product.price}</h2>

          <del>₹{product.originalPrice}</del>
        </div>

        <div className="stock">
          <CheckCircle size={15} />
          {product.stock > 0 ? "In Stock" : "Out of Stock"}
        </div>

        <button
          className="add-cart-btn"
          disabled={product.stock <= 0}
          onClick={() => addToCart(product)}
        >
          <ShoppingCart size={18} />
          {product.stock > 0 ? "Add to Cart" : "Unavailable"}
        </button>

      </div>

    </div>
  );
}

export default ProductCard;
