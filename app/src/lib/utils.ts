import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatPhone(phone: string): string {
  return phone.replace(/(\d{2})(\d{5})(\d{5})/, '+$1 $2 $3');
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

export function isBiomedixEmail(email: string): boolean {
  return email.endsWith('@biomedix.com');
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePassword(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  if (!/[!@#$%^&*]/.test(password)) {
    errors.push('Password must contain at least one special character (!@#$%^&*)');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

export function getStockStatusColor(status: string): string {
  const colors: Record<string, string> = {
    'in-stock': 'bg-green-100 text-green-700 border-green-200',
    'low-stock': 'bg-yellow-100 text-yellow-700 border-yellow-200',
    'out-of-stock': 'bg-red-100 text-red-700 border-red-200'
  };
  return colors[status] || 'bg-slate-100 text-slate-700 border-slate-200';
}

export function getStockStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    'in-stock': 'In Stock',
    'low-stock': 'Low Stock',
    'out-of-stock': 'Out of Stock'
  };
  return labels[status] || status;
}

export function getQuoteStatusColor(status: string): string {
  const colors: Record<string, string> = {
    'pending': 'bg-yellow-100 text-yellow-700 border-yellow-200',
    'approved': 'bg-green-100 text-green-700 border-green-200',
    'rejected': 'bg-red-100 text-red-700 border-red-200',
    'converted': 'bg-blue-100 text-blue-700 border-blue-200'
  };
  return colors[status] || 'bg-slate-100 text-slate-700 border-slate-200';
}

export function getQuoteStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    'pending': 'Pending',
    'approved': 'Approved',
    'rejected': 'Rejected',
    'converted': 'Converted to Order'
  };
  return labels[status] || status;
}

export function getOrderStatusColor(status: string): string {
  const colors: Record<string, string> = {
    'placed': 'bg-blue-100 text-blue-700 border-blue-200',
    'confirmed': 'bg-indigo-100 text-indigo-700 border-indigo-200',
    'processing': 'bg-yellow-100 text-yellow-700 border-yellow-200',
    'shipped': 'bg-purple-100 text-purple-700 border-purple-200',
    'delivered': 'bg-green-100 text-green-700 border-green-200',
    'cancelled': 'bg-red-100 text-red-700 border-red-200'
  };
  return colors[status] || 'bg-slate-100 text-slate-700 border-slate-200';
}

export function getOrderStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    'placed': 'Order Placed',
    'confirmed': 'Confirmed',
    'processing': 'Processing',
    'shipped': 'Shipped',
    'delivered': 'Delivered',
    'cancelled': 'Cancelled'
  };
  return labels[status] || status;
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}
