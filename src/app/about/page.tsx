export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-16">
        <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-4">Our Story</p>
        <h1 className="text-4xl font-extralight text-white">About The Church</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
        <div>
          <p className="text-white/60 leading-relaxed mb-6">
            Founded on the belief that everyone deserves a place to belong, The Church has
            been a home for seekers, believers, and the curious alike. We are not a perfect
            church — we are a church of imperfect people, pursuing a perfect God together.
          </p>
          <p className="text-white/60 leading-relaxed">
            Our doors are open regardless of where you have been, what you have done, or
            how long you have been away. Grace is the foundation of everything we do.
          </p>
        </div>
        <div className="border-l border-white/10 pl-16">
          <p className="text-white/25 text-xs tracking-widest uppercase mb-4">Our Values</p>
          <ul className="flex flex-col gap-4">
            {["Authentic worship", "Biblical truth", "Radical grace", "Servant leadership", "Community over isolation"].map((v, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="text-white/20 text-xs mt-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-white/60 text-sm">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-16">
        <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-8">Leadership</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
          {[
            { name: "Pastor [Name]", role: "Senior Pastor", bio: "Leading with grace and vision for over a decade." },
            { name: "[Name]", role: "Worship Leader", bio: "Creating space for authentic encounter through music." },
            { name: "[Name]", role: "Pastoral Care", bio: "Walking with the congregation through life's seasons." },
          ].map((p, i) => (
            <div key={i} className="bg-[#0a0a0a] p-10">
              <div className="w-16 h-16 bg-white/5 border border-white/10 mb-6 flex items-center justify-center">
                <span className="text-white/20 text-xs">PHOTO</span>
              </div>
              <p className="text-white font-light mb-1">{p.name}</p>
              <p className="text-white/40 text-xs uppercase tracking-widest mb-4">{p.role}</p>
              <p className="text-white/40 text-sm leading-relaxed">{p.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
