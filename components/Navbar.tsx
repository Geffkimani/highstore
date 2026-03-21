'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { ShoppingCart } from 'lucide-react';

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-emerald-900/50 px-4 sm:px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="text-xl sm:text-2xl font-bold tracking-tighter text-emerald-400 hover:text-emerald-300 transition-colors">
          NOVA<span className="text-zinc-50">BITES</span>
        </Link>

        {/* Right Side */}
        <div className="flex items-center gap-4 sm:gap-6">

          {/* Shop Link */}
          <Link 
            href="/#products" 
            className="hidden sm:block text-sm font-medium hover:text-emerald-400 transition-colors"
          >
            Shop
          </Link>

          {/* CTA Button */}
          <Link
            href="/#products"
            className="hidden sm:inline-block px-4 py-2 bg-emerald-500 text-black text-sm font-bold rounded-full 
            hover:bg-emerald-400 active:scale-95 transition-all"
          >
            Shop Now
          </Link>

          {/* Cart */}
          <Link 
            href="/checkout" 
            aria-label="View cart and checkout"
            className="relative group"
          >
            <ShoppingCart className="w-6 h-6 text-emerald-400 group-hover:text-emerald-300 transition-colors" />
            
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-emerald-500 text-black text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </Link>

        </div>
      </div>
    </nav>
  );
}
