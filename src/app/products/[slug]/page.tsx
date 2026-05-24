'use client';

import React, { useEffect, useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Truck, Clock, ShoppingCart, Heart, Star, Send, ArrowLeft } from 'lucide-react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import { useCartStore } from '../../../store/useCartStore';
import { useWishlistStore } from '../../../store/useWishlistStore';
import { useAuthStore } from '../../../store/useAuthStore';
import ClientOnly from '../../../components/ClientOnly';
import { api, mockData } from '../../../lib/api';

export default function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const router = useRouter();
  const { slug } = use(params);

  // Core API State
  const [product, setProduct] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');
  
  // Variant Picker State
  const [selectedVariant, setSelectedVariant] = useState<any | null>(null);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [currentStock, setCurrentStock] = useState(0);

  // Review Form State
  const [reviews, setReviews] = useState<any[]>([]);
  const [rating, setRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewBody, setReviewBody] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const addItem = useCartStore((state) => state.addItem);
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/products/${slug}`);
        const p = res.data.product;
        setProduct(p);
        setReviews(p.reviews || []);
        
        // Setup initial default pricing/stock and variants
        if (p.variants && p.variants.length > 0) {
          setSelectedVariant(p.variants[0]);
          setCurrentPrice(p.variants[0].price);
          setCurrentStock(p.variants[0].stockQty);
        } else {
          setCurrentPrice(p.price);
          setCurrentStock(p.stockQty);
        }
        
        setActiveImage(p.images[0] || '');
      } catch (err) {
        console.log('[Details API] Backend offline, loading sandbox mockup.');
        const mock = mockData.products.find(p => p.slug === slug);
        if (mock) {
          // Wrap mock in API format
          const formattedMock = {
            ...mock,
            variants: mock.id === 'iphone-15' ? [
              { id: 'v1', name: '256GB Titanium Blue', sku: 'IP15-256-TB', price: 3400000, stockQty: 10 },
              { id: 'v2', name: '512GB Natural Titanium', sku: 'IP15-512-NT', price: 3900000, stockQty: 6 }
            ] : mock.id === 's24-ultra' ? [
              { id: 'vs1', name: '256GB Titanium Gray', sku: 'S24-256-TG', price: 3200000, stockQty: 8 }
            ] : [],
            reviews: [
              { id: 'r1', rating: 5, title: 'Outstanding!', body: 'Genuine product. Delivery in Dar es Salaam was under 2 hours! A++', createdAt: new Date().toISOString(), user: { name: 'Ally Salim' } }
            ]
          };

          setProduct(formattedMock);
          setReviews(formattedMock.reviews);
          if (formattedMock.variants.length > 0) {
            setSelectedVariant(formattedMock.variants[0]);
            setCurrentPrice(formattedMock.variants[0].price);
            setCurrentStock(formattedMock.variants[0].stockQty);
          } else {
            setCurrentPrice(formattedMock.price);
            setCurrentStock(formattedMock.stockQty);
          }
          setActiveImage(formattedMock.images[0] || '');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  const handleSelectVariant = (variant: any) => {
    setSelectedVariant(variant);
    setCurrentPrice(variant.price);
    setCurrentStock(variant.stockQty);
  };

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      id: product.id,
      name: product.name,
      price: currentPrice,
      image: activeImage,
      variantId: selectedVariant ? selectedVariant.id : null,
      variantName: selectedVariant ? selectedVariant.name : null,
      stockQty: currentStock,
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push('/cart');
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !reviewTitle.trim() || !reviewBody.trim()) return;

    setSubmittingReview(true);
    try {
      const res = await api.post(`/products/${product.id}/reviews`, {
        rating,
        title: reviewTitle,
        body: reviewBody,
      });

      // Append new review locally
      setReviews((prev) => [res.data.review, ...prev]);
      setReviewTitle('');
      setReviewBody('');
      alert('Tathmini imetumwa! / Review submitted successfully!');
    } catch (err: any) {
      alert(err.response?.data?.error || 'Imeshindwa kutuma tathmini / Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-brand-navy">
        <Navbar />
        <div className="flex-1 flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-teal" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-brand-navy">
        <Navbar />
        <div className="flex-1 flex flex-col justify-center items-center py-20 text-center">
          <p className="text-slate-400 font-semibold mb-4">Kifaa hakijapatikana / Product not found.</p>
          <Link href="/products" className="rounded-full bg-brand-teal px-6 py-2.5 text-xs font-bold text-white">
            Back to Shop
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const isLiked = isInWishlist(product.id);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-brand-navy/95 dark:text-slate-100">
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Back navigation */}
        <Link href="/products" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-brand-teal mb-6">
          <ArrowLeft size={16} /> Rudi kwenye Duka / Back to Catalog
        </Link>

        {/* Product presentation layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white border border-slate-100 rounded-3xl p-6 md:p-8 dark:bg-brand-navy dark:border-slate-800 shadow-sm">
          
          {/* Gallery block */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-slate-50 dark:bg-slate-900">
              <Image
                src={activeImage}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            
            {/* Multiple angle thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {product.images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`relative h-20 w-20 aspect-square overflow-hidden rounded-xl border-2 transition shrink-0 ${
                      activeImage === img ? 'border-brand-teal' : 'border-slate-100 dark:border-slate-800'
                    }`}
                  >
                    <Image src={img} alt={`${product.name} thumbnail ${idx}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Purchase Actions Block */}
          <div className="flex flex-col">
            <span className="text-xs uppercase font-extrabold tracking-wider text-brand-teal">
              {product.brand} Warranty Sealed
            </span>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white mt-1">
              {product.name}
            </h1>

            {/* Star Rating summary */}
            <div className="flex items-center gap-1.5 mt-3 text-sm font-bold text-amber-500">
              <Star size={16} fill="currentColor" />
              <span>4.9</span>
              <span className="text-slate-400">({reviews.length} customer reviews)</span>
            </div>

            {/* Pricing Section */}
            <div className="my-6 py-4 border-y border-slate-100 dark:border-slate-800">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-brand-navy dark:text-white">
                  {currentPrice.toLocaleString()} <span className="text-sm font-bold text-brand-teal">TZS</span>
                </span>
                {product.comparePrice && (
                  <span className="text-sm text-slate-400 line-through">
                    {product.comparePrice.toLocaleString()} TZS
                  </span>
                )}
              </div>
              
              <div className="flex gap-4 text-xs font-semibold text-slate-400 mt-3.5">
                <span className="flex items-center gap-1"><Truck size={14} className="text-brand-teal" /> Free delivery in Dar</span>
                <span className="flex items-center gap-1"><ShieldCheck size={14} className="text-brand-orange" /> Genuine sealed</span>
              </div>
            </div>

            <p className="text-sm text-slate-500 leading-relaxed">
              {product.description}
            </p>

            {/* Variant Picker Block */}
            {product.variants && product.variants.length > 0 && (
              <div className="my-6">
                <h3 className="font-heading text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">
                  Chagua Toleo / Select Variant:
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((v: any) => (
                    <button
                      key={v.id}
                      onClick={() => handleSelectVariant(v)}
                      className={`rounded-xl border px-4 py-2 text-xs font-bold transition ${
                        selectedVariant?.id === v.id
                          ? 'border-brand-teal bg-brand-teal/5 text-brand-teal'
                          : 'border-slate-200 hover:border-brand-teal dark:border-slate-800'
                      }`}
                    >
                      {v.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Inventory Status */}
            <div className="mb-6 flex items-center gap-2 text-xs font-bold text-slate-400">
              <Clock size={14} />
              <span>Stock Status: </span>
              {currentStock === 0 ? (
                <span className="text-red-500">Out of Stock</span>
              ) : currentStock < 5 ? (
                <span className="text-amber-500">Only {currentStock} left - Order Fast!</span>
              ) : (
                <span className="text-emerald-500">In Stock ({currentStock} available)</span>
              )}
            </div>

            {/* Buy / Cart Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleBuyNow}
                disabled={currentStock === 0}
                className="flex-1 rounded-full bg-brand-navy hover:bg-brand-navy-hover text-white font-bold py-3 text-sm transition text-center dark:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-40"
              >
                Buy Now
              </button>
              
              <button
                onClick={handleAddToCart}
                disabled={currentStock === 0}
                className="flex-1 flex items-center justify-center gap-2 rounded-full bg-brand-teal hover:bg-brand-teal-hover text-white font-bold py-3 text-sm transition disabled:opacity-40"
              >
                <ShoppingCart size={16} /> Add to Cart
              </button>

              <ClientOnly>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`flex h-12 w-12 items-center justify-center rounded-full border transition shrink-0 ${
                    isLiked
                      ? 'border-red-200 bg-red-50 text-red-500 dark:border-red-950 dark:bg-red-950/20'
                      : 'border-slate-200 text-slate-400 hover:border-brand-teal hover:text-brand-teal dark:border-slate-800'
                  }`}
                >
                  <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
                </button>
              </ClientOnly>
            </div>

          </div>
        </div>

        {/* Specs Table and Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-10 items-start">
          
          {/* Specs column */}
          <div className="lg:col-span-1 bg-white border border-slate-100 rounded-3xl p-6 dark:bg-brand-navy dark:border-slate-800 shadow-sm">
            <h3 className="font-heading text-lg font-bold text-slate-800 dark:text-white mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Sifa za Kifaa / Specs Detail
            </h3>
            <table className="w-full text-xs text-left">
              <tbody>
                {Object.entries(product.specs).map(([key, val]: any) => (
                  <tr key={key} className="border-b border-slate-50 dark:border-slate-900 last:border-0">
                    <td className="py-3 font-semibold text-slate-400 uppercase tracking-wider">{key}</td>
                    <td className="py-3 font-bold text-slate-700 dark:text-slate-200 text-right">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Reviews column */}
          <div className="lg:col-span-2 bg-white border border-slate-100 rounded-3xl p-6 dark:bg-brand-navy dark:border-slate-800 shadow-sm">
            <h3 className="font-heading text-lg font-bold text-slate-800 dark:text-white mb-6">
              Tathmini za Wateja / Testimonials & Reviews
            </h3>

            {/* Testimonials List */}
            <div className="space-y-6 mb-8">
              {reviews.length === 0 ? (
                <p className="text-sm text-slate-400">Kuwa wa kwanza kutoa tathmini ya kifaa hiki! / Be the first to review this product!</p>
              ) : (
                reviews.map((rev: any) => (
                  <div key={rev.id} className="border-b border-slate-50 dark:border-slate-900 pb-5 last:border-0">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{rev.user?.name || 'Anonymous Customer'}</span>
                      <div className="flex text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} fill={i < rev.rating ? 'currentColor' : 'none'} />
                        ))}
                      </div>
                    </div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white mt-1">{rev.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mt-1.5">{rev.body}</p>
                    <span className="text-[10px] text-slate-400 block mt-2">{new Date(rev.createdAt).toLocaleDateString()}</span>
                  </div>
                ))
              )}
            </div>

            {/* Add Review Form */}
            <ClientOnly>
              {isAuthenticated ? (
                <form onSubmit={handleSubmitReview} className="border-t border-slate-100 dark:border-slate-800 pt-6">
                  <h4 className="font-heading text-sm font-bold mb-4">Andika Tathmini Yako / Leave a Review</h4>
                  
                  <div className="flex gap-2 items-center mb-4">
                    <span className="text-xs font-bold text-slate-400">Kadiria / Star Rating:</span>
                    <div className="flex text-amber-500 cursor-pointer">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          fill={i < rating ? 'currentColor' : 'none'}
                          onClick={() => setRating(i + 1)}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Title (e.g. Inapendeza sana / Awesome product)"
                      value={reviewTitle}
                      onChange={(e) => setReviewTitle(e.target.value)}
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 px-4 text-xs outline-none focus:border-brand-teal dark:border-slate-800 dark:bg-slate-900/50"
                    />
                    
                    <textarea
                      rows={3}
                      placeholder="Your detailed review body..."
                      value={reviewBody}
                      onChange={(e) => setReviewBody(e.target.value)}
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 px-4 text-xs outline-none focus:border-brand-teal dark:border-slate-800 dark:bg-slate-900/50"
                    />

                    <button
                      type="submit"
                      disabled={submittingReview}
                      className="flex items-center gap-1.5 rounded-full bg-brand-teal hover:bg-brand-teal-hover px-5 py-2.5 text-xs font-bold text-white transition"
                    >
                      <Send size={12} />
                      {submittingReview ? 'Sending...' : 'Submit Review'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="border-t border-slate-100 dark:border-slate-800 pt-6 text-center">
                  <p className="text-xs text-slate-400">
                    Tafadhali <Link href="/auth/login" className="text-brand-teal font-bold hover:underline">ingia kwenye akaunti yako</Link> ili uweze kutoa tathmini.
                  </p>
                </div>
              )}
            </ClientOnly>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
