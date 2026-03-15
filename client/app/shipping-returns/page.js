import { fetchJSON } from "../lib/api";

export default async function ShippingReturnsPage() {
  const policies = await fetchJSON("/api/policies");

  return (
    <section className="section">
      <div className="container">
        <div className="page-hero">
          <h1 className="section-title">Shipping & Returns</h1>
          <p className="section-sub">Transparent delivery expectations and easy returns.</p>
        </div>
        <div className="page-card">
          <h3>Shipping</h3>
          <p>{policies.shipping}</p>
          <h3>Returns</h3>
          <p>{policies.returns}</p>
        </div>
      </div>
    </section>
  );
}
