import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Product.css";

const Product = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();
    setProducts(data);
    setFiltered(data);
  };

  const handleFilter = (cat) => {
    setActiveFilter(cat);
    if (cat === "all") {
      setFiltered(products);
    } else {
      setFiltered(products.filter((p) => p.category === cat));
    }
  };

  const renderStars = (rating) => {
    return [1, 2, 3, 4, 5].map((i) => (
      <span
        key={i}
        className={`star ${i <= Math.round(rating) ? "filled" : ""}`}
      >
        ★
      </span>
    ));
  };

  const filters = [
    { label: "All", value: "all" },
    { label: "Electronics", value: "electronics" },
    { label: "Jewelery", value: "jewelery" },
    { label: "Men", value: "men's clothing" },
    { label: "Women", value: "women's clothing" },
  ];

  const handleAddToCart = (e, item) => {
    e.stopPropagation(); // card click se bachao

    const existing = JSON.parse(localStorage.getItem("cart")) || [];

    const found = existing.find((p) => p.id === item.id);
    if (found) {
      // already hai toh quantity badha do
      found.quantity += 1;
    } else {
      existing.push({ ...item, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(existing));
  };

  return (
    <div className="wrap">
      {/* TOP BAR */}
      <div className="top-bar">
        <div className="top-left">
          <p className="top-label">Handpicked for you</p>
          <h2 className="top-heading">Our Products</h2>
        </div>
        <div className="filter-row">
          {filters.map((f) => (
            <button
              key={f.value}
              className={`filter-btn ${activeFilter === f.value ? "active" : ""}`}
              onClick={() => handleFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* GRID */}
      <div className="product-grid">
        {filtered.length === 0 ? (
          <p className="no-products">No products found</p>
        ) : (
          filtered.map((item) => (
            <div
              className="product-card"
              key={item.id}
              onClick={() => navigate(`/product/${item.id}`)}
            >
              {/* Discount Badge */}
              {item.discountPercentage > 15 && (
                <span className="badge">
                  -{Math.round(item.discountPercentage)}%
                </span>
              )}

              {/* Image */}
              <div className="img-box">
                <img className="h-32" src={item.image} alt={item.title} />
              </div>

              {/* Body */}
              <div className="card-body">
                <p className="cat">{item.category}</p>
                <p className="product-title">{item.title.slice(0, 42)}...</p>
                <div className="meta">
                  <div className="price-row">
                    <span className="price">${item.price}</span>
                  </div>
                  <div className="stars">{renderStars(item.rating?.rate)}</div>
                </div>
                <button
                  className="cart-btn"
                  onClick={(e) => handleAddToCart(e, item)} // ← yahan change karo
                >
                  Add to cart
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Product;
