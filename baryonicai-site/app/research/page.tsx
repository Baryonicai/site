export default function Research() {
  return (
    <section className="container py-16">
      <h1 className="text-4xl font-bold">Research</h1>
      <p className="mt-3 text-white/70">We bridge academic rigor and practical delivery.</p>
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <article className="card">
          <h3 className="text-xl font-semibold">Human‑Centered Safety Models</h3>
          <p className="text-white/70 mt-2">From perception to precision: aligning human comfort and robot motion.</p>
        </article>
        <article className="card">
          <h3 className="text-xl font-semibold">Flexible Robotics</h3>
          <p className="text-white/70 mt-2">Quantifying flexibility for better task‑robot matching across domains.</p>
        </article>
      </div>
    </section>
  );
}
