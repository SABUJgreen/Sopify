import { fetchJSON } from "./lib/api";
import CollectionCard from "./components/CollectionCard";
import ProductCard from "./components/ProductCard";
import Benefits from "./components/Benefits";
import Testimonials from "./components/Testimonials";
import TrustBadges from "./components/TrustBadges";
import Newsletter from "./components/Newsletter";
import Link from "next/link";

export default async function HomePage() {
  const [collections, products, testimonials, trustBadges] = await Promise.all([
    fetchJSON("/api/collections"),
    fetchJSON("/api/products"),
    fetchJSON("/api/testimonials"),
    fetchJSON("/api/trust-badges")
  ]);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p>Clinical-grade skincare</p>
            <h1 className="section-title">Glow-forward rituals for sensitive skin.</h1>
            <p className="section-sub">
              Discover calming formulas built around barrier repair, brightening, and hydration.
              Minimal ingredients, maximum results.
            </p>
            <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
              <Link className="button button-primary" href="/shop">Shop Best Sellers</Link>
              <Link className="button button-secondary" href="/collections">Explore Collections</Link>
            </div>
          </div>
          <div className="hero-card">
            <img src="/images/hero-routine.svg" alt="Lumen Skin Lab routine" />
            <h3>Barrier Repair Ritual</h3>
            <p>Calm, brighten, and moisturize in three effortless steps.</p>
            <div className="price">
              <strong>Save 15%</strong>
              <span>when you build a set</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Featured Collections</h2>
          <p className="section-sub">Shop by need and build a routine you can stick to.</p>
          <div className="grid-3" style={{ marginTop: "24px" }}>
            {collections.map((c) => (
              <CollectionCard key={c.handle} collection={c} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <h2 className="section-title">Best Sellers</h2>
          <p className="section-sub">Trusted staples customers reorder every month.</p>
          <div className="grid-3" style={{ marginTop: "24px" }}>
            {products.slice(0, 3).map((p) => (
              <ProductCard key={p.handle} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Why Lumen Skin Lab</h2>
          <Benefits />
        </div>
      </section>

      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <h2 className="section-title">Real Results</h2>
          <Testimonials items={testimonials} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Trusted by Sensitive Skin</h2>
          <TrustBadges items={trustBadges} />
        </div>
      </section>

      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <h2 className="section-title">Stay in the glow</h2>
          <Newsletter />
        </div>
      </section>
    </>
  );
}
