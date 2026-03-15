"use client";

import { useState } from "react";
import { addToCart } from "../lib/cart";

export default function AddToCartPanel({ product }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="sticky-atc">
      <div>
        <strong>${product.price}</strong>
        <div style={{ fontSize: "0.85rem", color: "#6C7575" }}>{product.shippingSnippet}</div>
      </div>
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
          style={{ width: "60px", padding: "8px", borderRadius: "12px", border: "1px solid #ccc" }}
        />
        <button className="button button-primary" onClick={handleAdd}>
          {added ? "Added" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
