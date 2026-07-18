import Link from "next/link";

export default function ThankYouPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
      <div className="w-12 h-px bg-[#c9a84c] mx-auto mb-8" />
      <h1 className="text-4xl font-extralight text-white mb-4">Thank you</h1>
      <p className="text-white/50 text-sm max-w-sm leading-relaxed mb-10">
        Your gift has been received. We are grateful for your generosity and your faith.
        May God bless you abundantly.
      </p>
      <Link
        href="/"
        className="border border-white/30 text-white/60 px-8 py-3 text-sm tracking-widest uppercase hover:border-white hover:text-white transition-all"
      >
        Back Home
      </Link>
    </div>
  );
}
