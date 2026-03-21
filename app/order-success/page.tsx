'use client';

import Navbar from '@/components/Navbar';
import { useCart } from '@/context/CartContext';
import { CheckCircle, Truck, Cookie, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';

export default function OrderSuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    // Clear cart on successful order landing
    clearCart();
  }, [clearCart]);

  return (
    <main className="min-h-screen bg-zinc-950 pt-32 pb-24 px-6 flex flex-col items-center">
      <Navbar />
      
      <div className="max-w-2xl w-full text-center space-y-12">
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-emerald-500 blur-3xl opacity-20 animate-pulse"></div>
          <div className="relative bg-zinc-900 border border-emerald-500/30 rounded-[40px] p-12 md:p-16 space-y-8 shadow-2xl">
            <div className="inline-flex p-6 bg-emerald-500/10 rounded-full animate-bounce">
              <CheckCircle className="w-16 h-16 text-emerald-500" />
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-50 uppercase italic leading-tight">
                Order Received & <br />
                <span className="text-emerald-500 italic underline decoration-zinc-800">We&apos;re getting baked!</span>
              </h1>
              <p className="text-zinc-400 font-medium text-lg leading-relaxed">
                Your payment was initiated successfully. Please check your phone for the M-Pesa prompt. 
                Once confirmed, our chefs will start prepping your cosmic treats.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-zinc-950/50 p-6 rounded-3xl border border-emerald-900/10 flex flex-col items-center gap-3">
                <Truck className="w-8 h-8 text-emerald-500" />
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest text-center">Lightning Delivery</span>
              </div>
              <div className="bg-zinc-950/50 p-6 rounded-3xl border border-emerald-900/10 flex flex-col items-center gap-3">
                <Cookie className="w-8 h-8 text-emerald-500" />
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest text-center">Freshly Baked</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 items-center">
          <Link
            href="/"
            className="px-12 py-5 bg-emerald-500 text-black font-black text-xl rounded-2xl hover:bg-emerald-400 transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)] flex items-center gap-3"
          >
            <Sparkles className="w-6 h-6" />
            BACK TO STORE
          </Link>
          <p className="text-zinc-600 text-xs font-bold uppercase tracking-[0.2em] italic">
            &quot;Stay high-drated while you wait.&quot;
          </p>
        </div>
      </div>
    </main>
  );
}
