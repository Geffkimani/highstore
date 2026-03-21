'use client';

import { Product } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import { X, Plus, Zap, Star, ShieldCheck } from 'lucide-react';
import { useState, useEffect } from 'react';
import { processCheckout } from '@/app/actions/checkout';
import { useRouter } from 'next/navigation';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { addToCart } = useCart();
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isQuickBuying, setIsQuickBuying] = useState(false);
  const [loading, setLoading] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  async function handleQuickBuy(e: React.FormEvent) {
    e.preventDefault();
    if (!phoneNumber) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('phone', phoneNumber);
    formData.append('amount', product.priceKsh.toString());
    const result = await processCheckout(formData);
    setLoading(false);
    if (result.success) {
      router.push('/order-success');
    } else {
      alert(result.error || 'Failed to initiate M-Pesa.');
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-zinc-950/90 backdrop-blur-md animate-in fade-in duration-300 overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-zinc-900 border border-emerald-900/30 rounded-[40px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 my-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-3 bg-zinc-800/80 text-zinc-400 rounded-full hover:bg-emerald-500 hover:text-black transition-all"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Side: Image & Visuals */}
          <div className="relative bg-zinc-800 flex items-center justify-center p-12 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-transparent"></div>
            <Image
              src={product.image}
              alt={product.altText}
              width={400}
              height={400}
              className="object-contain relative z-10 drop-shadow-[0_20px_50px_rgba(16,185,129,0.3)] hover:scale-110 transition-transform duration-700"
            />
            
            {/* Potency Meter Visual */}
            <div className="absolute bottom-8 left-8 right-8 bg-zinc-900/60 backdrop-blur-sm border border-emerald-500/10 p-6 rounded-3xl space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Moon Meter (Potency)</span>
                <span className="text-emerald-400 font-black italic">{product.potency}/10</span>
              </div>
              <div className="h-2 bg-zinc-800 rounded-full overflow-hidden flex gap-0.5">
                {[...Array(10)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-full flex-1 rounded-full transition-colors ${i < product.potency ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-zinc-700'}`}
                  ></div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Content & Action */}
          <div className="p-8 md:p-12 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex gap-2">
                  <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-500/20">
                    {product.category}
                  </span>
                  {product.badge && (
                    <span className="bg-amber-400/10 text-amber-400 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-amber-400/20">
                      {product.badge}
                    </span>
                  )}
                </div>
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-50 uppercase italic leading-none">
                  {product.name}
                </h2>
                <p className="text-emerald-500 font-bold tracking-widest uppercase text-xs italic">
                  {product.thcMg}mg THC per unit • {product.flavor}
                </p>
              </div>

              <p className="text-zinc-400 text-lg font-medium leading-relaxed italic">
                &quot;{product.description}&quot;
              </p>

              {/* Ingredients & Safety */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-zinc-800">
                <div className="space-y-2">
                  <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                    <Star className="w-3 h-3 text-emerald-500" />
                    Ingredients
                  </h4>
                  <p className="text-xs text-zinc-300 font-medium leading-loose">
                    {product.ingredients.join(', ')}
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                    <ShieldCheck className="w-3 h-3 text-emerald-500" />
                    Safety Batch
                  </h4>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase italic">
                    Tested for purity. 100% discrete shipping guaranteed.
                  </p>
                </div>
              </div>
            </div>

            {/* Price & Actions */}
            <div className="space-y-4 pt-8">
              <div className="flex items-center justify-between">
                <div className="flex flex-col leading-none">
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Total Price</span>
                  <span className="text-4xl font-black text-emerald-400">KES {product.priceKsh.toLocaleString()}</span>
                </div>
                <button
                  onClick={() => { addToCart(product); onClose(); }}
                  className="px-8 py-4 bg-zinc-800 text-zinc-300 font-black rounded-2xl hover:bg-zinc-700 transition-all flex items-center gap-2 uppercase text-xs tracking-widest"
                >
                  <Plus className="w-5 h-5" />
                  Add to Cart
                </button>
              </div>

              {!isQuickBuying ? (
                <button
                  onClick={() => setIsQuickBuying(true)}
                  className="w-full py-5 bg-emerald-500 text-black font-black text-lg rounded-2xl hover:bg-emerald-400 transition-all hover:scale-[1.02] flex items-center justify-center gap-3 shadow-[0_20px_40px_-10px_rgba(16,185,129,0.4)] uppercase tracking-tight"
                >
                  <Zap className="w-6 h-6 fill-current" />
                  Initiate One-Click M-Pesa
                </button>
              ) : (
                <form onSubmit={handleQuickBuy} className="flex gap-2 animate-in slide-in-from-bottom-4">
                  <input
                    autoFocus
                    type="text"
                    placeholder="Enter M-Pesa Number (07...)"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="flex-1 bg-zinc-800 border-2 border-emerald-500/40 rounded-2xl px-6 py-4 text-zinc-50 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-emerald-500 text-black px-8 py-4 rounded-2xl font-black uppercase text-sm min-w-[120px]"
                  >
                    {loading ? '...' : 'PAY NOW'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
