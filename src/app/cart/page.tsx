'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, ShoppingCart, Plus, Minus, ArrowRight, ArrowLeft } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useCartStore, CartItem } from '../../store/useCartStore';
import ClientOnly from '../../components/ClientOnly';

export default function Cart() {
  const { items, updateQty, removeItem, getCartTotal, getCartCount } = useCartStore();

  const handleIncrement = (item: CartItem) => {
    updateQty(item.id, item.variantId, item.quantity + 1);
  };

  const handleDecrement = (item: CartItem) => {
    updateQty(item.id, item.variantId, item.quantity - 1);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-brand-navy/95 dark:text-slate-100">
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8">
        
        <h1 className="font-heading text-3xl font-extrabold text-slate-800 dark:text-white mb-6">
          Kikapu chako cha Manunuzi <span className="text-brand-teal">/ Shopping Cart</span>
        </h1>

        <ClientOnly>
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-20 bg-white border border-slate-100 rounded-3xl dark:bg-brand-navy dark:border-slate-800 shadow-sm">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-teal/10 text-brand-teal mb-4">
                <ShoppingCart size={32} />
              </div>
              <h2 className="font-heading text-xl font-bold">Kikapu kipo tupu / Cart is Empty</h2>
              <p className="text-slate-400 text-sm mt-1 max-w-xs">You have no items in your shopping cart. Start browsing the store now!</p>
              <Link href="/products" className="mt-6 rounded-full bg-brand-teal hover:bg-brand-teal-hover px-6 py-2.5 text-xs font-bold text-white transition">
                Start Shopping / Chagua Vifaa
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              
              {/* Items List */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item, idx) => (
                  <div
                    key={`${item.id}-${item.variantId}-${idx}`}
                    className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white border border-slate-100 rounded-2xl p-4 dark:bg-brand-navy dark:border-slate-800 shadow-sm"
                  >
                    
                    {/* Item Info block */}
                    <div className="flex gap-4 items-center w-full sm:w-auto">
                      <div className="relative h-20 w-20 aspect-square overflow-hidden rounded-xl bg-slate-50 dark:bg-slate-900 shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      
                      <div className="flex flex-col">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white hover:text-brand-teal line-clamp-1">
                          <Link href={`/products/${item.id}`}>{item.name}</Link>
                        </h3>
                        {item.variantName && (
                          <span className="text-xs text-brand-teal font-semibold mt-0.5">Toleo: {item.variantName}</span>
                        )}
                        <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200 mt-2">
                          {item.price.toLocaleString()} TZS
                        </span>
                      </div>
                    </div>

                    {/* Steppers & Remove panel */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                      
                      {/* Quantity Stepper */}
                      <div className="flex items-center gap-2 border border-slate-100 rounded-xl px-2 py-1 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
                        <button
                          onClick={() => handleDecrement(item)}
                          disabled={item.quantity <= 1}
                          className="text-slate-400 hover:text-brand-teal disabled:opacity-30"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-xs font-extrabold w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => handleIncrement(item)}
                          disabled={item.quantity >= item.stockQty}
                          className="text-slate-400 hover:text-brand-teal disabled:opacity-30"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* Subtotal of Item */}
                      <span className="text-sm font-extrabold text-brand-navy dark:text-white w-28 text-right hidden sm:block">
                        {(item.price * item.quantity).toLocaleString()} TZS
                      </span>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.id, item.variantId)}
                        className="text-slate-400 hover:text-red-500 transition shrink-0"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </div>
                ))}
                
                <Link href="/products" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-teal hover:underline mt-4">
                  <ArrowLeft size={16} /> Endelea kuchagua vifaa / Keep Browsing Shop
                </Link>
              </div>

              {/* Checkout Summary panel */}
              <div className="lg:col-span-1 bg-white border border-slate-100 rounded-3xl p-6 dark:bg-brand-navy dark:border-slate-800 shadow-sm">
                <h2 className="font-heading text-lg font-bold text-slate-800 dark:text-white mb-6 border-b border-slate-100 dark:border-slate-800 pb-2">
                  Muhtasari wa Malipo / Summary
                </h2>

                <div className="space-y-4 text-xs font-semibold text-slate-500">
                  <div className="flex justify-between">
                    <span>Mkokoteni Subtotal:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{getCartTotal().toLocaleString()} TZS</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Uwasilishaji (Delivery):</span>
                    <span className="font-bold text-emerald-500">FREE in Dar es Salaam</span>
                  </div>
                  
                  <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex justify-between items-baseline">
                    <span className="text-sm font-bold text-slate-800 dark:text-white">Jumla Kuu / Total Price:</span>
                    <span className="text-2xl font-extrabold text-brand-navy dark:text-brand-teal">
                      {getCartTotal().toLocaleString()} <span className="text-xs font-bold text-brand-teal">TZS</span>
                    </span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="w-full rounded-full bg-brand-teal hover:bg-brand-teal-hover text-white font-bold py-3.5 mt-8 transition text-center flex items-center justify-center gap-1.5 shadow-md"
                >
                  Lipia kwa Simu/Kadi <ArrowRight size={16} />
                </Link>

                <div className="mt-4 text-center">
                  <p className="text-[10px] text-slate-400">
                    🔒 SSL Encrypted & Secure Checkout in Dar es Salaam.
                  </p>
                </div>

              </div>

            </div>
          )}
        </ClientOnly>

      </main>

      <Footer />
    </div>
  );
}
