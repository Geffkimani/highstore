'use client';

import { useCart } from '@/context/CartContext';
import { processCheckout } from '@/app/actions/checkout';
import Navbar from '@/components/Navbar';
import { useState } from 'react';
import { Loader2, CheckCircle2, AlertCircle, Trash2, ShoppingBag, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { cart, totalPrice, removeFromCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const formData = new FormData(e.currentTarget);
    formData.append('amount', totalPrice.toString());

    const response = await processCheckout(formData);

    setLoading(false);
    if (response.success) {
      router.push('/order-success');
    } else {
      setStatus({
        type: 'error',
        message: response.error || 'Something went wrong.',
      });
    }
  }

  if (cart.length === 0 && !status) {
    return (
      <main className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 text-center">
        <Navbar />
        <div className="space-y-12 max-w-md relative">
          <div className="absolute inset-0 bg-emerald-500 blur-[100px] opacity-10 rounded-full animate-pulse"></div>
          
          <div className="relative space-y-6">
            <div className="inline-flex p-8 bg-zinc-900 border border-emerald-900/20 rounded-full animate-pulse">
              <ShoppingBag className="w-16 h-16 text-zinc-800" />
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-black text-zinc-50 tracking-tighter uppercase italic leading-none">
                Your Bag is <br /> <span className="text-emerald-500 underline decoration-zinc-800 italic">Empty.</span>
              </h2>
              <p className="text-zinc-500 font-medium italic">
                &quot;The only thing worse than an empty bag is an empty heart. Both can be filled with cookies.&quot;
              </p>
            </div>
          </div>

          <Link
            href="/#products"
            className="relative inline-flex items-center gap-3 px-10 py-5 bg-emerald-500 text-black font-black text-lg rounded-2xl hover:bg-emerald-400 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)]"
          >
            <Sparkles className="w-5 h-5" />
            GO SHOPPING
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-950 pt-32 pb-24 px-6">
      <Navbar />
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Cart Summary */}
        <div className="space-y-8">
          <h2 className="text-3xl font-black tracking-tighter text-zinc-50 uppercase italic">Your Munchies</h2>
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-4 bg-zinc-900/40 p-4 rounded-2xl border border-emerald-900/20">
                <div className="w-16 h-16 bg-zinc-800 rounded-xl flex items-center justify-center font-bold text-emerald-500">
                  {item.quantity}x
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-zinc-50">{item.name}</h3>
                  <p className="text-xs text-zinc-500 uppercase tracking-widest">{item.category}</p>
                </div>
                <div className="text-right">
                  <p className="font-black text-emerald-400">KES {(item.priceKsh * item.quantity).toLocaleString()}</p>
                  <button onClick={() => removeFromCart(item.id)} className="text-zinc-600 hover:text-red-500 transition-colors p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-emerald-900/20 flex justify-between items-center">
            <span className="text-zinc-400 font-bold uppercase tracking-widest">Grand Total</span>
            <span className="text-4xl font-black text-emerald-400">KES {totalPrice.toLocaleString()}</span>
          </div>
        </div>

        {/* Payment Form */}
        <div className="bg-zinc-900/60 p-8 rounded-[40px] border border-emerald-500/20 shadow-2xl space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-zinc-50 italic uppercase">Secure Checkout</h2>
            <p className="text-zinc-500 text-sm">Pay instantly via M-Pesa. A prompt will be sent to your phone.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest text-zinc-400 ml-4">M-Pesa Phone Number</label>
              <input
                type="text"
                id="phone"
                name="phone"
                required
                placeholder="e.g. 0712345678"
                className="w-full bg-zinc-800 border-2 border-emerald-900/30 rounded-2xl px-6 py-4 text-zinc-50 placeholder:text-zinc-600 focus:border-emerald-500/50 focus:outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-emerald-500 text-black font-black text-lg rounded-2xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)]"
            >
              {loading ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <>
                  PAY WITH M-PESA
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </>
              )}
            </button>
          </form>

          {status && (
            <div className={`p-4 rounded-2xl flex items-center gap-4 animate-in fade-in slide-in-from-top-4 ${status.type === 'success' ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border border-red-500/20 text-red-400'}`}>
              {status.type === 'success' ? <CheckCircle2 className="w-5 h-5 flex-shrink-0" /> : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
              <p className="text-sm font-medium">{status.message}</p>
            </div>
          )}

          <div className="pt-8 text-center border-t border-zinc-800">
             <p className="text-zinc-600 text-[10px] font-bold tracking-tighter italic uppercase leading-tight">
               &quot;If you think about it, we&apos;re all just atoms that like cookies.&quot; <br />
               Your data is encrypted, our cookies are legendary.
             </p>
          </div>
        </div>
      </div>
    </main>
  );
}
