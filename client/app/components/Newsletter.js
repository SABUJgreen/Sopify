export default function Newsletter() {
  return (
    <div className="card">
      <h3>Get glow updates + 10% off</h3>
      <p>Be the first to know about new formulas and skincare education.</p>
      <div className="newsletter">
        <input placeholder="Email address" type="email" />
        <button className="button button-primary">Join Newsletter</button>
      </div>
    </div>
  );
}
