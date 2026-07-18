import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a] mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <p className="text-white font-light tracking-[0.2em] uppercase text-sm mb-3">
              The Church
            </p>
            <p className="text-white/40 text-xs leading-relaxed">
              A place of worship, community, and grace. All are welcome.
            </p>
          </div>

          <div>
            <p className="text-white/60 text-xs uppercase tracking-widest mb-3">Navigation</p>
            <div className="flex flex-col gap-2">
              {["/sermons", "/live", "/prayer", "/donate", "/about", "/contact"].map((href) => (
                <Link
                  key={href}
                  href={href}
                  className="text-white/40 hover:text-white/70 text-xs capitalize transition-colors"
                >
                  {href.replace("/", "")}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-white/60 text-xs uppercase tracking-widest mb-3">Crisis Support</p>
            <p className="text-white/40 text-xs leading-relaxed mb-1">
              If you are in distress, please reach out:
            </p>
            <p className="text-white text-sm font-light">SADAG: 0800 456 789</p>
            <p className="text-white text-sm font-light">Suicide Crisis: 0800 567 567</p>
            <p className="text-white/40 text-xs mt-2">Lines open 24/7 — free to call</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/25 text-xs">
            &copy; {new Date().getFullYear()} The Church. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-white/25 hover:text-white/50 text-xs transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
