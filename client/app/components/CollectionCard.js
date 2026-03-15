import Link from "next/link";

export default function CollectionCard({ collection }) {
  return (
    <div className="card">
      <img src={collection.image} alt={collection.title} />
      <h3>{collection.title}</h3>
      <p>{collection.description}</p>
      <Link className="button button-secondary" href={`/collections?collection=${collection.handle}`}>
        Explore {collection.title}
      </Link>
    </div>
  );
}
