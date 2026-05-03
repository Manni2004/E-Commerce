import React from "react";
import "./About.css";

const About = () => {
  const stats = [
    { value: "10K+", label: "Happy Customers" },
    { value: "500+", label: "Products" },
    { value: "24/7", label: "Support" },
    { value: "100%", label: "Secure Payments" },
  ];

  const cards = [
    {
      icon: "🚀",
      title: "Our Mission",
      desc: "To make premium fashion accessible for every family — men, women, and kids — without compromising on quality or style.",
    },
    {
      icon: "🌟",
      title: "Our Vision",
      desc: "To become the most trusted fashion destination where every customer finds their perfect style with complete confidence.",
    },
    {
      icon: "💎",
      title: "Why Choose Us",
      desc: "From curated collections to lightning-fast delivery and hassle-free returns — we put our customers first, every single time.",
    },
  ];

  return (
    <div className="about">

      {/* HERO - Split Layout */}
      <div className="about-hero">
        <div className="hero-dark">
          <div className="about-tag">
            <span className="tag-dot"></span> Est. 2020
          </div>
          <h1>We dress the <em>world</em> in confidence</h1>
          <p>
            Shop.co started with one idea — fashion should feel good and be affordable.
            Today we serve thousands of happy customers across Men, Women & Kids collections.
          </p>
          <button className="about-btn">Explore Collection</button>
        </div>

        <div className="hero-img">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
            alt="Shop.co store"
          />
          <div className="hero-img-overlay"></div>
        </div>
      </div>

      {/* STATS BAR */}
      <div className="stats-bar">
        {stats.map((s, i) => (
          <div className="stat-item" key={i}>
            <h2>{s.value}</h2>
            <p>{s.label}</p>
          </div>
        ))}
      </div>

      {/* STORY SECTION */}
      <div className="story-section">
        <div className="story-img">
          <img
            src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&q=80"
            alt="Our story"
          />
        </div>
        <div className="story-content">
          <p className="section-eyebrow">Our story</p>
          <h2>Born from a passion for style</h2>
          <p>
            We believe that the right outfit can change your day. That's why we
            handpick every product — from casual wear to statement pieces —
            ensuring quality you can feel.
          </p>
          <p>
            Our team works tirelessly to bring you the latest trends for the
            whole family, at prices that make sense.
          </p>
        </div>
      </div>

      {/* CARDS */}
      <div className="cards-section">
        <div className="cards-header">
          <p className="section-eyebrow">What drives us</p>
          <h2>Our values</h2>
        </div>
        <div className="cards-grid">
          {cards.map((card, i) => (
            <div className="about-card" key={i}>
              <div className="card-icon-box">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default About;