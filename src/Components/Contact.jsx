import React from 'react'
import "./Contact.css";

const Contact = () => {
  return (
    <div>
      <section className="contact">
  <div className="contact-container">

    {/* LEFT INFO */}
    <div className="contact-left">
      <h1>Contact Us</h1>
      <p>
        Have any questions or need help? Feel free to reach out to us.
        We’d love to hear from you!
      </p>

      <div className="contact-info">
        <p>📍 Delhi, India</p>
        <p>📧 support@yourstore.com</p>
        <p>📞 +91 98765 43210</p>
      </div>
    </div>

    {/* RIGHT FORM */}
    <div className="contact-right">
      <form>

        <input type="text" placeholder="Your Name" required />

        <input type="email" placeholder="Your Email" required />

        <textarea placeholder="Your Message" rows="5"></textarea>

        <button type="submit">Send Message</button>

      </form>
    </div>

  </div>
</section>
    </div>
  )
}

export default Contact
