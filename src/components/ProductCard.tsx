'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingCart } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';
import ClientOnly from './ClientOnly';

interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;
  price: number;
  comparePrice: number | null;
  images: string[];
  stockQty: number;
}

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  const isLiked = isInWishlist(product.id);
  const defaultImage = product.images[0] || 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop';
  
  const discountPercent = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: defaultImage,
      variantId: null,
      variantName: null,
      stockQty: product.stockQty,
    });
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-brand-navy dark:border-slate-800">
      
      {/* Product Image Panel */}
      <Link href={`/products/${product.slug}`} className="relative block aspect-square w-full overflow-hidden bg-slate-50 dark:bg-slate-900">
        <Image
          src={defaultImage}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Discount Badge */}
        {discountPercent > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-orange px-2.5 py-1 text-xs font-bold text-white shadow-sm">
            {discountPercent}% OFF
          </span>
        )}

        {/* Stock Badge */}
        {product.stockQty === 0 ? (
          <span className="absolute right-3 top-3 rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
            Out of Stock
          </span>
        ) : product.stockQty < 5 ? (
          <span className="absolute right-3 top-3 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
            Low Stock ({product.stockQty})
          </span>
        ) : null}
      </Link>

      {/* Product Info Panel */}
      <div className="flex flex-col flex-1 p-4">
        <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
          {product.brand}
        </span>
        <h3 className="font-heading text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-brand-teal line-clamp-2 mt-1">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>

        {/* Pricing Block */}
        <div className="flex items-baseline gap-2 mt-2.5">
          <span className="text-base font-extrabold text-brand-navy dark:text-white">
            {product.price.toLocaleString()} <span className="text-xs font-bold text-brand-teal">TZS</span>
          </span>
          {product.comparePrice && (
            <span className="text-xs text-slate-400 line-through dark:text-slate-600">
              {product.comparePrice.toLocaleString()} TZS
            </span>
          )}
        </div>

        {/* Buttons Panel */}
        <div className="flex items-center gap-2 mt-4">
          
          {/* Add to Cart CTA */}
          <button
            onClick={handleAddToCart}
            disabled={product.stockQty === 0}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-brand-teal py-2 text-xs font-bold text-white transition duration-200 hover:bg-brand-teal-hover disabled:bg-slate-100 disabled:text-slate-400 dark:disabled:bg-slate-800"
          >
            <ShoppingCart size={14} />
            {product.stockQty === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>

          {/* Wishlist Toggle Button */}
          <ClientOnly>
            <button
              onClick={() => toggleWishlist(product)}
              className={`flex h-8 w-8 items-center justify-center rounded-xl border transition duration-200 shrink-0 ${
                isLiked
                  ? 'border-red-200 bg-red-50 text-red-500 dark:border-red-950 dark:bg-red-950/20'
                  : 'border-slate-100 text-slate-400 hover:border-brand-teal hover:text-brand-teal dark:border-slate-800'
              }`}
            >
              <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
            </button>
          </ClientOnly>

        </div>
      </div>
    </div>
  );
}
