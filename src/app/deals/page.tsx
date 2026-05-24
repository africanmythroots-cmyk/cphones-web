'use client';

import React, { useEffect, useState } from 'react';
import { Percent, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';
import { api, mockData } from '../../lib/api';

export default function Deals() {
  const [products, setProducts] = useState<any[]>(mockData.products);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const fetchDeals = async () => {
      setLoading(true);
      try {
        const res = await api.get('/products?featured=true');
        setProducts(res.data.products);
      } catch (err) {
        console.log('[Deals API] Using mock featured listings.');
        setProducts(mockData.products);
      } finally {
        setLoading(false);
      }
    };

    fetchDeals();

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-brand-navy/95 dark:text-slate-100">
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Banner with countdown */}
        <div className="rounded-3xl bg-brand-navy p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden mb-10">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-brand-orange/20 blur-3xl" />
          
          <div className="relative z-10 flex flex-col gap-2">
            <span className="flex items-center gap-1 text-xs font-bold text-brand-orange uppercase tracking-wider">
              <Percent size={14} /> Ofa Maalum za Msimu / Flash Sale Campaign
            </span>
            <h1 className="font-heading text-3xl font-extrabold text-white mt-1">
              Rainy Season Electronics Super Sale!
            </h1>
            <p className="text-slate-400 text-sm max-w-md">Enjoy premium Apple & Samsung items with 15% discount before time runs out!</p>
          </div>

          <div className="relative z-10 flex gap-3 text-white font-heading font-extrabold">
            <div className="flex flex-col items-center bg-brand-navy-hover/80 border border-slate-700 rounded-xl px-4 py-3 min-w-[64px]">
              <span className="text-2xl text-brand-teal">{formatTime(timeLeft.hours)}</span>
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold mt-0.5">Hours</span>
            </div>
            <div className="flex flex-col items-center bg-brand-navy-hover/80 border border-slate-700 rounded-xl px-4 py-3 min-w-[64px]">
              <span className="text-2xl text-brand-teal">{formatTime(timeLeft.minutes)}</span>
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold mt-0.5">Mins</span>
            </div>
            <div className="flex flex-col items-center bg-brand-navy-hover/80 border border-slate-700 rounded-xl px-4 py-3 min-w-[64px]">
              <span className="text-2xl text-brand-orange animate-pulse">{formatTime(timeLeft.seconds)}</span>
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold mt-0.5">Secs</span>
            </div>
          </div>
        </div>

        {/* Catalog */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-8">
          <div>
            <h2 className="font-heading text-xl font-bold tracking-tight text-slate-800 dark:text-white">
              Vifaa Kwenye Kampeni <span className="text-brand-teal">/ Promo Offers</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">Order authentic goods before campaign timers expire.</p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-pulse">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-square bg-slate-200 dark:bg-slate-800 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
