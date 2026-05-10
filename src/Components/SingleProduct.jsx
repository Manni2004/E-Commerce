import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./SingleProduct.css";


const SingleProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    getSingleProduct();
  }, [id]);

  const getSingleProduct = async () => {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await res.json();
      setProduct(data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!product) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Loading product...</p>
      </div>
    );
  }

  const oldPrice = (product.price * 1.2).toFixed(0);

  const renderStars = (rating) =>
    [1, 2, 3, 4, 5].map((i) => (
      <span
        key={i}
        className={`star ${i <= Math.round(rating) ? "filled" : ""}`}
      >
        ★
      </span>
    ));

  return (
    <div className="single-product">
      <div className="product-container">

        {/* LEFT */}
        <div className="product-left">
          <img src={product.image} alt={product.title} />
        </div>

        {/* RIGHT */}
        <div className="product-right">
          <p className="product-cat">{product.category}</p>
          <h2>{product.title}</h2>

          <div className="rating-row">
            <div className="stars">
              {renderStars(product.rating?.rate)}
            </div>
            <span className="rating-count">
              {product.rating?.rate} · {product.rating?.count} reviews
            </span>
          </div>

          <div className="divider"></div>

          <p className="product-desc">{product.description}</p>

          <div className="price-row">
            <span className="price">${product.price}</span>
            <span className="old-price">${oldPrice}</span>
            <span className="discount-tag">20% off</span>
          </div>

          <p className="qty-label">Quantity</p>
          <div className="qty-box">
            <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>−</button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>

          <div className="btn-row">
            <button className="add-btn">Add to Cart</button>

          </div>

          <div className="trust-row">
            <span>✓ Free shipping</span>
            <span>✓ 30-day returns</span>
            <span>✓ Secure payment</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SingleProduct;