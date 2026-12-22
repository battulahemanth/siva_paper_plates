
import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";
import heroPlateImage from "../assets/heropic.jpeg";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { Leaf, Truck, ShieldCheck } from "lucide-react";

function Home() {
  return (
    <div>

      <section className="hero">
        <div className="hero-content">

          <span>WELCOME TO SIVA PLATES</span>

          <h1>
            Quality Plates for
            <br />
            Every Occasion
          </h1>

          <p>
            Discover quality disposable plates
            at affordable prices.
          </p>

          <Link to="/products" className="primary-btn">
            Shop Now
          </Link>

        </div>
        <div className="hero-visual">
          <img
            src={heroPlateImage}
            alt="Green disposable plate from Siva Plates"
          />
        </div>
      </section>

      <section className="benefits">

        <div>
          <Leaf />
          <h3>Quality Products</h3>
          <p>Carefully selected plates</p>
        </div>

        <div>
          <Truck />
          <h3>Easy Ordering</h3>
          <p>Convenient online shopping</p>
        </div>

        <div>
          <ShieldCheck />
          <h3>Cash on Delivery</h3>
          <p>Pay when your order arrives</p>
        </div>

      </section>

      <section className="products-section">

        <div className="section-heading">
          <h2>Our Popular Products</h2>
          <Link to="/products">View All</Link>
        </div>

        <div className="product-grid">

          {products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
              />
          ))}

        </div>

      </section>

    </div>
  );
}

export default Home;
