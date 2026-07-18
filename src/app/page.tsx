import Link from "next/link";

const services = [
  { day: "Sunday", time: "9:00 AM", type: "Morning Worship" },
  { day: "Sunday", time: "11:00 AM", type: "Family Service" },
  { day: "Wednesday", time: "7:00 PM", type: "Midweek Prayer" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center px-6 text-center border-b border-white/10">
        <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-8">Welcome</p>
        <h1 className="text-5xl md:text-7xl font-extralight tracking-tight mb-6 leading-none">
          The Church
        </h1>
        <div className="w-12 h-px bg-white/20 mx-auto mb-6" />
        <p className="text-white/50 text-lg font-light max-w-md leading-relaxed">
          A place of worship, community, and grace.
          <br />All are welcome.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-12">
          <Link
            href="/live"
            className="border border-white text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-all"
          >
            Watch Live
          </Link>
          <Link
            href="/sermons"
            className="border border-white/30 text-white/60 px-8 py-3 text-sm tracking-widest uppercase hover:border-white/60 hover:text-white transition-all"
          >
            Sermons
          </Link>
        </div>
      </section>

      {/* Service times */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-12 text-center">
          Service Times
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
          {services.map((s, i) => (
            <div key={i} className="bg-[#0a0a0a] p-10 text-center">
              <p className="text-white/40 text-xs tracking-widest uppercase mb-2">{s.day}</p>
              <p className="text-white text-3xl font-extralight mb-2">{s.time}</p>
              <p className="text-white/50 text-sm">{s.type}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-white/10" />

      {/* Three pillars */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div>
            <p className="text-white/25 text-xs tracking-widest uppercase mb-4">01</p>
            <h3 className="text-white font-light text-xl mb-4">Worship</h3>
            <p className="text-white/40 text-sm leading-relaxed">
              Join us each Sunday for Spirit-led worship services that uplift,
              inspire, and draw you closer to God.
            </p>
          </div>
          <div>
            <p className="text-white/25 text-xs tracking-widest uppercase mb-4">02</p>
            <h3 className="text-white font-light text-xl mb-4">Community</h3>
            <p className="text-white/40 text-sm leading-relaxed">
              Life is better together. Connect with others through small groups,
              prayer circles, and community events.
            </p>
          </div>
          <div>
            <p className="text-white/25 text-xs tracking-widest uppercase mb-4">03</p>
            <h3 className="text-white font-light text-xl mb-4">Outreach</h3>
            <p className="text-white/40 text-sm leading-relaxed">
              We are called to serve. Join us in making a tangible difference in
              our city and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <div className="border-t border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-white font-light text-2xl mb-2">New here?</h2>
            <p className="text-white/40 text-sm">
              Register as a member — it is free, always will be.
            </p>
          </div>
          <Link
            href="/register"
            className="border border-[#c9a84c] text-[#c9a84c] px-8 py-3 text-sm tracking-widest uppercase hover:bg-[#c9a84c] hover:text-black transition-all whitespace-nowrap"
          >
            Join the Community
          </Link>
        </div>
      </div>

      {/* Prayer */}
      <div className="max-w-6xl mx-auto px-6 py-24 text-center">
        <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-6">We pray together</p>
        <h2 className="text-white font-extralight text-3xl md:text-4xl mb-6">
          Submit a Prayer Request
        </h2>
        <p className="text-white/40 text-sm max-w-md mx-auto mb-10 leading-relaxed">
          Our pastoral team reads every request and lifts them up in prayer.
          Your request can be anonymous.
        </p>
        <Link
          href="/prayer"
          className="border border-white/30 text-white/60 px-8 py-3 text-sm tracking-widest uppercase hover:border-white hover:text-white transition-all"
        >
          Send a Prayer Request
        </Link>
      </div>
    </div>
  );
}
