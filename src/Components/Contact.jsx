import { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "",
    phone: "", subject: "", message: ""
  });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1400);
  };

  if (status === "sent") return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">
          <svg fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        <h3>Message Sent!</h3>
        <p>Thank you for reaching out to us.<br/>We will get back to you within 24 hours.</p>
        <button className="back-btn" onClick={() => setStatus("idle")}>
          Go Back
        </button>
      </div>
    </div>
  );

  return (
    <div className="contact-page">
      <div className="contact-grid">

        {/* ── LEFT ── */}
        <div className="contact-left">

          <div>
            <p className="left-brand">Elite<span>.</span>Threads</p>
            <p className="left-tagline">
              Have a question? We are here to help. Send us a message
              and we will respond within 24 hours.
            </p>
          </div>

          <div className="info-list">
            {[
              {
                label: "Email",
                value: "support@elitethreads.com",
                d: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              },
              {
                label: "Phone",
                value: "+1 (800) 123-4567",
                d: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              },
              {
                label: "Address",
                value: "123 Fashion Ave, New York, NY 10001",
                d: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              },
              {
                label: "Working Hours",
                value: "Mon – Sat, 9am – 6pm EST",
                d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              },
            ].map(({ label, value, d }) => (
              <div key={label} className="info-item">
                <div className="info-icon">
                  <svg fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={d}/>
                  </svg>
                </div>
                <div>
                  <p className="info-label">{label}</p>
                  <p className="info-value">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div>
            <p className="social-title">Follow Us</p>
            <div className="social-row">
              {[
                "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
                "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
                "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z",
              ].map((path, i) => (
                <button key={i} className="soc-btn">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d={path}/>
                  </svg>
                </button>
              ))}
            </div>
          </div>

          <p className="left-footer">© 2026 Elite.Threads · All rights reserved</p>
        </div>

        {/* ── RIGHT ── */}
        <div className="contact-right">
          <p className="form-title">Get In Touch</p>
          <p className="form-sub">Fill out the form below and we will get back to you shortly.</p>

          {/* Name Row */}
          <div className="form-row-2">
            {[
              ["firstName", "First Name", "John"],
              ["lastName",  "Last Name",  "Doe"]
            ].map(([name, label, ph]) => (
              <div key={name}>
                <label className="form-label">{label}</label>
                <input
                  className="form-input"
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  placeholder={ph}
                  type="text"
                />
              </div>
            ))}
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              className="form-input"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              type="email"
            />
          </div>

          {/* Phone */}
          <div className="form-group">
            <label className="form-label">
              Phone <span className="optional">(optional)</span>
            </label>
            <input
              className="form-input"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+1 (000) 000-0000"
              type="tel"
            />
          </div>

          {/* Subject */}
          <div className="form-group">
            <label className="form-label">Subject</label>
            <select
              className="form-select"
              name="subject"
              value={form.subject}
              onChange={handleChange}
            >
              <option value="">Select a topic...</option>
              <option>Order & Delivery</option>
              <option>Returns & Refunds</option>
              <option>Product Inquiry</option>
              <option>Payment Issue</option>
              <option>Other</option>
            </select>
          </div>

          {/* Message */}
          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea
              className="form-textarea"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              rows={4}
            />
          </div>

          {/* Submit */}
          <button
            className={`submit-btn ${status === "sending" ? "sending" : ""}`}
            onClick={handleSubmit}
            disabled={status === "sending"}
          >
            {status === "sending" ? (
              <>
                <span className="spinner" />
                Sending...
              </>
            ) : (
              <>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                </svg>
                Send Message
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

export default Contact;