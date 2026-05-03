import React from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";
import { FaShoppingCart, FaUser, FaSearch } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="nav-wrapper">

      {/* TOP BAR */}
      <div className="top-navbar">

        {/* Logo */}
        <div className="logo">
          Shop<span>.</span>co
        </div>

        {/* Search */}
        <div className="search-box">
          <input type="text" placeholder="Search products..." />
          <FaSearch className="search-icon" />
        </div>

        {/* Icons */}
        <div className="nav-icons">
          <div className="icon-btn cart">
            <FaShoppingCart />
            <span>Cart</span>
            <span className="cart-count">3</span>
          </div>
          <div className="icon-btn">
            <FaUser />
            <span>Login</span>
          </div>
        </div>

      </div>

      {/* MENU BAR */}
      <div className="menu-bar">
        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/product">Products</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </div>

    </div>
  );
};

export default Navbar;