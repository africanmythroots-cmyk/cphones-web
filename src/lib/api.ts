import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:10000/api/v1';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Inject Bearer tokens automatically on every outgoing HTTP request
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// High-fidelity client mocks for rapid offline page rendering when backend is unreachable
export const mockData = {
  products: [
    {
      id: 'iphone-15',
      name: 'iPhone 15 Pro Max',
      slug: 'iphone-15-pro-max',
      description: 'The ultimate iPhone featuring a titanium design, A17 Pro chip, and a 5x camera.',
      brand: 'Apple',
      categoryId: 'phones',
      price: 3400000,
      comparePrice: 3600000,
      stockQty: 12,
      images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=600&auto=format&fit=crop'],
      specs: { Screen: '6.7 in OLED', RAM: '8GB', Battery: '4441 mAh' }
    },
    {
      id: 's24-ultra',
      name: 'Galaxy S24 Ultra',
      slug: 'galaxy-s24-ultra',
      description: 'The ultimate Galaxy with revolutionary AI capability and Titanium build.',
      brand: 'Samsung',
      categoryId: 'phones',
      price: 3200000,
      comparePrice: 3500000,
      stockQty: 8,
      images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=600&auto=format&fit=crop'],
      specs: { Screen: '6.8 in LTPO', RAM: '12GB', Battery: '5000 mAh' }
    },
    {
      id: 'macbook-pro',
      name: 'MacBook Pro 14 M3',
      slug: 'macbook-pro-14-m3',
      description: 'Blasts forward with M3, an incredibly advanced chip bringing serious speed.',
      brand: 'Apple',
      categoryId: 'laptops',
      price: 4800000,
      comparePrice: 5200000,
      stockQty: 5,
      images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=600&auto=format&fit=crop'],
      specs: { Screen: '14.2 in Retina', CPU: 'M3 8-Core', RAM: '8GB' }
    },
    {
      id: 'airpods-pro-2',
      name: 'AirPods Pro (2nd Generation)',
      slug: 'airpods-pro-2nd-gen',
      description: 'Up to 2x more Active Noise Cancellation plus Adaptive Audio.',
      brand: 'Apple',
      categoryId: 'accessories',
      price: 650000,
      comparePrice: 750000,
      stockQty: 25,
      images: ['https://images.unsplash.com/photo-1588449668365-d15e397f6787?q=80&w=600&auto=format&fit=crop'],
      specs: { ANC: 'Yes', Battery: '6 hrs', Case: 'MagSafe' }
    }
  ],
  banners: [
    {
      id: '1',
      title: 'Upgrade to Titanium',
      imageUrl: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1200&auto=format&fit=crop',
      link: '/products/iphone-15-pro-max'
    },
    {
      id: '2',
      title: 'MacBook Pro Supercharged by M3',
      imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',
      link: '/products/macbook-pro-14-m3'
    }
  ]
};
