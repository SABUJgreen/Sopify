"use client";

import { useEffect, useState } from "react";

export default function EmailPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const seen = window.localStorage.getItem("email_popup_seen");
    if (!seen) {
      const timer = setTimeout(() => setOpen(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const close = () => {
    window.localStorage.setItem("email_popup_seen", "true");
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="password-gate" style={{ background: "rgba(30, 42, 42, 0.7)" }}>
      <div className="password-card">
        <h3>Get 10% off your first order</h3>
        <p>Join the glow list for routines, launches, and early access.</p>
        <input placeholder="Email address" type="email" />
        <div style={{ display: "flex", gap: "10px", marginTop: "12px", justifyContent: "center" }}>
          <button className="button button-primary" onClick={close}>Unlock 10%</button>
          <button className="button button-secondary" onClick={close}>Not now</button>
        </div>
      </div>
    </div>
  );
}
