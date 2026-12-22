
import React, { useState } from "react";
import "./Products.css";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { Search } from "lucide-react";

function Products() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(products.map(p => p.category))
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="products-page">

      <div className="products-header">
        <h1>Our Products</h1>
        <p>Discover quality paper plates at affordable prices.</p>
      </div>

      <div className="product-controls">

        <div className="search-box">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search paper plates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="category-filter">
          {categories.map(item => (
            <button
              key={item}
              className={
                category === item ? "active" : ""
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

      </div>

      <div className="product-grid">

        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))
        ) : (
          <div className="no-products">
            <h2>No Products Found</h2>
            <p>Try another search or category.</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default Products;
