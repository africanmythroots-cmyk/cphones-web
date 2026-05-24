import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string; // Product ID
  name: string;
  price: number;
  image: string;
  variantId: string | null;
  variantName: string | null;
  quantity: number;
  stockQty: number;
}

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (productId: string, variantId: string | null) => void;
  updateQty: (productId: string, variantId: string | null, qty: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (newItem) => {
        const currentItems = get().items;
        const existingItemIndex = currentItems.findIndex(
          (item) => item.id === newItem.id && item.variantId === newItem.variantId
        );

        if (existingItemIndex > -1) {
          const updatedItems = [...currentItems];
          const item = updatedItems[existingItemIndex];
          const newQty = item.quantity + 1;
          
          if (newQty <= item.stockQty) {
            item.quantity = newQty;
          }
          set({ items: updatedItems });
        } else {
          set({ items: [...currentItems, { ...newItem, quantity: 1 }] });
        }
      },

      removeItem: (productId, variantId) => {
        set({
          items: get().items.filter(
            (item) => !(item.id === productId && item.variantId === variantId)
          ),
        });
      },

      updateQty: (productId, variantId, qty) => {
        set({
          items: get().items.map((item) => {
            if (item.id === productId && item.variantId === variantId) {
              const safeQty = Math.max(1, Math.min(qty, item.stockQty));
              return { ...item, quantity: safeQty };
            }
            return item;
          }),
        });
      },

      clearCart: () => set({ items: [] }),

      getCartTotal: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
      },

      getCartCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'cphones-cart-store',
    }
  )
);
