"use client";

import { useEffect, useState } from "react";

const PASSWORD = "Test@123";

export default function PasswordGate() {
  const [allowed, setAllowed] = useState(false);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const ok = typeof window !== "undefined" && window.localStorage.getItem("store_pass_ok");
    if (ok === "true") setAllowed(true);
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    const cleaned = value.trim();
    if (cleaned === PASSWORD) {
      window.localStorage.setItem("store_pass_ok", "true");
      setAllowed(true);
    } else {
      setError("Incorrect password. Please try again.");
    }
  };

  if (allowed) return null;

  return (
    <div className="password-gate">
      <div className="password-card">
        <h2>Store Preview</h2>
        <p>Password required to enter.</p>
        <form onSubmit={onSubmit}>
          <input
            type="password"
            placeholder="Enter password"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError("");
            }}
          />
          {error && <p>{error}</p>}
          <button className="button button-primary" type="submit">Enter Store</button>
        </form>
      </div>
    </div>
  );
}
