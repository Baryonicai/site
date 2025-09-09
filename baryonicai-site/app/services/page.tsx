export default function Services() {
  const items = [
    { title: "AI Automations", desc: "Reduce manual work with smart agents and integrations." },
    { title: "Data Platforms", desc: "Modern data stacks: ingestion, warehousing, and analytics." },
    { title: "Custom ML", desc: "Forecasting, recommendations, anomaly detection, NLP." },
    { title: "GenAI Apps", desc: "Chat interfaces, document Q&A, RAG, and workflow copilots." },
    { title: "Cloud & DevOps", desc: "Secure, scalable infra with Terraform + CI/CD." },
    { title: "Advisory", desc: "Roadmaps, audits, and AI adoption strategies." }
  ];
  return (
    <section className="container py-16">
      <h1 className="text-4xl font-bold">Services</h1>
      <p className="mt-3 text-white/70">Pick a starting point or ask for something custom.</p>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {items.map(i => (
          <div key={i.title} className="card">
            <h3 className="font-semibold text-xl">{i.title}</h3>
            <p className="text-white/70 mt-2">{i.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
