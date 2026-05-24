import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { ShieldCheck, Award, MessageCircle, MapPin } from 'lucide-react';

export default function About() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-brand-navy/95 dark:text-slate-100">
      <Navbar />

      <main className="flex-1 mx-auto max-w-4xl w-full px-4 sm:px-6 py-12 space-y-12">
        
        <div className="text-center">
          <h1 className="font-heading text-4xl font-extrabold text-slate-800 dark:text-white">
            Kuhusu CPhones <span className="text-brand-teal">/ About Our Store</span>
          </h1>
          <p className="text-sm text-slate-500 mt-2">Dar es Salaam&apos;s leading electronics store since 2020.</p>
        </div>

        {/* Text presentation */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 dark:bg-brand-navy dark:border-slate-800 shadow-sm space-y-6 leading-relaxed text-sm">
          <p>
            CPhones Tanzania began with a simple vision: to make high-quality, genuine smartphones, laptops, and technical accessories affordable and accessible within Dar es Salaam.
          </p>
          <p>
            Operating out of our physical headquarters in the bustling business district of <b>Kariakoo</b>, we have grown to become a trusted source for hundreds of electronics buyers across Tanzania. We take pride in delivering only 100% brand new, authentic factory-sealed items complete with reliable dealer warranties.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="text-brand-teal shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-heading font-bold text-slate-800 dark:text-white">Authenticity Sealed</h3>
                <p className="text-xs text-slate-400 mt-1">We enforce strict quality control. Every smartphone and laptop is factory-sealed with standard dealer tags.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Award className="text-brand-orange shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-heading font-bold text-slate-800 dark:text-white">Tanzanian Warranty</h3>
                <p className="text-xs text-slate-400 mt-1">Every major purchase includes up to 12 months warranty covering structural and operational faults.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Physical headquarters layout */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 dark:bg-brand-navy dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-6">
          <MapPin className="text-brand-orange shrink-0" size={32} />
          <div>
            <h3 className="font-heading font-bold text-slate-800 dark:text-white">Duka Letu la Kariakoo / Kariakoo Physical Store</h3>
            <p className="text-xs text-slate-400 mt-1">Visit us in Dar es Salaam on Msimbazi Street / Posta Avenue. Open Monday to Saturday: 8:00 AM - 7:00 PM. Sunday: 10:00 AM - 4:00 PM.</p>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
