import { fetchJSON } from "../lib/api";

export default async function TermsPage() {
  const policies = await fetchJSON("/api/policies");

  return (
    <section className="section">
      <div className="container">
        <div className="page-hero">
          <h1 className="section-title">Terms of Service</h1>
        </div>
        <div className="page-card">
          <p>{policies.terms}</p>
        </div>
      </div>
    </section>
  );
}
