"use client";

import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="page-hero">
          <h1 className="section-title">Contact Us</h1>
          <p className="section-sub">We reply within 24 hours, Monday–Friday.</p>
        </div>
        <div className="page-card">
          {sent ? (
            <p>Thanks for reaching out! Our team will respond shortly.</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <input placeholder="Name" required style={{ width: "100%", marginBottom: "10px", padding: "10px" }} />
              <input placeholder="Email" type="email" required style={{ width: "100%", marginBottom: "10px", padding: "10px" }} />
              <textarea placeholder="Message" required rows="5" style={{ width: "100%", marginBottom: "10px", padding: "10px" }} />
              <button className="button button-primary" type="submit">Send Message</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
