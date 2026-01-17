import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#fff1f5] via-[#fde7ef] to-[#fffafc] px-4">
      <div className="relative w-full max-w-md rounded-[32px] border border-pink-200/40 bg-white/80 p-8 shadow-[0_25px_70px_-30px_rgba(236,72,153,0.35)] backdrop-blur-md">
        
        {/* Floral soft blobs */}
        <div className="absolute -top-24 -left-24 h-56 w-56 rounded-full bg-pink-200/50 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-56 w-56 rounded-full bg-rose-200/50 blur-3xl" />

        <div className="relative space-y-7 text-center">
          {/* Flower icon */}
          {/* <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-pink-100 text-pink-500 text-2xl">
            🌸
          </div> */}

          <div className="space-y-2">
            <h1 className="text-3xl font-semibold text-[#3b2b2f]">
              Welcome
            </h1>
            <p className="text-sm text-[#7a5b63]">
              A gentle space to explore insights, manage data, and grow beautifully.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-400 px-6 py-3 text-sm font-medium text-white transition-all hover:from-pink-500 hover:to-rose-500 hover:shadow-lg hover:shadow-pink-300/40 active:scale-[0.96]"
          >
            Enter Dashboard
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
