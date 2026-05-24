'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Smartphone, Laptop, Headphones, Shield, Truck, BadgeCheck, MessageCircle, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { api, mockData } from '../lib/api';

export default function Home() {
  const [banners, setBanners] = useState<any[]>(mockData.banners);
  const [featuredProducts, setFeaturedProducts] = useState<any[]>(mockData.products);
  const [activeBannerIdx, setActiveBannerIdx] = useState(0);

  // Live countdown timer for Flash Deals (simulates a daily deal expiring tonight)
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    // 1. Fetch live marketing data from Express API
    const loadHomeData = async () => {
      try {
        const [bannersRes, productsRes] = await Promise.all([
          api.get('/offers/banners'),
          api.get('/products/featured')
        ]);
        
        if (bannersRes.data.banners && bannersRes.data.banners.length > 0) {
          setBanners(bannersRes.data.banners);
        }
        if (productsRes.data.products && productsRes.data.products.length > 0) {
          setFeaturedProducts(productsRes.data.products);
        }
      } catch (err) {
        console.log('[Home API] Backend offline, loading premium Sandbox mocks.');
      }
    };

    loadHomeData();

    // 2. Banner rotation timer
    const bannerTimer = setInterval(() => {
      setBanners((prev) => {
        if (prev.length === 0) return prev;
        setActiveBannerIdx((idx) => (idx + 1) % prev.length);
        return prev;
      });
    }, 6000);

    // 3. Countdown decrement timer
    const countdownTimer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 24, minutes: 0, seconds: 0 }; // Loop back for mock purposes
      });
    }, 1000);

    return () => {
      clearInterval(bannerTimer);
      clearInterval(countdownTimer);
    };
  }, []);

  const formatTime = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-brand-navy/95 dark:text-slate-100">
      <Navbar />

      {/* Hero Slideshow Banner Section */}
      <section className="relative w-full h-[320px] md:h-[500px] overflow-hidden bg-slate-900">
        {banners.length > 0 && (
          <div className="relative w-full h-full">
            <Image
              src={banners[activeBannerIdx]?.imageUrl}
              alt={banners[activeBannerIdx]?.title}
              fill
              priority
              className="object-cover opacity-75 transition-all duration-1000"
            />
            {/* Dark glass overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/50 to-transparent" />
            
            {/* Hero Content */}
            <div className="absolute inset-0 flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 text-white">
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-teal animate-pulse-slow">
                CPhones Tanzania Deals
              </span>
              <h1 className="font-heading text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mt-2 max-w-2xl">
                {banners[activeBannerIdx]?.title}
              </h1>
              <p className="text-sm sm:text-lg text-slate-300 mt-4 max-w-lg">
                Premium electronics delivered straight to your door. Genuine smartphones, high-spec laptops, and acoustic accessories.
              </p>
              <div className="mt-8 flex gap-4">
                <Link
                  href={banners[activeBannerIdx]?.link || '/products'}
                  className="rounded-full bg-brand-orange hover:bg-brand-orange-hover text-white font-bold px-6 py-3 text-sm transition"
                >
                  Shop Flash Deal
                </Link>
                <Link
                  href="/products"
                  className="rounded-full border border-white hover:bg-white hover:text-brand-navy font-bold px-6 py-3 text-sm transition"
                >
                  Browse Catalog
                </Link>
              </div>
            </div>

            {/* Navigation Dots */}
            {banners.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2.5 z-20">
                {banners.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveBannerIdx(i)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      i === activeBannerIdx ? 'w-8 bg-brand-teal' : 'w-2.5 bg-white/50'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Horizontal Category Navigation Section */}
      <section className="py-12 bg-white dark:bg-brand-navy border-b border-slate-100 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-slate-800 dark:text-white">
                Mkusanyiko Maarufu <span className="text-brand-teal">/ Popular Categories</span>
              </h2>
              <p className="text-sm text-slate-500 mt-1">Explore curated electronics tailored for your digital lifestyle.</p>
            </div>
            
            <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
              <Link
                href="/products?category=phones"
                className="flex items-center gap-2 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-teal px-6 py-4 transition hover:shadow-lg dark:bg-slate-900 dark:border-slate-800"
              >
                <Smartphone className="text-brand-teal" size={24} />
                <span className="font-semibold text-sm">Phones</span>
              </Link>
              <Link
                href="/products?category=laptops"
                className="flex items-center gap-2 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-teal px-6 py-4 transition hover:shadow-lg dark:bg-slate-900 dark:border-slate-800"
              >
                <Laptop className="text-brand-orange" size={24} />
                <span className="font-semibold text-sm">Laptops</span>
              </Link>
              <Link
                href="/products?category=accessories"
                className="flex items-center gap-2 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-teal px-6 py-4 transition hover:shadow-lg dark:bg-slate-900 dark:border-slate-800"
              >
                <Headphones className="text-indigo-500" size={24} />
                <span className="font-semibold text-sm">Accessories</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Flash Deals countdown timer banner */}
      <section className="py-12 bg-slate-50 dark:bg-slate-950/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-brand-navy p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-brand-orange/20 blur-3xl" />
            <div className="absolute left-0 bottom-0 h-40 w-40 rounded-full bg-brand-teal/20 blur-3xl" />

            <div className="relative z-10 flex flex-col gap-2 text-center md:text-left">
              <span className="rounded-full bg-brand-orange px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider w-max mx-auto md:mx-0">
                Ofa ya Siku / Deal of the Day
              </span>
              <h2 className="font-heading text-2xl font-extrabold text-white mt-1">
                Rainy Season Special Deals!
              </h2>
              <p className="text-slate-400 text-sm">Grab premium Apple & Samsung accessories at 15% discount before time runs out!</p>
            </div>

            {/* Countdown elements */}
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

            <Link href="/deals" className="relative z-10 shrink-0 rounded-full bg-white hover:bg-slate-100 text-brand-navy font-bold px-6 py-3.5 text-sm transition shadow-md flex items-center gap-1">
              Shop Active Deals <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="py-16 bg-white dark:bg-brand-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-8">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-slate-800 dark:text-white">
                Vifaa Vilivyoangaziwa <span className="text-brand-teal">/ Featured Products</span>
              </h2>
              <p className="text-sm text-slate-500 mt-1">Get authentic smartphones, laptops, and widgets from Dar es Salaam.</p>
            </div>
            <Link href="/products" className="text-brand-teal hover:underline text-sm font-semibold flex items-center gap-1">
              See All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Trust Badges section */}
      <section className="py-16 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-3xl shadow-sm border border-slate-100 dark:bg-brand-navy dark:border-slate-800">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-teal/10 text-brand-teal mb-4">
                <Truck size={30} />
              </div>
              <h3 className="font-heading text-lg font-bold text-slate-800 dark:text-white">Uwasilishaji wa Haraka (Dar)</h3>
              <p className="text-sm text-slate-400 mt-2">Free and extremely fast home or office deliveries within Dar es Salaam districts.</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-3xl shadow-sm border border-slate-100 dark:bg-brand-navy dark:border-slate-800">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange mb-4">
                <Shield size={30} />
              </div>
              <h3 className="font-heading text-lg font-bold text-slate-800 dark:text-white">Dhamana Halisi ya Miaka</h3>
              <p className="text-sm text-slate-400 mt-2">Every electronic device comes with 100% manufacturer genuine seals and extended warranty periods.</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-3xl shadow-sm border border-slate-100 dark:bg-brand-navy dark:border-slate-800">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500 mb-4">
                <BadgeCheck size={30} />
              </div>
              <h3 className="font-heading text-lg font-bold text-slate-800 dark:text-white">Huduma ya Wateja Masaa 24</h3>
              <p className="text-sm text-slate-400 mt-2">Support from our physical Kariakoo headquarters and online WhatsApp response teams.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Swahili/English deep link CTA */}
      <a
        href="https://wa.me/255700000000?text=Habari%20CPhones,%20ninaomba%20msada%20kuhusu%20vifaa"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl transition duration-300 hover:scale-110 hover:bg-emerald-600 animate-bounce"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>

      <Footer />
    </div>
  );
}
