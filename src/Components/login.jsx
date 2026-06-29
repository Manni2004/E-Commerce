import React from "react";
import { NavLink } from "react-router-dom";
import "./Login.css";

const Login = () => {
  return (
    <div className="login-page">
      {/* LEFT PANEL */}
      <div className="login-left">
        <div className="login-brand">
          <div className="login-brand-icon">🛍</div>
          <h2>ShopNova</h2>
          <p>Fashion that defines your story</p>

          <div className="login-badge">
            <span className="badge-dot"></span> New collection 2026
          </div>

          <div className="login-divider"></div>

          <div className="login-feature">✦ Free shipping on orders above $50</div>
          <div className="login-feature">✦ Easy 30-day returns</div>
          <div className="login-feature">✦ 100% secure payments</div>
          <div className="login-feature">✦ Exclusive member discounts</div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="login-right">
        <div className="login-form-header">
          <h2>Welcome back</h2>
          <p>Sign in to continue shopping your curated collections.</p>
        </div>

        <div className="login-field">
          <label>Email address</label>
          <input type="email" placeholder="you@example.com" />
        </div>

        <div className="login-field">
          <div className="login-field-row">
            <label>Password</label>
            <a href="#" className="login-forgot">Forgot password?</a>
          </div>
          <input type="password" placeholder="Enter your password" />
        </div>

        <div className="login-remember">
          <input type="checkbox" id="rem" />
          <label htmlFor="rem">Keep me signed in</label>
        </div>

        <button className="login-btn">Sign in</button>

        <div className="login-or">
          <span className="or-line"></span>
          <span className="or-text">or continue with</span>
          <span className="or-line"></span>
        </div>

        <div className="login-social">
          <button className="btn-social">G Google</button>
          <button className="btn-social">f Facebook</button>
        </div>

        <div className="login-offer">
          🏷 New customer? Use code <strong>WELCOME20</strong> for 20% off your first order.
        </div>

        <p className="login-signup">
          Don't have an account? <NavLink to="/signup">Create one →</NavLink>
        </p>
      </div>
    </div>
  );
};

export default Login;