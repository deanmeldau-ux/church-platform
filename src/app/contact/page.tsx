"use client";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSent(true);
  }

  if (sent) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
        <div className="w-12 h-px bg-white/20 mx-auto mb-8" />
        <h2 className="text-3xl font-extralight text-white mb-4">Message sent</h2>
        <p className="text-white/50 text-sm">We will be in touch with you soon.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-4">Get in touch</p>
      <h1 className="text-4xl font-extralight text-white mb-4">Contact Us</h1>
      <p className="text-white/50 text-sm leading-relaxed mb-12">
        Whether you have a question, need direction, or just want to chat, we would
        love to hear from you.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
        <div>
          <p className="text-white/40 text-xs tracking-widest uppercase mb-4">Location</p>
          <p className="text-white/60 text-sm leading-relaxed">
            123 Church Street<br />
            Your City, 0000<br />
            South Africa
          </p>
        </div>
        <div>
          <p className="text-white/40 text-xs tracking-widest uppercase mb-4">Service Times</p>
          <p className="text-white/60 text-sm leading-relaxed">
            Sunday 9:00 AM<br />
            Sunday 11:00 AM<br />
            Wednesday 7:00 PM
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div>
          <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">Name</label>
          <input
            required
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full py-3 px-4 text-sm border border-white/20 bg-[#0a0a0a] text-white placeholder-white/30 focus:outline-none focus:border-white/40"
          />
        </div>
        <div>
          <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">Email</label>
          <input
            required
            type="email"
            placeholder="Your email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full py-3 px-4 text-sm border border-white/20 bg-[#0a0a0a] text-white placeholder-white/30 focus:outline-none focus:border-white/40"
          />
        </div>
        <div>
          <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">Message</label>
          <textarea
            required
            rows={5}
            placeholder="How can we help?"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full py-3 px-4 text-sm border border-white/20 bg-[#0a0a0a] text-white placeholder-white/30 focus:outline-none focus:border-white/40 resize-none"
          />
        </div>
        <button
          type="submit"
          className="py-4 text-sm tracking-widest uppercase border border-white text-white hover:bg-white hover:text-black transition-all"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
