import { Search } from "lucide-react";

const sermons = [
  {
    id: 1,
    title: "Walking in Faith",
    speaker: "Pastor John",
    date: "2024-07-14",
    series: "Faith Foundations",
    description: "An exploration of what it means to trust God in uncertain times.",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    id: 2,
    title: "The Grace of God",
    speaker: "Pastor John",
    date: "2024-07-07",
    series: "Grace Series",
    description: "Understanding God's unmerited favour in our daily lives.",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    id: 3,
    title: "Community and Purpose",
    speaker: "Pastor Sarah",
    date: "2024-06-30",
    series: "Together",
    description: "How we are stronger when we journey together in Christ.",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    id: 4,
    title: "Renewing Your Mind",
    speaker: "Pastor John",
    date: "2024-06-23",
    series: "Faith Foundations",
    description: "Romans 12:2 — a practical guide to transforming how we think.",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    id: 5,
    title: "Prayer That Moves Mountains",
    speaker: "Pastor Sarah",
    date: "2024-06-16",
    series: "Prayer Series",
    description: "Practical keys to a deeper, more consistent prayer life.",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    id: 6,
    title: "Forgiveness and Freedom",
    speaker: "Pastor John",
    date: "2024-06-09",
    series: "Grace Series",
    description: "The liberating power of choosing to forgive — ourselves and others.",
    youtubeId: "dQw4w9WgXcQ",
  },
];

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function SermonsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-16">
        <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-4">Archive</p>
        <h1 className="text-4xl font-extralight text-white mb-8">Sermons</h1>

        {/* Search bar (static — wire to DB for dynamic) */}
        <div className="relative max-w-md">
          <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Search by title, speaker, or series..."
            className="w-full pl-10 pr-4 py-3 text-sm bg-[#111] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-white/30"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
        {sermons.map((sermon) => (
          <div key={sermon.id} className="bg-[#0a0a0a] p-8 flex flex-col gap-4">
            {/* Thumbnail */}
            <div className="aspect-video bg-[#111] border border-white/10 flex items-center justify-center">
              <div className="text-white/20 text-xs tracking-widest">VIDEO</div>
            </div>

            <div>
              <p className="text-white/30 text-xs tracking-widest uppercase mb-1">
                {sermon.series} &middot; {formatDate(sermon.date)}
              </p>
              <h3 className="text-white font-light text-lg mb-1">{sermon.title}</h3>
              <p className="text-white/50 text-xs mb-3">{sermon.speaker}</p>
              <p className="text-white/40 text-sm leading-relaxed line-clamp-2">
                {sermon.description}
              </p>
            </div>

            <a
              href={`https://www.youtube.com/watch?v=${sermon.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto text-white/50 hover:text-white text-xs tracking-widest uppercase border-t border-white/10 pt-4 transition-colors"
            >
              Watch Sermon &rarr;
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
