"use client";

import { useState } from "react";

export default function TrackOrderPage() {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("In transit · Estimated delivery in 3–4 days");
  };

  return (
    <section className="section">
      <div className="container">
        <div className="page-hero">
          <h1 className="section-title">Track Order</h1>
          <p className="section-sub">Enter your order number and email.</p>
        </div>
        <div className="page-card">
          <form onSubmit={handleSubmit}>
            <input placeholder="Order number" required style={{ width: "100%", marginBottom: "10px", padding: "10px" }} />
            <input placeholder="Email" type="email" required style={{ width: "100%", marginBottom: "10px", padding: "10px" }} />
            <button className="button button-primary" type="submit">Track</button>
          </form>
          {status && <p style={{ marginTop: "12px" }}>{status}</p>}
        </div>
      </div>
    </section>
  );
}
