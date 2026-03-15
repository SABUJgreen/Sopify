import { fetchJSON } from "../lib/api";
import ProductCard from "../components/ProductCard";

export default async function ShopPage() {
  const products = await fetchJSON("/api/products");

  return (
    <section className="section">
      <div className="container">
        <div className="page-hero">
          <h1 className="section-title">Shop All</h1>
          <p className="section-sub">3–10 hero products designed for barrier health and glow.</p>
        </div>
        <div className="grid-3">
          {products.map((p) => (
            <ProductCard key={p.handle} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
