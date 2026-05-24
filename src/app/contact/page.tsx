'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setName('');
      setEmail('');
      setMsg('');
      alert('Ujumbe umetumwa! / Message successfully sent! We will contact you back shortly.');
    }, 1500);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-brand-navy/95 dark:text-slate-100">
      <Navbar />

      <main className="flex-1 mx-auto max-w-4xl w-full px-4 sm:px-6 py-12">
        <div className="text-center mb-10">
          <h1 className="font-heading text-3xl font-extrabold text-slate-800 dark:text-white">
            Wasiliana Nasi <span className="text-brand-teal">/ Contact Us</span>
          </h1>
          <p className="text-sm text-slate-500 mt-2">Have a question about a smartphone specs, custom ordering, or warranty? Get in touch!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Quick contact methods */}
          <div className="md:col-span-1 space-y-4">
            
            <div className="bg-white border border-slate-100 rounded-2xl p-5 dark:bg-brand-navy dark:border-slate-800 shadow-sm flex items-center gap-3">
              <Phone className="text-brand-teal shrink-0" size={20} />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Simu / Call WhatsApp</span>
                <a href="https://wa.me/255700000000" className="text-xs font-bold hover:underline">+255 700 000 000</a>
              </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-2xl p-5 dark:bg-brand-navy dark:border-slate-800 shadow-sm flex items-center gap-3">
              <Mail className="text-brand-orange shrink-0" size={20} />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Barua Pepe / Email</span>
                <a href="mailto:support@cphones.co.tz" className="text-xs font-bold hover:underline">support@cphones.co.tz</a>
              </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-2xl p-5 dark:bg-brand-navy dark:border-slate-800 shadow-sm flex items-start gap-3">
              <MapPin className="text-indigo-500 shrink-0 mt-0.5" size={20} />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Physical Store</span>
                <span className="text-[11px] text-slate-500 leading-relaxed font-semibold">Kariakoo, Msimbazi / Posta, Dar es Salaam, Tanzania</span>
              </div>
            </div>

          </div>

          {/* Form and Map */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Contact form */}
            <form onSubmit={handleSubmit} className="bg-white border border-slate-100 rounded-3xl p-6 dark:bg-brand-navy dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="font-heading font-bold text-sm">Tuma Ujumbe wa Haraka / Send Message</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 px-4 text-xs outline-none focus:border-brand-teal dark:border-slate-800 dark:bg-slate-900/50"
                />
                
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 px-4 text-xs outline-none focus:border-brand-teal dark:border-slate-800 dark:bg-slate-900/50"
                />
              </div>

              <textarea
                rows={4}
                placeholder="How can we assist you today?"
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 px-4 text-xs outline-none focus:border-brand-teal dark:border-slate-800 dark:bg-slate-900/50"
              />

              <button
                type="submit"
                disabled={sending}
                className="rounded-full bg-brand-teal hover:bg-brand-teal-hover text-white font-bold py-2.5 px-6 text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Send size={12} />
                {sending ? 'Sending...' : 'Send Message'}
              </button>
            </form>

            {/* Simulated Tanzanian Map Pointer grid */}
            <div className="h-48 rounded-3xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-center p-6 border border-slate-100 dark:border-slate-800 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
              <div className="relative z-10 space-y-1">
                <MapPin className="text-brand-orange mx-auto animate-bounce" size={24} />
                <span className="font-bold text-xs block text-slate-700 dark:text-slate-300">Kariakoo Store Location Map</span>
                <span className="text-[10px] text-slate-400 block max-w-xs mx-auto">GPS: -6.81845, 39.27892. Directly opposite Vodacom main dealer outlet, Msimbazi.</span>
              </div>
            </div>

          </div>

        </div>

      </main>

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
