// User Types
export type UserRole = 'admin' | 'customer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Admin extends User {
  role: 'admin';
  department?: string;
  permissions: string[];
}

export interface Customer extends User {
  role: 'customer';
  company: string;
  phone: string;
  address?: Address;
  gstNumber?: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

// Product Types
export interface Product {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  category: ProductCategory;
  images: string[];
  specifications: Specification[];
  features: string[];
  stockStatus: StockStatus;
  stockQuantity: number;
  unit: string;
  price?: number;
  priceOnRequest: boolean;
  brand: string;
  model: string;
  certifications: string[];
  isActive: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ProductCategory = 
  | 'diagnostic-equipment'
  | 'surgical-instruments'
  | 'patient-monitoring'
  | 'imaging-systems'
  | 'laboratory-equipment'
  | 'hospital-furniture'
  | 'disposables'
  | 'icu-equipment';

export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock';

export interface Specification {
  label: string;
  value: string;
}

// Quote Types
export interface Quote {
  id: string;
  customerId: string;
  customer?: Customer;
  productId: string;
  product?: Product;
  quantity: number;
  status: QuoteStatus;
  notes?: string;
  adminNotes?: string;
  estimatedValue?: number;
  createdAt: string;
  updatedAt: string;
}

export type QuoteStatus = 'pending' | 'approved' | 'rejected' | 'converted';

// Order Types
export interface Order {
  id: string;
  quoteId: string;
  quote?: Quote;
  customerId: string;
  customer?: Customer;
  productId: string;
  product?: Product;
  quantity: number;
  status: OrderStatus;
  totalValue?: number;
  deliveryDate?: string;
  trackingNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus = 'placed' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

// Inventory Types
export interface Inventory {
  productId: string;
  product?: Product;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  reorderLevel: number;
  reorderQuantity: number;
  lastUpdated: string;
  transactions: InventoryTransaction[];
}

export interface InventoryTransaction {
  id: string;
  type: 'in' | 'out' | 'adjustment';
  quantity: number;
  reason: string;
  performedBy: string;
  createdAt: string;
}

// Chatbot Types
export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: string;
  metadata?: ChatMetadata;
}

export interface ChatMetadata {
  productId?: string;
  quantity?: number;
  quoteId?: string;
  action?: 'quote_request' | 'stock_check' | 'faq';
}

export interface ChatSession {
  id: string;
  customerId?: string;
  messages: ChatMessage[];
  context?: ChatContext;
  createdAt: string;
  updatedAt: string;
}

export interface ChatContext {
  currentProduct?: Product;
  quoteInProgress?: boolean;
  quantity?: number;
  step: 'greeting' | 'product_selection' | 'quantity_input' | 'confirmation' | 'complete';
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  metadata?: Record<string, any>;
  createdAt: string;
}

export type NotificationType = 'email' | 'whatsapp' | 'in-app';

// Dashboard Stats
export interface AdminDashboardStats {
  totalProducts: number;
  totalCustomers: number;
  pendingQuotes: number;
  totalOrders: number;
  lowStockItems: number;
  recentQuotes: Quote[];
  recentOrders: Order[];
  monthlyRevenue: { month: string; value: number }[];
}

export interface CustomerDashboardStats {
  totalQuotes: number;
  pendingQuotes: number;
  totalOrders: number;
  recentQuotes: Quote[];
  recentOrders: Order[];
}

// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
  role: UserRole;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  role: UserRole;
  company?: string;
  phone?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
  message?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
