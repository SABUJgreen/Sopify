import { fetchJSON } from "../lib/api";

export default async function FaqPage() {
  const faqs = await fetchJSON("/api/faqs");

  return (
    <section className="section">
      <div className="container">
        <div className="page-hero">
          <h1 className="section-title">FAQ</h1>
          <p className="section-sub">Answers to common questions about our formulas and shipping.</p>
        </div>
        <div className="page-card">
          {faqs.map((item) => (
            <div key={item.q} style={{ marginBottom: "16px" }}>
              <strong>{item.q}</strong>
              <p>{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
