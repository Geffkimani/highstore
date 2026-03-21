'use client';

import Link from 'next/link';

interface HeroProps {
  featuredSlug?: string;
}

export default function Hero({ featuredSlug }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 overflow-hidden"
    >
      {/* Optimized Background Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
      w-[500px] h-[500px] md:w-[800px] md:h-[800px] 
      bg-emerald-600/20 blur-[80px] md:blur-[120px] 
      rounded-full -z-10"></div>

      <div className="absolute bottom-0 right-0 
      w-[250px] h-[250px] md:w-[400px] md:h-[400px] 
      bg-purple-600/10 blur-[80px] 
      rounded-full -z-10"></div>

      <div className="max-w-4xl space-y-6">
        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-tight bg-gradient-to-b from-white to-emerald-400 bg-clip-text text-transparent">
          BAKE THE WORLD <br /> A BETTER PLACE
        </h1>

        {/* Subtext (cleaner + readable) */}
        <p className="text-lg sm:text-xl md:text-2xl font-light text-zinc-400 max-w-2xl mx-auto">
          Premium infused cookies & gummies made to elevate your vibe.  
          Fresh batches. Smooth highs. No regrets.
        </p>

        {/* Conversion Boosters */}
        <div className="space-y-2">
          <p className="text-sm text-emerald-400 font-medium">
            🔥 Fresh batch drops daily — limited stock
          </p>
          <p className="text-xs text-zinc-500">
            Trusted by 1,000+ happy customers
          </p>
        </div>

        {/* CTA */}
        <div className="pt-6">
          <Link
            href={featuredSlug ? `#products` : "#products"} // Using #products for now as per current structure
            aria-label="Browse cannabis-infused cookies and gummies"
            className="inline-block px-8 py-4 bg-emerald-500 text-black font-bold rounded-full 
            hover:bg-emerald-400 hover:scale-105 active:scale-95 
            transition-all shadow-[0_0_30px_-10px_rgba(16,185,129,0.5)]"
          >
            🍪 Shop Fresh Bites
          </Link>
        </div>
      </div>
    </section>
  );
}
