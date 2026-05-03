import React from "react";
import { NavLink } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const shopLinks = ["Men", "Women", "Kids", "New Arrivals", "Sale"];
  const supportLinks = ["FAQ", "Shipping Policy", "Returns", "Track Order"];
  const bottomLinks = ["Privacy", "Terms", "Accessibility"];
  const paymentMethods = ["Visa", "Mastercard", "UPI", "PayTM"];

  const socials = [
    { label: "Twitter", icon: "𝕏" },
    { label: "LinkedIn", icon: "in" },
    { label: "Facebook", icon: "f" },
    { label: "YouTube", icon: "▶" },
    { label: "Instagram", icon: "◉" },
  ];

  const companyLinks = [
    { label: "About Us", to: "/about" },
    { label: "Careers", href: "#" },
    { label: "Contact", to: "/contact" },
    { label: "Blog", href: "#" },
  ];

  return (
    <footer className="footer">
      {/* MAIN GRID */}
      <div className="footer-grid">
        {/* Brand */}
        <div>
          <div className="brand-logo">
            Shop<span>.</span>co
          </div>
          <p className="brand-desc">
            Your one-stop destination for the latest fashion. Premium quality,
            fast delivery, 100% secure.
          </p>
          <div className="socials">
            {socials.map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                style={{ fontWeight: s.label === "LinkedIn" ? 500 : 400 }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Shop */}
        <div>
          <h4 className="col-title">Shop</h4>
          <ul className="col-links">
            {shopLinks.map((item) => (
              <li key={item}>
                <NavLink to="/product">{item}</NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="col-title">Company</h4>
          <ul className="col-links">
            {companyLinks.map((item) => (
              <li key={item.label}>
                {item.to ? (
                  <NavLink to={item.to}>{item.label}</NavLink>
                ) : (
                  <a href={item.href}>{item.label}</a>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="col-title">Support</h4>
          <ul className="col-links">
            {supportLinks.map((item) => (
              <li key={item}>
                <a href="">{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="footer-divider" />

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <p className="footer-copy">© 2025 Shop.co — All rights reserved.</p>
        <div className="payment-badges">
          {paymentMethods.map((method) => (
            <span key={method} className="pay-chip">
              {method}
            </span>
          ))}
        </div>
        <div className="bottom-links">
          {bottomLinks.map((item) => (
            <a key={item} href="#">
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
