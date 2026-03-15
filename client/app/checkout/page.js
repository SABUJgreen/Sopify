"use client";

import { useEffect, useState } from "react";
import { getCart, clearCart } from "../lib/cart";

export default function CheckoutPage() {
  const [items, setItems] = useState([]);
  const [placed, setPlaced] = useState(false);

  useEffect(() => {
    setItems(getCart());
  }, []);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const placeOrder = (e) => {
    e.preventDefault();
    clearCart();
    setPlaced(true);
  };

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Checkout</h1>
        {placed ? (
          <div className="page-card">
            <h3>Order placed</h3>
            <p>Thank you! Your order is confirmed and will be processed shortly.</p>
          </div>
        ) : (
          <div className="grid-3" style={{ gridTemplateColumns: "1.2fr 0.8fr" }}>
            <form className="page-card" onSubmit={placeOrder}>
              <h3>Customer Details</h3>
              <input placeholder="Full name" required style={{ width: "100%", marginBottom: "10px", padding: "10px" }} />
              <input placeholder="Email" type="email" required style={{ width: "100%", marginBottom: "10px", padding: "10px" }} />
              <input placeholder="Address" required style={{ width: "100%", marginBottom: "10px", padding: "10px" }} />
              <input placeholder="City" required style={{ width: "100%", marginBottom: "10px", padding: "10px" }} />
              <input placeholder="Postal code" required style={{ width: "100%", marginBottom: "10px", padding: "10px" }} />
              <button className="button button-primary" type="submit">Place Order</button>
            </form>
            <div className="page-card">
              <h3>Order Summary</h3>
              {items.map((item) => (
                <div key={item.handle} style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span>{item.title} × {item.qty}</span>
                  <span>${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
              <hr />
              <p><strong>Subtotal: ${subtotal.toFixed(2)}</strong></p>
              <p>Shipping calculated at cart.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
