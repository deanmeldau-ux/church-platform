export default function LivePage() {
  const nextServices = [
    { day: "Sunday", date: "21 July 2024", time: "9:00 AM" },
    { day: "Sunday", date: "21 July 2024", time: "11:00 AM" },
    { day: "Wednesday", date: "24 July 2024", time: "7:00 PM" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-12">
        <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-4">Online Service</p>
        <h1 className="text-4xl font-extralight text-white">Live Stream</h1>
      </div>

      {/* Stream embed placeholder — replace YouTube channel ID */}
      <div className="aspect-video bg-[#111] border border-white/10 flex flex-col items-center justify-center mb-12">
        <div className="text-center">
          <p className="text-white/20 text-xs tracking-widest uppercase mb-4">Live Stream</p>
          <p className="text-white/40 text-sm mb-2">Service begins soon</p>
          <p className="text-white/25 text-xs">
            Replace this block with your YouTube live embed or Mux player
          </p>
        </div>
      </div>

      {/* Upcoming services */}
      <div className="border-t border-white/10 pt-12">
        <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-8">Upcoming Services</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
          {nextServices.map((s, i) => (
            <div key={i} className="bg-[#0a0a0a] p-8 text-center">
              <p className="text-white/30 text-xs uppercase tracking-widest mb-2">{s.day}</p>
              <p className="text-white text-sm mb-1">{s.date}</p>
              <p className="text-white/60 text-2xl font-extralight">{s.time}</p>
            </div>
          ))}
        </div>
      </div>

      {/* YouTube embed usage note */}
      <div className="mt-12 border border-white/10 p-8 bg-[#111]">
        <p className="text-white/50 text-xs tracking-widest uppercase mb-3">Setup note</p>
        <p className="text-white/40 text-sm leading-relaxed">
          To go live: replace the stream placeholder above with your YouTube Live embed URL.
          Format:{" "}
          <span className="text-white/60 font-mono text-xs">
            https://www.youtube.com/embed/live_stream?channel=YOUR_CHANNEL_ID
          </span>
          {". "}
          For professional streaming with private hosting, upgrade to Mux.com.
        </p>
      </div>
    </div>
  );
}
