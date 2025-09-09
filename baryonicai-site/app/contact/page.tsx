'use client';
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Sending...");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    setStatus(json.ok ? "Thanks — we'll be in touch!" : (json.error ?? "Something went wrong."));
    if (json.ok) form.reset();
  }

  return (
    <section className="container py-16">
      <h1 className="text-4xl font-bold">Contact</h1>
      <p className="mt-3 text-white/70">Tell us about your project.</p>
      <form onSubmit={onSubmit} className="mt-8 grid md:grid-cols-2 gap-6">
        <input name="name" placeholder="Your name" required className="card" />
        <input type="email" name="email" placeholder="Email" required className="card" />
        <input name="company" placeholder="Company" className="card md:col-span-2" />
        <textarea name="message" placeholder="What do you want to build?" rows={6} required className="card md:col-span-2"></textarea>
        <button className="btn text-white md:col-span-2" type="submit">Send</button>
      </form>
      {status && <p className="mt-4 text-white/80">{status}</p>}
    </section>
  );
}
