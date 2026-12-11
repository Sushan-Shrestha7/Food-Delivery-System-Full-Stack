import React, { useState } from "react";
import "./ContactPage.css";

const ContactPage = () => {
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <p>Get in Touch</p>
        <h1>Contact Ugrachandi</h1>
      </section>
      <section className="contact-content">
        <div className="contact-details">
          <p className="section-kicker">Restaurant Information</p>
          <h2>We would love to hear from you</h2>
          <div className="contact-detail"><span>Phone</span><a href="tel:+9779762886552">+977 9762886552</a></div>
          <div className="contact-detail"><span>Email</span><a href="mailto:sushan1234@gmail.com">sushan1234@gmail.com</a></div>
          <div className="contact-detail"><span>Location</span><p>Banepa-4, Kavre, Nepal</p></div>
          <div className="contact-detail"><span>Hours</span><p>Sunday - Saturday: 9 AM - 10 PM</p></div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <label>Name<input name="name" required /></label>
          <label>Email<input name="email" type="email" required /></label>
          <label>Message<textarea name="message" rows="5" required /></label>
          <button type="submit">Send Message</button>
          {sent && <p className="contact-success" role="status">Thank you. Your message is ready to be reviewed.</p>}
        </form>
      </section>
    </main>
  );
};

export default ContactPage;
