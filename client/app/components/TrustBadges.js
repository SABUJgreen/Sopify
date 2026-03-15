export default function TrustBadges({ items }) {
  return (
    <div className="badge-row">
      {items.map((b) => (
        <span className="badge" key={b}>{b}</span>
      ))}
    </div>
  );
}
