"use client";

import { useEffect, useState } from "react";
import { getCart, updateQty, removeItem } from "../lib/cart";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function CartPage() {
  const [items, setItems] = useState([]);
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState(null);
  const [shipping, setShipping] = useState(null);

  useEffect(() => {
    const next = getCart();
    setItems(next);
  }, []);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discountAmount = discount?.discountAmount || 0;
  const total = Math.max(0, subtotal - discountAmount + (shipping?.cost || 0));

  const applyDiscount = async () => {
    const res = await fetch(`${API_URL}/api/discounts/validate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, subtotal })
    });
    const data = await res.json();
    if (res.ok) setDiscount(data);
  };

  const calcShipping = async () => {
    const res = await fetch(`${API_URL}/api/shipping/calc`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subtotal })
    });
    const data = await res.json();
    setShipping(data);
  };

  const changeQty = (handle, qty) => {
    const next = updateQty(handle, qty);
    setItems(next);
  };

  const remove = (handle) => {
    const next = removeItem(handle);
    setItems(next);
  };

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Your Cart</h1>
        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="grid-3" style={{ gridTemplateColumns: "2fr 1fr" }}>
            <div className="page-card">
              {items.map((item) => (
                <div key={item.handle} style={{ display: "flex", gap: "16px", marginBottom: "18px" }}>
                  <img src={item.image} alt={item.title} style={{ width: "90px", borderRadius: "12px" }} />
                  <div style={{ flex: 1 }}>
                    <strong>{item.title}</strong>
                    <div>${item.price}</div>
                    <div style={{ marginTop: "8px", display: "flex", gap: "10px" }}>
                      <input
                        type="number"
                        min="1"
                        value={item.qty}
                        onChange={(e) => changeQty(item.handle, Number(e.target.value))}
                        style={{ width: "60px", padding: "6px" }}
                      />
                      <button className="button button-secondary" onClick={() => remove(item.handle)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="page-card">
              <h3>Order Summary</h3>
              <p>Subtotal: ${subtotal.toFixed(2)}</p>
              <p>Discount: -${discountAmount.toFixed(2)}</p>
              <p>Shipping: ${shipping?.cost?.toFixed(2) || "0.00"}</p>
              <hr />
              <p><strong>Total: ${total.toFixed(2)}</strong></p>

              <div style={{ marginTop: "12px" }}>
                <input
                  placeholder="Discount code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  style={{ width: "100%", padding: "10px", borderRadius: "10px" }}
                />
                <button className="button button-secondary" onClick={applyDiscount} style={{ marginTop: "10px" }}>
                  Apply Discount
                </button>
              </div>

              <button className="button button-primary" onClick={calcShipping} style={{ marginTop: "12px" }}>
                Calculate Shipping
              </button>

              <a className="button button-primary" href="/checkout" style={{ marginTop: "16px" }}>
                Proceed to Checkout
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
