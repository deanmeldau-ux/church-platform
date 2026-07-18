"use client";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Wire to Supabase auth.signInWithPassword() — see README
    alert("Login flow — wire to Supabase (see README)");
  }

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-4">Welcome back</p>
      <h1 className="text-4xl font-extralight text-white mb-10">Log In</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">Email</label>
          <input required type="email" placeholder="you@example.com" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full py-3 px-4 text-sm border border-white/20 bg-[#0a0a0a] text-white placeholder-white/30 focus:outline-none focus:border-white/40"
          />
        </div>
        <div>
          <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">Password</label>
          <input required type="password" placeholder="Your password" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full py-3 px-4 text-sm border border-white/20 bg-[#0a0a0a] text-white placeholder-white/30 focus:outline-none focus:border-white/40"
          />
        </div>
        <button type="submit"
          className="py-4 text-sm tracking-widest uppercase border border-white text-white hover:bg-white hover:text-black transition-all mt-2"
        >
          Log In
        </button>
      </form>

      <p className="text-white/30 text-xs mt-6 text-center">
        New here?{" "}
        <Link href="/register" className="text-white/60 hover:text-white transition-colors">Create a free account</Link>
      </p>
    </div>
  );
}
