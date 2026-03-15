import { fetchJSON } from "../lib/api";

export default async function PrivacyPage() {
  const policies = await fetchJSON("/api/policies");

  return (
    <section className="section">
      <div className="container">
        <div className="page-hero">
          <h1 className="section-title">Privacy Policy</h1>
        </div>
        <div className="page-card">
          <p>{policies.privacy}</p>
        </div>
      </div>
    </section>
  );
}
