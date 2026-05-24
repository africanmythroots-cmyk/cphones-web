'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';
import { useWishlistStore } from '../../store/useWishlistStore';
import ClientOnly from '../../components/ClientOnly';

export default function Wishlist() {
  const { items } = useWishlistStore();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-brand-navy/95 dark:text-slate-100">
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8">
        
        <h1 className="font-heading text-3xl font-extrabold text-slate-800 dark:text-white mb-6">
          Vifaa Ulivyovipenda <span className="text-brand-teal">/ My Wishlist</span>
        </h1>

        <ClientOnly>
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-20 bg-white border border-slate-100 rounded-3xl dark:bg-brand-navy dark:border-slate-800 shadow-sm">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange mb-4">
                <Heart size={32} />
              </div>
              <h2 className="font-heading text-xl font-bold">Huna vifaa ulivyovipenda bado / Wishlist is Empty</h2>
              <p className="text-slate-400 text-sm mt-1 max-w-xs">Start browsing our catalog and click the heart icon on any electronic item to save it here!</p>
              <Link href="/products" className="mt-6 rounded-full bg-brand-teal hover:bg-brand-teal-hover px-6 py-2.5 text-xs font-bold text-white transition flex items-center gap-1">
                <ShoppingBag size={14} /> Chagua Vifaa / Browse Store
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </ClientOnly>

      </main>

      <Footer />
    </div>
  );
}
