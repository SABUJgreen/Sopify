import { fetchJSON } from "../../lib/api";
import AddToCartPanel from "../../components/AddToCartPanel";
import TrustBadges from "../../components/TrustBadges";

export default async function ProductPage({ params }) {
  const product = await fetchJSON(`/api/products/${params.handle}`);
  const trustBadges = await fetchJSON("/api/trust-badges");

  return (
    <section className="section">
      <div className="container">
        <div className="grid-3" style={{ gridTemplateColumns: "1.2fr 1fr", alignItems: "start" }}>
          <div>
            <img src={product.images?.[0]} alt={product.title} style={{ borderRadius: "20px" }} />
            {product.images?.[1] && (
              <img
                src={product.images?.[1]}
                alt={`${product.title} secondary`}
                style={{ borderRadius: "20px", marginTop: "16px" }}
              />
            )}
          </div>
          <div>
            <h1 className="section-title">{product.title}</h1>
            <p>{product.productType}</p>
            <div className="review-stars">?????</div>
            <div className="price" style={{ marginTop: "10px" }}>
              <strong>${product.price}</strong>
              {product.compareAtPrice && <del>${product.compareAtPrice}</del>}
            </div>
            <p style={{ marginTop: "14px" }}>{product.seo?.description}</p>

            <div style={{ marginTop: "20px" }}>
              <h3>Benefits</h3>
              <ul>
                {product.description?.benefits?.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>

            <div style={{ marginTop: "20px" }}>
              <h3>Features</h3>
              <ul>
                {product.description?.features?.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <div style={{ marginTop: "20px" }}>
              <TrustBadges items={trustBadges} />
            </div>

            <AddToCartPanel product={product} />
          </div>
        </div>
      </div>
    </section>
  );
}
