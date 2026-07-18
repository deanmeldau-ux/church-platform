"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/sermons", label: "Sermons" },
  { href: "/live", label: "Live" },
  { href: "/prayer", label: "Prayer" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="border-b border-white/10 bg-[#0a0a0a] sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-white font-light tracking-[0.2em] uppercase text-sm">
          The Church
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-white/60 hover:text-white text-sm tracking-wide transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/members"
            className="text-white/60 hover:text-white text-sm tracking-wide transition-colors"
          >
            Members
          </Link>
          <Link
            href="/donate"
            className="border border-[#c9a84c] text-[#c9a84c] px-4 py-1.5 text-sm tracking-wide hover:bg-[#c9a84c] hover:text-black transition-all"
          >
            Give
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white/60"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#0a0a0a] px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-white/70 text-sm tracking-wide"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/members"
            onClick={() => setOpen(false)}
            className="text-white/70 text-sm tracking-wide"
          >
            Members
          </Link>
          <Link
            href="/donate"
            onClick={() => setOpen(false)}
            className="border border-[#c9a84c] text-[#c9a84c] px-4 py-2 text-sm tracking-wide text-center"
          >
            Give
          </Link>
        </div>
      )}
    </nav>
  );
}
