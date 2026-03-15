import { fetchJSON } from "../lib/api";
import CollectionCard from "../components/CollectionCard";
import ProductCard from "../components/ProductCard";

export default async function CollectionsPage({ searchParams }) {
  const selected = searchParams?.collection;
  const [collections, products] = await Promise.all([
    fetchJSON("/api/collections"),
    fetchJSON(selected ? `/api/products?collection=${selected}` : "/api/products")
  ]);

  return (
    <section className="section">
      <div className="container">
        <div className="page-hero">
          <h1 className="section-title">Collections</h1>
          <p className="section-sub">Browse routines by skin concern and texture preference.</p>
        </div>
        <div className="grid-3">
          {collections.map((c) => (
            <CollectionCard key={c.handle} collection={c} />
          ))}
        </div>

        <div style={{ marginTop: "40px" }}>
          <h2 className="section-title">{selected ? "Filtered Products" : "All Products"}</h2>
          <div className="grid-3" style={{ marginTop: "20px" }}>
            {products.map((p) => (
              <ProductCard key={p.handle} product={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
