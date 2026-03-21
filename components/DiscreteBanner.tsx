'use client';

import { ShieldCheck, Truck } from 'lucide-react';

export default function DiscreteBanner() {
  return (
    <div className="bg-emerald-950/40 border-b border-emerald-900/20 py-2 px-4 flex items-center justify-center gap-4 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
      <div className="flex items-center gap-1.5">
        <Truck className="w-3 h-3" />
        <span>Discrete Packaging</span>
      </div>
      <div className="w-1 h-1 bg-emerald-800 rounded-full"></div>
      <div className="flex items-center gap-1.5">
        <ShieldCheck className="w-3 h-3" />
        <span>Smell-Proof Delivery</span>
      </div>
    </div>
  );
}
