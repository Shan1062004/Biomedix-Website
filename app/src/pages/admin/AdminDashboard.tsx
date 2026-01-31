import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Package, 
  FileText, 
  ShoppingCart, 
  Users, 
  Warehouse,
  LogOut,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { getProducts, getQuotes, getOrders, getCustomers } from '@/data/store';
import { formatDate, formatCurrency, getQuoteStatusColor, getOrderStatusColor } from '@/lib/utils';
import type { Product, Quote, Order, Customer } from '@/types';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin/dashboard' },
  { icon: Package, label: 'Products', href: '/admin/products' },
  { icon: FileText, label: 'Quotes', href: '/admin/quotes' },
  { icon: ShoppingCart, label: 'Orders', href: '/admin/orders' },
  { icon: Warehouse, label: 'Inventory', href: '/admin/inventory' },
  { icon: Users, label: 'Customers', href: '/admin/customers' },
];

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    setProducts(getProducts());
    setQuotes(getQuotes());
    setOrders(getOrders());
    setCustomers(getCustomers());
  }, []);

  const stats = [
    { 
      label: 'Total Products', 
      value: products.length, 
      change: '+5%',
      trend: 'up',
      icon: Package, 
      color: 'blue' 
    },
    { 
      label: 'Pending Quotes', 
      value: quotes.filter(q => q.status === 'pending').length, 
      change: '+12%',
      trend: 'up',
      icon: FileText, 
      color: 'yellow' 
    },
    { 
      label: 'Total Orders', 
      value: orders.length, 
      change: '+8%',
      trend: 'up',
      icon: ShoppingCart, 
      color: 'green' 
    },
    { 
      label: 'Total Customers', 
      value: customers.length, 
      change: '+3%',
      trend: 'up',
      icon: Users, 
      color: 'purple' 
    },
  ];

  const lowStockProducts = products.filter(p => p.stockStatus === 'low-stock');
  const pendingQuotes = quotes.filter(q => q.status === 'pending');
  const recentOrders = orders.slice(0, 5);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white hidden lg:flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="/logo.jpg" 
              alt="Biomedix Healthcare" 
              className="h-14 w-auto"
            />
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-4 py-3">
            <Avatar className="w-10 h-10">
              <AvatarFallback className="bg-blue-600 text-white">
                {user?.name?.charAt(0) || 'A'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-white truncate">{user?.name}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full mt-2 border-slate-700 text-slate-300 hover:bg-slate-800"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="lg:hidden">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">B</span>
                </div>
                <span className="font-bold text-slate-900">Biomedix Admin</span>
              </Link>
            </div>
            <h1 className="text-xl font-bold text-slate-900 hidden lg:block">Dashboard</h1>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">
                Admin
              </Badge>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 p-6 overflow-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Welcome */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-slate-900">
                Welcome back, {user?.name?.split(' ')[0]}!
              </h1>
              <p className="text-slate-500 mt-1">
                Here's an overview of your business today.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-4 shadow-sm border border-slate-100"
                >
                  <div className="flex items-center justify-between mb-2">
                    <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
                    <span className={`flex items-center text-xs ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.trend === 'up' ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Alerts & Quick Actions */}
            {lowStockProducts.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6"
              >
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  <div>
                    <p className="font-medium text-amber-900">Low Stock Alert</p>
                    <p className="text-sm text-amber-700">
                      {lowStockProducts.length} product(s) are running low on stock. 
                      <Link to="/admin/inventory" className="underline ml-1">View Inventory</Link>
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Pending Quotes */}
              <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100">
                <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-slate-900">Pending Quotes</h2>
                  <Link to="/admin/quotes" className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
                    View All
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="p-4">
                  {pendingQuotes.length === 0 ? (
                    <div className="text-center py-8">
                      <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                      <p className="text-slate-500">All quotes have been processed!</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {pendingQuotes.slice(0, 5).map((quote) => {
                        const product = products.find(p => p.id === quote.productId);
                        const customer = customers.find(c => c.id === quote.customerId);
                        return (
                          <div key={quote.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <img
                                src={product?.images[0]}
                                alt={product?.name}
                                className="w-12 h-12 rounded-lg object-cover"
                              />
                              <div>
                                <p className="font-medium text-slate-900">{product?.name}</p>
                                <p className="text-sm text-slate-500">{customer?.company} • Qty: {quote.quantity}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className={getQuoteStatusColor(quote.status)}>
                                {quote.status}
                              </Badge>
                              <Link to="/admin/quotes">
                                <Button size="sm" variant="outline">Review</Button>
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100">
                <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-slate-900">Recent Orders</h2>
                  <Link to="/admin/orders" className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
                    View All
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="p-4">
                  {recentOrders.length === 0 ? (
                    <p className="text-slate-500 text-center py-8">No orders yet</p>
                  ) : (
                    <div className="space-y-3">
                      {recentOrders.map((order) => {
                        const product = products.find(p => p.id === order.productId);
                        return (
                          <div key={order.id} className="p-3 bg-slate-50 rounded-lg">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-mono text-sm text-slate-600">#{order.id.slice(-6).toUpperCase()}</span>
                              <Badge className={getOrderStatusColor(order.status)}>
                                {order.status}
                              </Badge>
                            </div>
                            <p className="font-medium text-slate-900 text-sm">{product?.name}</p>
                            <p className="text-xs text-slate-500">{formatDate(order.createdAt)}</p>
                            {order.totalValue && (
                              <p className="text-sm font-medium text-green-600 mt-1">{formatCurrency(order.totalValue)}</p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Revenue Chart Placeholder */}
            <div className="mt-6 bg-white rounded-xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Monthly Revenue</h2>
              <div className="h-64 flex items-end justify-around">
                {['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'].map((month, index) => {
                  const heights = [45, 52, 48, 61, 55, 67];
                  return (
                    <div key={month} className="flex flex-col items-center">
                      <div 
                        className="w-16 bg-blue-500 rounded-t-lg hover:bg-blue-600 transition-colors relative group"
                        style={{ height: `${heights[index] * 2}px` }}
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                          ₹{(heights[index] * 50000).toLocaleString()}
                        </div>
                      </div>
                      <span className="text-xs text-slate-500 mt-2">{month}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
