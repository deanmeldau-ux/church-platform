"use client";
import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", password: "" });
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Wire to Supabase auth — see README
    setDone(true);
  }

  if (done) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
        <div className="w-12 h-px bg-[#c9a84c] mx-auto mb-8" />
        <h2 className="text-3xl font-extralight text-white mb-4">Welcome to the family</h2>
        <p className="text-white/50 text-sm">Check your email to confirm your account.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-4">Free membership</p>
      <h1 className="text-4xl font-extralight text-white mb-4">Create Account</h1>
      <p className="text-white/50 text-sm mb-10">No fees. No obligations. Just community.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">First Name</label>
            <input required type="text" placeholder="Jane" value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              className="w-full py-3 px-4 text-sm border border-white/20 bg-[#0a0a0a] text-white placeholder-white/30 focus:outline-none focus:border-white/40"
            />
          </div>
          <div>
            <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">Last Name</label>
            <input required type="text" placeholder="Smith" value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              className="w-full py-3 px-4 text-sm border border-white/20 bg-[#0a0a0a] text-white placeholder-white/30 focus:outline-none focus:border-white/40"
            />
          </div>
        </div>
        <div>
          <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">Email</label>
          <input required type="email" placeholder="you@example.com" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full py-3 px-4 text-sm border border-white/20 bg-[#0a0a0a] text-white placeholder-white/30 focus:outline-none focus:border-white/40"
          />
        </div>
        <div>
          <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">Phone (optional)</label>
          <input type="tel" placeholder="+27 82 000 0000" value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full py-3 px-4 text-sm border border-white/20 bg-[#0a0a0a] text-white placeholder-white/30 focus:outline-none focus:border-white/40"
          />
        </div>
        <div>
          <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">Password</label>
          <input required type="password" placeholder="Create a password" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full py-3 px-4 text-sm border border-white/20 bg-[#0a0a0a] text-white placeholder-white/30 focus:outline-none focus:border-white/40"
          />
        </div>
        <button type="submit"
          className="py-4 text-sm tracking-widest uppercase border border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c] hover:text-black transition-all mt-2"
        >
          Join the Community
        </button>
      </form>

      <p className="text-white/30 text-xs mt-6 text-center">
        Already have an account?{" "}
        <Link href="/login" className="text-white/60 hover:text-white transition-colors">Log in</Link>
      </p>
    </div>
  );
}
