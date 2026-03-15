export default function Testimonials({ items }) {
  return (
    <div className="grid-3">
      {items.map((t) => (
        <div className="card" key={t.name}>
          <div className="review-stars">{"★".repeat(t.rating)}</div>
          <p>“{t.quote}”</p>
          <strong>{t.name}</strong>
          <div>{t.location}</div>
        </div>
      ))}
    </div>
  );
}
