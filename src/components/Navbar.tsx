'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingCart, Heart, User, Search, Menu, X, LogOut, Phone } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';
import { useAuthStore } from '../store/useAuthStore';
import ClientOnly from './ClientOnly';

export default function Navbar() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const cartCount = useCartStore((state) => state.getCartCount());
  const wishlistCount = useWishlistStore((state) => state.items.length);
  const { user, logout, isAuthenticated } = useAuthStore();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-brand-navy/90">
      {/* Top Banner (Tanzanian context - Free Delivery in Dar es Salaam) */}
      <div className="bg-brand-orange py-1 text-center text-xs font-semibold text-white">
        🚚 Free Delivery in Dar es Salaam | WhatsApp support: +255 700 000 000
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-heading text-2xl font-extrabold tracking-tight text-brand-navy dark:text-white">
                C<span className="text-brand-teal">PHONES</span>
              </span>
            </Link>
          </div>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearchSubmit} className="hidden max-w-md flex-1 md:flex">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search phones, laptops, accessories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-4 pr-10 text-sm outline-none transition duration-200 focus:border-brand-teal focus:bg-white dark:border-slate-700 dark:bg-slate-900/50 dark:text-white"
              />
              <button type="submit" className="absolute right-3 top-2.5 text-slate-400 hover:text-brand-teal">
                <Search size={16} />
              </button>
            </div>
          </form>

          {/* Navigation Items */}
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/products" className="text-sm font-semibold text-slate-600 hover:text-brand-teal dark:text-slate-300 dark:hover:text-brand-teal">
              Shop
            </Link>
            <Link href="/deals" className="text-sm font-semibold text-slate-600 hover:text-brand-teal dark:text-slate-300 dark:hover:text-brand-teal">
              Flash Deals
            </Link>
            <Link href="/about" className="text-sm font-semibold text-slate-600 hover:text-brand-teal dark:text-slate-300 dark:hover:text-brand-teal">
              About
            </Link>
            <Link href="/contact" className="text-sm font-semibold text-slate-600 hover:text-brand-teal dark:text-slate-300 dark:hover:text-brand-teal">
              Contact
            </Link>
          </nav>

          {/* Icons Tray */}
          <div className="flex items-center gap-4">
            
            {/* Wishlist */}
            <ClientOnly>
              <Link href="/wishlist" className="relative text-slate-600 hover:text-brand-teal dark:text-slate-300 dark:hover:text-brand-teal" title="Wishlist">
                <Heart size={22} />
                {wishlistCount > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-orange text-[10px] font-bold text-white">
                    {wishlistCount}
                  </span>
                )}
              </Link>
            </ClientOnly>

            {/* Cart */}
            <ClientOnly>
              <Link href="/cart" className="relative text-slate-600 hover:text-brand-teal dark:text-slate-300 dark:hover:text-brand-teal" title="Cart">
                <ShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-teal text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>
            </ClientOnly>

            {/* User Dropdown / Auth Link */}
            <ClientOnly>
              <div className="relative">
                {isAuthenticated && user ? (
                  <div>
                    <button
                      onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                      className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-brand-teal dark:text-slate-300 dark:hover:text-brand-teal"
                    >
                      <User size={20} />
                      <span className="hidden max-w-[100px] truncate lg:inline">{user.name.split(' ')[0]}</span>
                    </button>

                    {userDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-48 rounded-lg border border-slate-100 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-brand-navy">
                        <Link
                          href="/orders"
                          onClick={() => setUserDropdownOpen(false)}
                          className="block rounded-md px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          My Orders
                        </Link>
                        {user.role.toUpperCase() === 'ADMIN' && (
                          <a
                            href="https://cphones.co.tz/admin-download" // electron link placeholder
                            className="block rounded-md px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                          >
                            Admin Dashboard
                          </a>
                        )}
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2 rounded-md px-4 py-2 text-left text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20"
                        >
                          <LogOut size={16} />
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link href="/auth/login" className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-brand-teal dark:text-slate-300 dark:hover:text-brand-teal">
                    <User size={20} />
                    <span className="hidden lg:inline">Login</span>
                  </Link>
                )}
              </div>
            </ClientOnly>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-600 hover:text-brand-teal dark:text-slate-300 md:hidden"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-100 bg-white p-4 shadow-lg dark:border-slate-800 dark:bg-brand-navy md:hidden">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="mb-4">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-4 pr-10 text-sm outline-none dark:border-slate-700 dark:bg-slate-900/50 dark:text-white"
              />
              <button type="submit" className="absolute right-3 top-2.5 text-slate-400">
                <Search size={16} />
              </button>
            </div>
          </form>

          {/* Navigation items mobile */}
          <div className="flex flex-col gap-3 font-semibold text-slate-700 dark:text-slate-300">
            <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="rounded-md px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800">
              Shop
            </Link>
            <Link href="/deals" onClick={() => setMobileMenuOpen(false)} className="rounded-md px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800">
              Flash Deals
            </Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="rounded-md px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800">
              About
            </Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="rounded-md px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800">
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
