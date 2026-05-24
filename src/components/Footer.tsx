import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, ShieldCheck, Heart, Award } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-navy pt-16 pb-8 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Company Bio */}
          <div className="flex flex-col gap-4">
            <span className="font-heading text-2xl font-extrabold tracking-tight text-white">
              C<span className="text-brand-teal">PHONES</span>
            </span>
            <p className="text-sm text-slate-400">
              The premier electronics retail hub in Dar es Salaam, Tanzania. Offering premium quality mobile phones, state-of-the-art laptops, and high-fidelity accessories at unbeatable prices.
            </p>
            <div className="flex gap-4 text-xs font-semibold text-slate-400 mt-2">
              <span className="flex items-center gap-1"><ShieldCheck size={14} className="text-brand-teal" /> 100% Genuine</span>
              <span className="flex items-center gap-1"><Award size={14} className="text-brand-orange" /> Warranty Included</span>
            </div>
          </div>

          {/* Quick Shop Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/products?category=phones" className="hover:text-brand-teal transition">Phones</Link>
              </li>
              <li>
                <Link href="/products?category=laptops" className="hover:text-brand-teal transition">Laptops</Link>
              </li>
              <li>
                <Link href="/products?category=accessories" className="hover:text-brand-teal transition">Accessories</Link>
              </li>
              <li>
                <Link href="/deals" className="hover:text-brand-teal transition">Special Offers</Link>
              </li>
            </ul>
          </div>

          {/* Policy Information */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white mb-4">Policies & Support</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/policy/warranty" className="hover:text-brand-teal transition">Warranty Information</Link>
              </li>
              <li>
                <Link href="/policy/returns" className="hover:text-brand-teal transition">Returns & Refunds</Link>
              </li>
              <li>
                <Link href="/policy/privacy" className="hover:text-brand-teal transition">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-teal transition">Contact & Help</Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white mb-4">CPhones Store</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin size={18} className="text-brand-teal shrink-0 mt-0.5" />
                <span className="text-slate-400">Kariakoo, Msimbazi Street / Posta Avenue, Dar es Salaam, Tanzania</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={18} className="text-brand-teal shrink-0" />
                <a href="https://wa.me/255700000000" className="hover:text-brand-teal font-semibold transition">+255 700 000 000 (WhatsApp)</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={18} className="text-brand-teal shrink-0" />
                <a href="mailto:support@cphones.co.tz" className="hover:text-brand-teal transition">support@cphones.co.tz</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom Divider */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CPhones Tanzania. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart size={10} className="text-brand-orange animate-pulse" /> in Dar es Salaam, TZ
          </p>
        </div>

      </div>
    </footer>
  );
}
