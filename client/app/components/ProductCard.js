import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="card product-card">
      <img src={product.images?.[0]} alt={product.title} />
      <h3>{product.title}</h3>
      <p>{product.productType}</p>
      <div className="price">
        <strong>${product.price}</strong>
        {product.compareAtPrice && <del>${product.compareAtPrice}</del>}
      </div>
      <Link className="button button-secondary" href={`/product/${product.handle}`}>
        View Product
      </Link>
    </div>
  );
}
