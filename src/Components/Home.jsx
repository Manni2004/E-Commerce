import React from "react";
import "./Home.css";
import menImg from "../assets/men.jpg";
import womenImg from "../assets/women.jpg";
import kidImg from "../assets/kid.jpg";
import { NavLink } from "react-router-dom";

const Home = () => {
  return (
    <>

      <section className="hero">
        <div className="hero-left">
          <div className="hero-badge">
            <span className="badge-dot"></span> New collection 2025
          </div>
          <h1>Fashion that <em>defines</em> your story</h1>
          <p>Discover curated collections for every style. From everyday essentials to statement pieces — all in one place.</p>
          <div className="hero-btns">
            <NavLink to="/product" className="btn-primary">Shop Now</NavLink>
            <NavLink to="/product" className="btn-ghost">Explore Collection</NavLink>
          </div>
          <div className="hero-stats">
            <div className="stat"><h3>10K+</h3><p>Happy customers</p></div>
            <div className="stat"><h3>500+</h3><p>Products</p></div>
            <div className="stat"><h3>4.9★</h3><p>Avg rating</p></div>
          </div>
        </div>

        <div className="hero-right">
          <div className="img-tile tall">
          <img src={menImg} alt="Men" />
          </div>
          <div className="img-tile short">
            <img src={womenImg} alt="Women" />
          </div>
          <div className="img-tile short2">
            <img src={kidImg} alt="Kids" />
          </div>
        </div>
      </section>


      <div className="marquee-wrap">
        <div className="marquee-track">
          <span className="marquee-item">Free shipping on orders above $50</span>
          <span className="marquee-item">New arrivals every week</span>
          <span className="marquee-item">Easy 30-day returns</span>
          <span className="marquee-item">100% secure payments</span>
          <span className="marquee-item">Exclusive member discounts</span>
          <span className="marquee-item">Free shipping on orders above $50</span>
          <span className="marquee-item">New arrivals every week</span>
          <span className="marquee-item">Easy 30-day returns</span>
          <span className="marquee-item">100% secure payments</span>
          <span className="marquee-item">Exclusive member discounts</span>
        </div>
      </div>


      <section className="cat-section">
        <div className="sec-header">
          <div>
            <p className="sec-label">Browse by</p>
            <h2 className="sec-title">Shop Categories</h2>
          </div>
          <NavLink to="/product" className="view-all">View all →</NavLink>
        </div>
        <div className="cat-grid">
          <div className="cat-card big">
            <div className="cat-bg men-bg">
              <img src="/src/assets/men.jpg" alt="Men" />
            </div>
            <div className="cat-info"><h3>Men</h3><NavLink to="/product">View All →</NavLink></div>
          </div>
          <div className="cat-card">
            <div className="cat-bg women-bg">
              <img src="/src/assets/women.jpg" alt="Women" />
            </div>
            <div className="cat-info"><h3>Women</h3><NavLink to="/product">View All →</NavLink></div>
          </div>
          <div className="cat-card">
            <div className="cat-bg kids-bg">
              <img src="/src/src/assets/men.svg" alt="Kids" />
            </div>
            <div className="cat-info"><h3>Kids</h3><NavLink to="/product">View All →</NavLink></div>
          </div>
        </div>
      </section>


      <div className="offer-wrap">
        <div className="offer-card">
          <div className="offer-left">
            <span className="offer-tag">Limited time offer</span>
            <h2>Get 20% off your first order</h2>
            <p>Use code at checkout and enjoy instant savings on your first purchase. Valid for new customers only.</p>
            <div className="code-box">
              <span>WELCOME20</span>
              <span className="code-copy" onClick={() => navigator.clipboard.writeText("WELCOME20")}>Copy</span>
            </div>
          </div>
          <div className="offer-right">
            <NavLink to="/product" className="offer-btn">Shop Now</NavLink>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;