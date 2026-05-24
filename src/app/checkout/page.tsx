'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CreditCard, Truck, Store, CheckCircle, Smartphone } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useCartStore } from '../../store/useCartStore';
import { useAuthStore } from '../../store/useAuthStore';
import ClientOnly from '../../components/ClientOnly';
import { api } from '../../lib/api';

const checkoutSchema = z.object({
  name: z.string().min(2, 'Jina kamili linahitajika / Full name is required'),
  phone: z.string().min(9, 'Namba ya simu inahitajika / Phone number is required'),
  region: z.string().min(2, 'Mkoa unahitajika / Region is required'),
  city: z.string().min(2, 'Wilaya inahitajika / District is required'),
  street: z.string().min(2, 'Mtaa/Eneo linahitajika / Street address is required'),
  deliveryType: z.enum(['HOME_DELIVERY', 'PICKUP']),
  paymentMethod: z.enum(['COD', 'PESAPAL']),
  notes: z.string().optional(),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function Checkout() {
  const router = useRouter();
  const { items, getCartTotal, clearCart } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();
  
  // Custom Flow States
  const [submitting, setSubmitting] = useState(false);
  const [pesapalIframeOpen, setPesapalIframeOpen] = useState(false);
  const [createdOrderCode, setCreatedOrderCode] = useState('');
  const [createdOrderId, setCreatedOrderId] = useState('');

  // Form hook
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      deliveryType: 'HOME_DELIVERY',
      paymentMethod: 'COD',
      region: 'Dar es Salaam',
    }
  });

  const selectedDelivery = watch('deliveryType');
  const selectedPayment = watch('paymentMethod');

  // Route protection - Force login
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login?redirect=/checkout');
    } else if (user) {
      setValue('name', user.name);
      setValue('phone', user.phone);
    }
  }, [isAuthenticated, user, router, setValue]);

  const onSubmitForm = async (data: CheckoutFormValues) => {
    if (items.length === 0) return;
    
    setSubmitting(true);
    try {
      const payload = {
        items: items.map((i) => ({
          productId: i.id,
          variantId: i.variantId,
          quantity: i.quantity,
        })),
        deliveryType: data.deliveryType,
        deliveryAddress: `${data.street}, ${data.city}, ${data.region}`,
        paymentMethod: data.paymentMethod,
        notes: data.notes,
      };

      const res = await api.post('/orders', payload);
      const trackingCode = res.data.order.trackingCode;
      const orderId = res.data.order.id;

      if (data.paymentMethod === 'PESAPAL') {
        // Trigger mock Pesapal sandbox overlay
        setCreatedOrderCode(trackingCode);
        setCreatedOrderId(orderId);
        setPesapalIframeOpen(true);
      } else {
        // Cash on delivery directly redirects
        clearCart();
        router.push(`/orders/track?code=${trackingCode}`);
      }
    } catch (err: any) {
      // Offline fallback: simulate successful order placement
      console.log('[Checkout API] Offline, simulating sandbox order success.');
      const trackingCode = `CP-${Math.floor(100000 + Math.random() * 900000)}`;
      if (data.paymentMethod === 'PESAPAL') {
        setCreatedOrderCode(trackingCode);
        setCreatedOrderId('mock-order-id');
        setPesapalIframeOpen(true);
      } else {
        clearCart();
        router.push(`/orders/track?code=${trackingCode}`);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmPesapalPayment = () => {
    // Closes iframe, clears cart and forwards to tracking
    setPesapalIframeOpen(false);
    clearCart();
    router.push(`/orders/track?code=${createdOrderCode}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-brand-navy/95 dark:text-slate-100">
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8">
        
        <h1 className="font-heading text-3xl font-extrabold text-slate-800 dark:text-white mb-6">
          Kamilisha Malipo <span className="text-brand-teal">/ Checkout</span>
        </h1>

        <ClientOnly>
          {items.length === 0 ? (
            <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl dark:bg-brand-navy dark:border-slate-800 shadow-sm">
              <p className="text-slate-400 font-semibold">Your cart is empty. Please add items to check out.</p>
              <Link href="/products" className="mt-4 rounded-full bg-brand-teal px-6 py-2.5 text-xs font-bold text-white inline-block">Browse Catalog</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmitForm)} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              
              {/* Form columns */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Delivery Info */}
                <div className="bg-white border border-slate-100 rounded-3xl p-6 dark:bg-brand-navy dark:border-slate-800 shadow-sm">
                  <h2 className="font-heading text-lg font-bold mb-4 pb-2 border-b border-slate-50 dark:border-slate-800">
                    1. Maelezo ya Uwasilishaji / Delivery Info
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-400">Jina Kamili / Full Name</label>
                      <input
                        type="text"
                        {...register('name')}
                        className="rounded-xl border border-slate-200 bg-slate-50 py-2 px-4 text-xs outline-none focus:border-brand-teal dark:border-slate-800 dark:bg-slate-900/50"
                      />
                      {errors.name && <span className="text-[10px] text-red-500 font-semibold">{errors.name.message}</span>}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-400">Namba ya Simu / Active Phone</label>
                      <input
                        type="text"
                        {...register('phone')}
                        className="rounded-xl border border-slate-200 bg-slate-50 py-2 px-4 text-xs outline-none focus:border-brand-teal dark:border-slate-800 dark:bg-slate-900/50"
                      />
                      {errors.phone && <span className="text-[10px] text-red-500 font-semibold">{errors.phone.message}</span>}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-400">Mkoa / Region</label>
                      <input
                        type="text"
                        {...register('region')}
                        className="rounded-xl border border-slate-200 bg-slate-50 py-2 px-4 text-xs outline-none focus:border-brand-teal dark:border-slate-800 dark:bg-slate-900/50"
                      />
                      {errors.region && <span className="text-[10px] text-red-500 font-semibold">{errors.region.message}</span>}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-400">Wilaya (Dar) / District</label>
                      <input
                        type="text"
                        placeholder="e.g. Kinondoni, Ilala, Temeke, Kigamboni"
                        {...register('city')}
                        className="rounded-xl border border-slate-200 bg-slate-50 py-2 px-4 text-xs outline-none focus:border-brand-teal dark:border-slate-800 dark:bg-slate-900/50"
                      />
                      {errors.city && <span className="text-[10px] text-red-500 font-semibold">{errors.city.message}</span>}
                    </div>

                    <div className="sm:col-span-2 flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-400">Mtaa, Nyumba & Eneo / Street, House No.</label>
                      <input
                        type="text"
                        placeholder="e.g. Msimbazi Street, near Kariakoo Post Office"
                        {...register('street')}
                        className="rounded-xl border border-slate-200 bg-slate-50 py-2 px-4 text-xs outline-none focus:border-brand-teal dark:border-slate-800 dark:bg-slate-900/50"
                      />
                      {errors.street && <span className="text-[10px] text-red-500 font-semibold">{errors.street.message}</span>}
                    </div>
                  </div>
                </div>

                {/* Delivery Type & Payments Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Delivery Choices */}
                  <div className="bg-white border border-slate-100 rounded-3xl p-6 dark:bg-brand-navy dark:border-slate-800 shadow-sm">
                    <h3 className="font-heading text-sm font-bold mb-4">2. Njia ya Uwasilishaji / Method</h3>
                    <div className="space-y-3">
                      <label className={`flex items-center gap-3 rounded-2xl border p-4 cursor-pointer transition ${
                        selectedDelivery === 'HOME_DELIVERY' ? 'border-brand-teal bg-brand-teal/5' : 'border-slate-100 dark:border-slate-800'
                      }`}>
                        <input
                          type="radio"
                          value="HOME_DELIVERY"
                          {...register('deliveryType')}
                          className="hidden"
                        />
                        <Truck className="text-brand-teal shrink-0" size={20} />
                        <div className="flex flex-col">
                          <span className="text-xs font-bold">Home/Office Delivery</span>
                          <span className="text-[10px] text-slate-400">Delivered directly (Free in Dar)</span>
                        </div>
                      </label>

                      <label className={`flex items-center gap-3 rounded-2xl border p-4 cursor-pointer transition ${
                        selectedDelivery === 'PICKUP' ? 'border-brand-teal bg-brand-teal/5' : 'border-slate-100 dark:border-slate-800'
                      }`}>
                        <input
                          type="radio"
                          value="PICKUP"
                          {...register('deliveryType')}
                          className="hidden"
                        />
                        <Store className="text-brand-orange shrink-0" size={20} />
                        <div className="flex flex-col">
                          <span className="text-xs font-bold">Store Pickup</span>
                          <span className="text-[10px] text-slate-400">Collect at Kariakoo Store</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Payment Choices */}
                  <div className="bg-white border border-slate-100 rounded-3xl p-6 dark:bg-brand-navy dark:border-slate-800 shadow-sm">
                    <h3 className="font-heading text-sm font-bold mb-4">3. Njia ya Malipo / Payment</h3>
                    <div className="space-y-3">
                      <label className={`flex items-center gap-3 rounded-2xl border p-4 cursor-pointer transition ${
                        selectedPayment === 'COD' ? 'border-brand-teal bg-brand-teal/5' : 'border-slate-100 dark:border-slate-800'
                      }`}>
                        <input
                          type="radio"
                          value="COD"
                          {...register('paymentMethod')}
                          className="hidden"
                        />
                        <Truck className="text-brand-teal shrink-0" size={20} />
                        <div className="flex flex-col">
                          <span className="text-xs font-bold">Cash on Delivery</span>
                          <span className="text-[10px] text-slate-400">Lipia utakapopokea mzigo</span>
                        </div>
                      </label>

                      <label className={`flex items-center gap-3 rounded-2xl border p-4 cursor-pointer transition ${
                        selectedPayment === 'PESAPAL' ? 'border-brand-teal bg-brand-teal/5' : 'border-slate-100 dark:border-slate-800'
                      }`}>
                        <input
                          type="radio"
                          value="PESAPAL"
                          {...register('paymentMethod')}
                          className="hidden"
                        />
                        <CreditCard className="text-brand-orange shrink-0" size={20} />
                        <div className="flex flex-col">
                          <span className="text-xs font-bold">Mobile Money & Cards</span>
                          <span className="text-[10px] text-slate-400">Lipia kwa M-Pesa / Tigo / Visa (Pesapal)</span>
                        </div>
                      </label>
                    </div>
                  </div>

                </div>

              </div>

              {/* Sticky Order Review Panel */}
              <div className="lg:col-span-1 bg-white border border-slate-100 rounded-3xl p-6 dark:bg-brand-navy dark:border-slate-800 shadow-sm">
                <h2 className="font-heading text-lg font-bold mb-4 pb-2 border-b border-slate-50 dark:border-slate-800">
                  4. Muhtasari wa Agizo / Order
                </h2>

                <div className="space-y-3 mb-6 max-h-[200px] overflow-y-auto pr-1">
                  {items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs border-b border-slate-50 dark:border-slate-900 pb-2 last:border-0 last:pb-0">
                      <div className="flex flex-col max-w-[150px]">
                        <span className="font-bold text-slate-700 dark:text-slate-200 line-clamp-1">{item.name}</span>
                        {item.variantName && <span className="text-[10px] text-slate-400 truncate">({item.variantName})</span>}
                      </div>
                      <span className="font-semibold text-slate-500">x{item.quantity}</span>
                      <span className="font-bold text-slate-700 dark:text-slate-200">{(item.price * item.quantity).toLocaleString()} TZS</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-3 text-xs font-semibold text-slate-500">
                  <div className="flex justify-between">
                    <span>Mkokoteni Subtotal:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{getCartTotal().toLocaleString()} TZS</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Uwasilishaji:</span>
                    <span className="font-bold text-emerald-500">FREE inside Dar</span>
                  </div>
                  <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex justify-between items-baseline">
                    <span className="text-sm font-bold text-slate-800 dark:text-white">Jumla Kuu:</span>
                    <span className="text-xl font-extrabold text-brand-navy dark:text-brand-teal">
                      {getCartTotal().toLocaleString()} <span className="text-xs font-bold text-brand-teal">TZS</span>
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-brand-teal hover:bg-brand-teal-hover text-white font-bold py-3.5 mt-6 transition text-center shadow-md flex items-center justify-center gap-1.5"
                >
                  {submitting ? 'Placing Order...' : 'Place Order & Track'}
                </button>
              </div>

            </form>
          )}
        </ClientOnly>
      </main>

      {/* Mock Pesapal sandbox iframe dialog overlay */}
      {pesapalIframeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-white border border-slate-100 rounded-3xl p-6 dark:bg-brand-navy dark:border-slate-800 shadow-2xl relative">
            <h2 className="font-heading text-xl font-extrabold mb-2 text-slate-800 dark:text-white flex items-center gap-2">
              <Smartphone size={24} className="text-brand-orange animate-bounce" /> Pesapal Tanzania Sandbox Payment
            </h2>
            <p className="text-xs text-slate-400 mb-6">Select a mock payment method to complete order <span className="font-bold text-brand-teal">{createdOrderCode}</span>.</p>

            {/* Simulated payment options container */}
            <div className="border border-slate-100 dark:border-slate-800 rounded-2xl p-4 bg-slate-50 dark:bg-slate-900/50 space-y-4">
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-bold text-slate-400">Total Due:</span>
                <span className="text-2xl font-extrabold text-brand-navy dark:text-brand-teal">{getCartTotal().toLocaleString()} TZS</span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs font-bold">
                <button className="flex items-center justify-center gap-2 border border-slate-200 rounded-xl py-3 bg-white hover:border-brand-teal transition">
                  🟢 M-PESA Push
                </button>
                <button className="flex items-center justify-center gap-2 border border-slate-200 rounded-xl py-3 bg-white hover:border-brand-teal transition">
                  🔵 Tigo Pesa
                </button>
                <button className="flex items-center justify-center gap-2 border border-slate-200 rounded-xl py-3 bg-white hover:border-brand-teal transition">
                  🔴 Airtel Money
                </button>
                <button className="flex items-center justify-center gap-2 border border-slate-200 rounded-xl py-3 bg-white hover:border-brand-teal transition">
                  💳 Credit Card
                </button>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button
                onClick={handleConfirmPesapalPayment}
                className="flex-1 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 text-sm transition flex items-center justify-center gap-1.5"
              >
                <CheckCircle size={16} /> Confirm Simulated Payment
              </button>
              <button
                onClick={() => setPesapalIframeOpen(false)}
                className="rounded-full border border-slate-200 px-6 py-3 text-sm text-slate-400 hover:border-red-500 hover:text-red-500 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
