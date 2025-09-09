import Link from "next/link";

export default function HomePage() {
  return (
    <section className="container py-16">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Applied Intelligence for <span className="text-baryonic-400">Real‑World Impact</span>
          </h1>
          <p className="mt-5 text-white/70 text-lg">
            We build AI systems that actually ship: data pipelines, automation, and intelligent apps that
            reduce costs and unlock new growth.
          </p>
          <div className="mt-8 flex gap-4">
            <Link className="btn text-white" href="/contact">Start a project</Link>
            <Link className="btn text-white" href="/services">Explore services</Link>
          </div>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              ["99.95%", "Uptime Targets"],
              ["< 12w", "From idea → MVP"],
              ["$2.5M+", "Value unlocked"],
              ["10x", "Ops efficiency"]
            ].map(([k,v]) => (
              <div key={k} className="card text-center">
                <div className="text-2xl font-bold">{k}</div>
                <div className="text-white/60 text-sm">{v}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h3 className="text-xl font-semibold mb-4">What we deliver</h3>
          <ul className="space-y-3 text-white/80">
            <li>• Production‑ready ML pipelines (ETL, feature stores, batch + real‑time)</li>
            <li>• GenAI assistants & knowledge search for teams</li>
            <li>• Analytics dashboards with actionable metrics</li>
            <li>• Cloud infrastructure (AWS/Azure/GCP) with IaC</li>
            <li>• Data governance, privacy, and security by design</li>
          </ul>
          <div className="mt-6">
            <img src="/brand.svg" alt="Baryonic Brand" className="opacity-80 w-24 h-24" />
          </div>
        </div>
      </div>
    </section>
  );
}
