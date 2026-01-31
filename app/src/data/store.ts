// Persistent store using localStorage
import type { Product, Customer, Admin, Quote, Order } from '@/types';
import { mockProducts, mockCustomers, mockAdmins, mockQuotes, mockOrders } from './mockData';

const STORAGE_KEYS = {
  products: 'biomedix_products',
  customers: 'biomedix_customers',
  admins: 'biomedix_admins',
  quotes: 'biomedix_quotes',
  orders: 'biomedix_orders',
  images: 'biomedix_images', // For base64 stored images
};

// Initialize data from localStorage or use mock data
export const initializeStore = () => {
  if (typeof window === 'undefined') return;
  
  // Initialize if not set or empty (ensures demo login always works)
  const admins = getStore<Admin[]>(STORAGE_KEYS.admins, []);
  const customers = getStore<Customer[]>(STORAGE_KEYS.customers, []);
  if (!localStorage.getItem(STORAGE_KEYS.products)) {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(mockProducts));
  }
  if (!localStorage.getItem(STORAGE_KEYS.customers) || customers.length === 0) {
    localStorage.setItem(STORAGE_KEYS.customers, JSON.stringify(mockCustomers));
  }
  if (!localStorage.getItem(STORAGE_KEYS.admins) || admins.length === 0) {
    localStorage.setItem(STORAGE_KEYS.admins, JSON.stringify(mockAdmins));
  }
  if (!localStorage.getItem(STORAGE_KEYS.quotes)) {
    localStorage.setItem(STORAGE_KEYS.quotes, JSON.stringify(mockQuotes));
  }
  if (!localStorage.getItem(STORAGE_KEYS.orders)) {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(mockOrders));
  }
  if (!localStorage.getItem(STORAGE_KEYS.images)) {
    localStorage.setItem(STORAGE_KEYS.images, JSON.stringify({}));
  }
};

// Generic getter/setter
export const getStore = <T>(key: string, defaultValue: T): T => {
  if (typeof window === 'undefined') return defaultValue;
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

export const setStore = <T>(key: string, value: T) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
};

// Product store
export const getProducts = (): Product[] => getStore<Product[]>(STORAGE_KEYS.products, []);
export const setProducts = (products: Product[]) => setStore(STORAGE_KEYS.products, products);

// Customer store
export const getCustomers = (): Customer[] => getStore<Customer[]>(STORAGE_KEYS.customers, []);
export const setCustomers = (customers: Customer[]) => setStore(STORAGE_KEYS.customers, customers);

// Admin store
export const getAdmins = (): Admin[] => getStore<Admin[]>(STORAGE_KEYS.admins, []);
export const setAdmins = (admins: Admin[]) => setStore(STORAGE_KEYS.admins, admins);

// Quote store
export const getQuotes = (): Quote[] => getStore<Quote[]>(STORAGE_KEYS.quotes, []);
export const setQuotes = (quotes: Quote[]) => setStore(STORAGE_KEYS.quotes, quotes);

// Order store
export const getOrders = (): Order[] => getStore<Order[]>(STORAGE_KEYS.orders, []);
export const setOrders = (orders: Order[]) => setStore(STORAGE_KEYS.orders, orders);

// Image store (base64)
export const getImages = (): Record<string, string> => getStore<Record<string, string>>(STORAGE_KEYS.images, {});
export const setImages = (images: Record<string, string>) => setStore(STORAGE_KEYS.images, images);

export const addImage = (id: string, base64: string) => {
  const images = getImages();
  images[id] = base64;
  setImages(images);
  return id;
};

export const getImage = (id: string): string | null => {
  const images = getImages();
  return images[id] || null;
};

export const deleteImage = (id: string) => {
  const images = getImages();
  delete images[id];
  setImages(images);
};

// Reset store to initial mock data
export const resetStore = () => {
  localStorage.removeItem(STORAGE_KEYS.products);
  localStorage.removeItem(STORAGE_KEYS.customers);
  localStorage.removeItem(STORAGE_KEYS.admins);
  localStorage.removeItem(STORAGE_KEYS.quotes);
  localStorage.removeItem(STORAGE_KEYS.orders);
  localStorage.removeItem(STORAGE_KEYS.images);
  initializeStore();
};
