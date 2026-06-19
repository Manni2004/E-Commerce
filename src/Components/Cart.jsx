import React, { useEffect, useState } from "react";
import "./Cart.css";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(stored);
  }, []);

  const change = (id, delta) => {
    const updated = cartItems
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + delta } : item)
      .filter((item) => item.quantity > 0);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const remove = (id) => {
    const updated = cartItems.filter((item) => item.id !== id);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const subtotal = cartItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const totalCount = cartItems.reduce((s, i) => s + i.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🛒</div>
        <h2 className="empty-title">Your cart is empty</h2>
        <p className="empty-sub">Browse our products and add something you like.</p>
        <button onClick={() => window.history.back()} className="continue-btn">
          ← Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart-wrapper">

      <div className="cart-header">
        <h2 className="cart-title">Shopping cart</h2>
        <span className="cart-count">{totalCount} item{totalCount !== 1 ? "s" : ""}</span>
      </div>

      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">

            <div className="item-img">
              <img src={item.image} alt={item.title} />
            </div>

            <div className="item-info">
              <p className="item-cat">{item.category}</p>
              <p className="item-name">{item.title.slice(0, 48)}{item.title.length > 48 ? "…" : ""}</p>
              <p className="item-unit">${item.price.toFixed(2)} each</p>
            </div>

            <div className="qty-control">
              <button onClick={() => change(item.id, -1)}>−</button>
              <span>{item.quantity}</span>
              <button onClick={() => change(item.id, +1)}>+</button>
            </div>

            <div className="item-total">${(item.price * item.quantity).toFixed(2)}</div>

            <button className="remove-btn" onClick={() => remove(item.id)}>✕</button>

          </div>
        ))}
      </div>

      <div className="summary">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping</span>
          <span className="free">Free</span>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <button className="checkout-btn">🔒 Proceed to checkout</button>
        <button className="continue-btn" onClick={() => window.history.back()}>← Continue Shopping</button>
      </div>

    </div>
  );
};

export default Cart;