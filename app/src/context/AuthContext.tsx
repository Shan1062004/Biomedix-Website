import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User, Customer, Admin, LoginCredentials, RegisterData, AuthResponse } from '@/types';
import { isBiomedixEmail, generateId } from '@/lib/utils';
import { getCustomers, getAdmins, setCustomers, setAdmins } from '@/data/store';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<AuthResponse>;
  register: (data: RegisterData) => Promise<AuthResponse>;
  logout: () => void;
  error: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Simulated storage
const STORAGE_KEY = 'biomedix_auth';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check for stored auth on mount
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed.user);
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const { email, password, role } = credentials;

      if (role === 'admin') {
        // Admin login - check biomedix email
        if (!isBiomedixEmail(email)) {
          throw new Error('Admin login requires @biomedix.com email address');
        }

        const admins = getAdmins();
        const admin = admins.find((a: Admin) => a.email === email);
        if (!admin) {
          throw new Error('Invalid credentials');
        }

        // In real app, verify password hash
        if (password !== 'admin123') {
          throw new Error('Invalid credentials');
        }

        const authData = { user: admin, token: 'mock-jwt-token-admin' };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(authData));
        setUser(admin);
        
        return {
          token: authData.token,
          user: admin,
          message: 'Login successful'
        };
      } else {
        // Customer login
        const customers = getCustomers();
        const customer = customers.find((c: Customer) => c.email === email);
        if (!customer) {
          throw new Error('Invalid credentials');
        }

        // In real app, verify password hash
        if (password !== 'customer123') {
          throw new Error('Invalid credentials');
        }

        const authData = { user: customer, token: 'mock-jwt-token-customer' };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(authData));
        setUser(customer);
        
        return {
          token: authData.token,
          user: customer,
          message: 'Login successful'
        };
      }
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterData): Promise<AuthResponse> => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const { email, name, role, company, phone } = data;

      if (role === 'admin') {
        // Admin registration - only biomedix emails
        if (!isBiomedixEmail(email)) {
          throw new Error('Admin registration requires @biomedix.com email address');
        }

        // Check if email already exists
        const admins = getAdmins();
        if (admins.some((a: Admin) => a.email === email)) {
          throw new Error('Email already registered');
        }

        const newAdmin: Admin = {
          id: generateId(),
          email,
          name,
          role: 'admin',
          isVerified: false, // Requires email verification
          department: 'General',
          permissions: ['quotes', 'orders', 'customers'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };

        // In real app, send verification email
        setAdmins([...admins, newAdmin]);

        return {
          token: '',
          user: newAdmin,
          message: 'Registration successful. Please check your email for verification.'
        };
      } else {
        // Customer registration
        const customers = getCustomers();
        if (customers.some((c: Customer) => c.email === email)) {
          throw new Error('Email already registered');
        }

        const newCustomer: Customer = {
          id: generateId(),
          email,
          name,
          role: 'customer',
          isVerified: false,
          company: company || '',
          phone: phone || '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };

        // In real app, send verification email
        setCustomers([...customers, newCustomer]);

        return {
          token: '',
          user: newCustomer,
          message: 'Registration successful. Please check your email for verification.'
        };
      }
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
    setError(null);
  };

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        error,
        clearError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function useIsAdmin(): boolean {
  const { user } = useAuth();
  return user?.role === 'admin';
}

export function useIsCustomer(): boolean {
  const { user } = useAuth();
  return user?.role === 'customer';
}
