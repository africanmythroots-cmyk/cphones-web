'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { SlidersHorizontal, ArrowUpDown, ChevronLeft, ChevronRight, X } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';
import { api, mockData } from '../../lib/api';

function CatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // URL queries
  const categoryQuery = searchParams.get('category') || '';
  const searchQuery = searchParams.get('search') || '';

  // API State
  const [products, setProducts] = useState<any[]>(mockData.products);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Local Filter state variables
  const [category, setCategory] = useState(categoryQuery);
  const [brand, setBrand] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('latest');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Available brands to check
  const brandsList = ['Apple', 'Samsung', 'Dell'];

  // Sync category and search changes from URL search params
  useEffect(() => {
    setCategory(categoryQuery);
    setPage(1);
  }, [categoryQuery]);

  useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  // Load products based on filters
  useEffect(() => {
    const fetchCatalog = async () => {
      setLoading(true);
      setError('');
      try {
        const queryParams = new URLSearchParams();
        if (category) queryParams.append('category', category);
        if (brand) queryParams.append('brand', brand);
        if (minPrice) queryParams.append('min_price', minPrice);
        if (maxPrice) queryParams.append('max_price', maxPrice);
        if (searchQuery) queryParams.append('search', searchQuery);
        if (sort) queryParams.append('sort', sort);
        queryParams.append('page', page.toString());
        queryParams.append('limit', '8');

        const res = await api.get(`/products?${queryParams.toString()}`);
        setProducts(res.data.products);
        if (res.data.pagination) {
          setTotalPages(res.data.pagination.totalPages || 1);
        }
      } catch (err) {
        console.log('[Catalog API] Using offline filter fallbacks.');
        // Apply offline Javascript filter mocks
        let filtered = [...mockData.products];
        if (category) {
          filtered = filtered.filter(p => p.categoryId.toLowerCase().includes(category.toLowerCase()));
        }
        if (brand) {
          filtered = filtered.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
        }
        if (minPrice) {
          filtered = filtered.filter(p => p.price >= parseFloat(minPrice));
        }
        if (maxPrice) {
          filtered = filtered.filter(p => p.price <= parseFloat(maxPrice));
        }
        if (searchQuery) {
          filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }
        if (sort === 'price_asc') {
          filtered.sort((a, b) => a.price - b.price);
        } else if (sort === 'price_desc') {
          filtered.sort((a, b) => b.price - a.price);
        }
        setProducts(filtered);
        setTotalPages(1);
      } finally {
        setLoading(false);
      }
    };

    fetchCatalog();
  }, [category, brand, minPrice, maxPrice, searchQuery, sort, page]);

  const handleResetFilters = () => {
    setCategory('');
    setBrand('');
    setMinPrice('');
    setMaxPrice('');
    setSort('latest');
    setPage(1);
    router.push('/products');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-brand-navy/95 dark:text-slate-100">
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Page title */}
        <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h1 className="font-heading text-3xl font-extrabold text-slate-800 dark:text-white">
              Vifaa Vyetu <span className="text-brand-teal">/ Our Catalog</span>
            </h1>
            {searchQuery && (
              <p className="text-sm text-slate-500 mt-1">Showing search results for &quot;<span className="font-semibold text-brand-teal">{searchQuery}</span>&quot;</p>
            )}
          </div>
          
          <div className="flex gap-3 w-full md:w-auto">
            {/* Mobile Filters trigger button */}
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold hover:border-brand-teal md:hidden dark:border-slate-800 dark:bg-brand-navy"
            >
              <SlidersHorizontal size={16} /> Filters
            </button>

            {/* Sort Dropdown */}
            <div className="relative flex-1 md:flex-none">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-2 pr-8 text-sm font-semibold outline-none focus:border-brand-teal dark:border-slate-800 dark:bg-brand-navy text-slate-700 dark:text-slate-200"
              >
                <option value="latest">Latest Arrivals</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex gap-8 items-start">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden w-64 shrink-0 rounded-2xl bg-white border border-slate-100 p-6 md:block dark:bg-brand-navy dark:border-slate-800 shadow-sm">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
              <span className="font-heading font-extrabold text-sm uppercase tracking-wider">Filter Settings</span>
              <button onClick={handleResetFilters} className="text-xs text-brand-orange font-bold hover:underline">Reset</button>
            </div>

            {/* Category selection */}
            <div className="py-6 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-heading text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">Categories</h3>
              <div className="flex flex-col gap-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                <button
                  onClick={() => setCategory('')}
                  className={`text-left hover:text-brand-teal ${!category ? 'text-brand-teal font-extrabold' : ''}`}
                >
                  All Products
                </button>
                <button
                  onClick={() => setCategory('phones')}
                  className={`text-left hover:text-brand-teal ${category === 'phones' ? 'text-brand-teal font-extrabold' : ''}`}
                >
                  Mobile Phones
                </button>
                <button
                  onClick={() => setCategory('laptops')}
                  className={`text-left hover:text-brand-teal ${category === 'laptops' ? 'text-brand-teal font-extrabold' : ''}`}
                >
                  Laptops
                </button>
                <button
                  onClick={() => setCategory('accessories')}
                  className={`text-left hover:text-brand-teal ${category === 'accessories' ? 'text-brand-teal font-extrabold' : ''}`}
                >
                  Accessories
                </button>
              </div>
            </div>

            {/* Brand selection */}
            <div className="py-6 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-heading text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">Brands</h3>
              <div className="flex flex-col gap-2">
                {brandsList.map((b) => (
                  <label key={b} className="flex items-center gap-2 text-sm font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={brand === b}
                      onChange={() => setBrand(brand === b ? '' : b)}
                      className="rounded border-slate-200 accent-brand-teal h-4 w-4"
                    />
                    <span>{b}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Ranges input */}
            <div className="py-6">
              <h3 className="font-heading text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">Price Range (TZS)</h3>
              <div className="flex gap-2 items-center">
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 px-3 text-xs outline-none focus:border-brand-teal dark:border-slate-800 dark:bg-slate-900/50"
                />
                <span className="text-slate-400 text-xs">to</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 px-3 text-xs outline-none focus:border-brand-teal dark:border-slate-800 dark:bg-slate-900/50"
                />
              </div>
            </div>
          </aside>

          {/* Product list */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 animate-pulse">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="aspect-square bg-slate-200 dark:bg-slate-800 rounded-2xl" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-16 bg-white border border-slate-100 rounded-2xl dark:bg-brand-navy dark:border-slate-800">
                <p className="text-slate-400 font-semibold">No products found matching the criteria.</p>
                <button onClick={handleResetFilters} className="mt-4 rounded-full bg-brand-teal px-5 py-2 text-xs font-bold text-white">
                  Reset Catalog Filters
                </button>
              </div>
            ) : (
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination triggers */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-4 mt-12">
                    <button
                      onClick={() => setPage(page - 1)}
                      disabled={page === 1}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-100 hover:border-brand-teal disabled:opacity-40 dark:bg-brand-navy dark:border-slate-800"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <span className="text-sm font-bold">Page {page} of {totalPages}</span>
                    <button
                      onClick={() => setPage(page + 1)}
                      disabled={page === totalPages}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-100 hover:border-brand-teal disabled:opacity-40 dark:bg-brand-navy dark:border-slate-800"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Drawer Filter Panel */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white p-6 dark:bg-brand-navy h-full overflow-y-auto">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800 mb-6">
              <span className="font-heading font-extrabold text-sm uppercase tracking-wider">Filter Settings</span>
              <button onClick={() => setMobileFiltersOpen(false)} className="text-slate-500 hover:text-slate-800">
                <X size={20} />
              </button>
            </div>

            {/* Mobile filters duplicate settings */}
            <div className="space-y-6">
              <div>
                <h3 className="font-heading text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">Categories</h3>
                <div className="flex flex-col gap-2.5 text-sm font-semibold">
                  <button onClick={() => { setCategory(''); setMobileFiltersOpen(false); }} className={`text-left ${!category ? 'text-brand-teal' : ''}`}>All</button>
                  <button onClick={() => { setCategory('phones'); setMobileFiltersOpen(false); }} className={`text-left ${category === 'phones' ? 'text-brand-teal' : ''}`}>Phones</button>
                  <button onClick={() => { setCategory('laptops'); setMobileFiltersOpen(false); }} className={`text-left ${category === 'laptops' ? 'text-brand-teal' : ''}`}>Laptops</button>
                  <button onClick={() => { setCategory('accessories'); setMobileFiltersOpen(false); }} className={`text-left ${category === 'accessories' ? 'text-brand-teal' : ''}`}>Accessories</button>
                </div>
              </div>

              <div>
                <h3 className="font-heading text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">Brands</h3>
                <div className="flex flex-col gap-2">
                  {brandsList.map((b) => (
                    <label key={b} className="flex items-center gap-2 text-sm font-semibold">
                      <input
                        type="checkbox"
                        checked={brand === b}
                        onChange={() => { setBrand(brand === b ? '' : b); setMobileFiltersOpen(false); }}
                        className="rounded border-slate-200 accent-brand-teal"
                      />
                      <span>{b}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-heading text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">Price Range (TZS)</h3>
                <div className="flex gap-2 items-center">
                  <input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 px-3 text-xs dark:bg-slate-900/50"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 px-3 text-xs dark:bg-slate-900/50"
                  />
                </div>
              </div>

              <button
                onClick={() => { handleResetFilters(); setMobileFiltersOpen(false); }}
                className="w-full py-2.5 rounded-xl border border-slate-200 hover:border-red-500 text-xs font-bold transition text-center"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default function Catalog() {
  return (
    <Suspense fallback={<div>Loading catalog page...</div>}>
      <CatalogContent />
    </Suspense>
  );
}
