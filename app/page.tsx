'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/products';
import { useState } from 'react';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'cookies' | 'gummies'>('all');

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const featuredProduct = products[0];

  return (
    <main className="min-h-screen bg-zinc-950 pb-12 sm:pb-24">
      <Navbar />
      <Hero featuredSlug={featuredProduct.slug} />

      <section id="products" className="max-w-7xl mx-auto px-6 py-12 sm:py-24">
        {/* Header & Filter */}
        <div className="flex flex-col gap-8 sm:gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4 text-center sm:text-left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-zinc-50 uppercase">
                FRESHLY <span className="text-emerald-500 italic">BAKED</span> GOODS
              </h2>
              <div className="h-1 w-24 bg-emerald-500 rounded-full mx-auto sm:mx-0"></div>
              <p className="text-zinc-400 font-medium">
                Bake the world a better place, one cookie at a time.
              </p>
            </div>

            {/* Category Tabs */}
            <div className="flex p-1 bg-zinc-900/50 backdrop-blur-sm border border-emerald-900/20 rounded-2xl self-center sm:self-start">
              {(['all', 'cookies', 'gummies'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                    activeCategory === cat 
                      ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' 
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 min-h-[400px]">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 sm:py-24 border-t border-emerald-900/20 text-center space-y-4">
        <p className="text-zinc-500 font-mono tracking-widest text-xs uppercase">
          &copy; {new Date().getFullYear()} HIGHSTORE. WE DON&apos;T TRACK COOKIES, WE BAKE THEM.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 text-zinc-600 text-[10px] font-bold tracking-widest uppercase">
          <span className="hover:text-emerald-500 cursor-pointer transition-colors">Stay high-drated</span>
          <span className="hover:text-emerald-500 cursor-pointer transition-colors">Bake responsibly</span>
          <span className="hover:text-emerald-500 cursor-pointer transition-colors">Midnight munchies only</span>
        </div>
      </footer>
    </main>
  );
}
