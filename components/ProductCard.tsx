'use client';

import { Product } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import { Plus, Zap, Loader2, CheckCircle2, Maximize2 } from 'lucide-react';
import { useState } from 'react';
import { processCheckout } from '@/app/actions/checkout';
import { useRouter } from 'next/navigation';
import ProductModal from './ProductModal';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [isQuickBuying, setIsQuickBuying] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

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
      setSuccess(true);
      router.push('/order-success');
    } else {
      alert(result.error || 'Failed to initiate M-Pesa. Please try again.');
    }
  }

  return (
    <>
      <div className="group bg-zinc-900/40 border border-emerald-900/30 rounded-3xl p-5 hover:border-emerald-500/50 transition-all duration-500 hover:bg-zinc-900/60 flex flex-col gap-4 relative overflow-hidden">
        {/* Product Image & Badges */}
        <div 
          onClick={() => setIsModalOpen(true)}
          className="relative aspect-square overflow-hidden rounded-2xl bg-zinc-800 flex items-center justify-center cursor-pointer group/img"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent"></div>
          <Image
            src={product.image}
            alt={product.altText}
            width={150}
            height={150}
            className="object-contain opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
          />
          
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity">
            <div className="bg-emerald-500 text-black p-2 rounded-full scale-0 group-hover/img:scale-100 transition-transform duration-500">
              <Maximize2 className="w-5 h-5" />
            </div>
          </div>

          {/* Top Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.badge && (
              <div className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-tighter shadow-lg ${
                product.badge === 'Best Seller' 
                  ? 'bg-amber-400 text-black shadow-amber-400/20' 
                  : 'bg-cyan-400 text-black shadow-cyan-400/20'
              }`}>
                {product.badge}
              </div>
            )}
          </div>

          {/* Right Info Tags */}
          <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
            <div className="bg-emerald-500/10 backdrop-blur-sm border border-emerald-500/20 px-2 py-0.5 rounded-full">
              <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">{product.category}</span>
            </div>
            <div className="bg-zinc-950/50 backdrop-blur-sm border border-zinc-500/20 px-2 py-0.5 rounded-md">
              <span className="text-[9px] font-black text-zinc-300">{product.thcMg}mg THC</span>
            </div>
          </div>
        </div>

        {/* Details */}
        <div onClick={() => setIsModalOpen(true)} className="flex flex-col flex-1 gap-1.5 cursor-pointer">
          <h3 className="text-xl font-bold tracking-tight text-zinc-50 leading-tight group-hover:text-emerald-400 transition-colors">{product.name}</h3>
          <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">{product.description}</p>
          <div className="flex items-center gap-2">
            <div className="h-1 flex-1 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" style={{ width: `${product.potency * 10}%` }}></div>
            </div>
            <span className="text-[9px] font-black text-emerald-500/60 uppercase">Potency {product.potency}/10</span>
          </div>
        </div>

        {/* Pricing & Actions */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <span className="text-xl font-black text-emerald-400">KES {product.priceKsh.toLocaleString()}</span>
            <button
              onClick={() => addToCart(product)}
              title="Add to cart"
              className="p-2.5 bg-zinc-800 text-zinc-400 rounded-xl hover:bg-emerald-500 hover:text-black transition-all active:scale-90"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Buy Button / Input */}
          <div className="relative">
            {!isQuickBuying ? (
              <button
                onClick={() => setIsQuickBuying(true)}
                className="w-full py-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-emerald-500 hover:text-black transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-3.5 h-3.5 fill-current" />
                Quick M-Pesa Buy
              </button>
            ) : (
              <form onSubmit={handleQuickBuy} className="flex gap-1 animate-in slide-in-from-bottom-2 duration-300">
                <input
                  autoFocus
                  type="text"
                  placeholder="07..."
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="flex-1 bg-zinc-800 border border-emerald-500/40 rounded-lg px-3 py-2 text-xs text-zinc-50 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  disabled={loading || success}
                  className="bg-emerald-500 text-black px-3 py-2 rounded-lg font-bold text-[10px] uppercase flex items-center justify-center min-w-[60px] disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : success ? <CheckCircle2 className="w-3.5 h-3.5" /> : 'PAY'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsQuickBuying(false)}
                  className="bg-zinc-800 text-zinc-400 px-2 py-2 rounded-lg hover:text-zinc-200"
                >
                  <Plus className="w-3.5 h-3.5 rotate-45" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {isModalOpen && (
        <ProductModal 
          product={product} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </>
  );
}
