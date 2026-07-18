import Link from "next/link";

export default function MembersPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
      <div className="w-12 h-px bg-white/20 mx-auto mb-8" />
      <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-4">Community</p>
      <h1 className="text-4xl font-extralight text-white mb-4">Members Area</h1>
      <p className="text-white/50 text-sm max-w-sm leading-relaxed mb-10">
        Membership is completely free. Create an account to access exclusive sermons,
        submit prayer requests, and connect with the community.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/login"
          className="border border-white text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-all"
        >
          Log In
        </Link>
        <Link
          href="/register"
          className="border border-white/30 text-white/60 px-8 py-3 text-sm tracking-widest uppercase hover:border-white hover:text-white transition-all"
        >
          Create Account
        </Link>
      </div>
    </div>
  );
}
