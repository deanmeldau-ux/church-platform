"use client";
import { useState } from "react";

export default function PrayerPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", request: "", anonymous: false });
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/prayer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setSubmitted(true);
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
        <div className="w-12 h-px bg-white/20 mx-auto mb-8" />
        <h2 className="text-3xl font-extralight text-white mb-4">Request received</h2>
        <p className="text-white/50 text-sm max-w-sm leading-relaxed">
          Our pastoral team has received your request and will hold you in prayer.
          You are not alone.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-4">We pray together</p>
      <h1 className="text-4xl font-extralight text-white mb-4">Prayer Request</h1>
      <p className="text-white/50 text-sm leading-relaxed mb-12 max-w-md">
        Share your prayer request below. Our pastoral team reads every request and lifts
        them up in prayer. Your request can be completely anonymous.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div>
          <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">
            Your Name (optional)
          </label>
          <input
            type="text"
            placeholder="First name or leave blank"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full py-3 px-4 text-sm border border-white/20 bg-[#0a0a0a] text-white placeholder-white/30 focus:outline-none focus:border-white/40"
          />
        </div>

        <div>
          <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">
            Prayer Request <span className="text-white/20">(required)</span>
          </label>
          <textarea
            required
            rows={6}
            placeholder="Share what is on your heart..."
            value={form.request}
            onChange={(e) => setForm({ ...form, request: e.target.value })}
            className="w-full py-3 px-4 text-sm border border-white/20 bg-[#0a0a0a] text-white placeholder-white/30 focus:outline-none focus:border-white/40 resize-none"
          />
        </div>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.anonymous}
            onChange={(e) => setForm({ ...form, anonymous: e.target.checked })}
            className="w-4 h-4 border border-white/30 bg-[#0a0a0a] accent-white"
          />
          <span className="text-white/50 text-sm">Keep this request anonymous</span>
        </label>

        <button
          type="submit"
          disabled={loading || !form.request}
          className="py-4 text-sm tracking-widest uppercase border border-white text-white hover:bg-white hover:text-black transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          {loading ? "Sending..." : "Submit Prayer Request"}
        </button>
      </form>

      <div className="mt-16 border-t border-white/10 pt-8">
        <p className="text-white/25 text-xs leading-relaxed">
          If you are in crisis or need immediate support, please reach out to:{" "}
          <span className="text-white/50">SADAG 0800 456 789</span> or{" "}
          <span className="text-white/50">Suicide Crisis Line 0800 567 567</span> — open 24/7.
        </p>
      </div>
    </div>
  );
}
