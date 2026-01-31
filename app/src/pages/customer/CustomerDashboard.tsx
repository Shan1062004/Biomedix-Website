import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Package, 
  FileText, 
  ShoppingCart, 
  User, 
  MessageCircle,
  Bell,
  Search,
  TrendingUp,
  Clock,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { getQuotes, getOrders, getProducts } from '@/data/store';
import { formatDate, formatCurrency, getQuoteStatusColor, getOrderStatusColor } from '@/lib/utils';
import Chatbot from '@/components/Chatbot';
import type { Quote, Order, Product } from '@/types';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/customer/dashboard' },
  { icon: Package, label: 'Products', href: '/customer/products' },
  { icon: FileText, label: 'Quotes', href: '/customer/quotes' },
  { icon: ShoppingCart, label: 'Orders', href: '/customer/orders' },
  { icon: User, label: 'Profile', href: '/customer/profile' },
];

export default function CustomerDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setQuotes(getQuotes());
    setOrders(getOrders());
    setProducts(getProducts());
  }, []);

  const customerQuotes = quotes.filter(q => q.customerId === user?.id);
  const customerOrders = orders.filter(o => o.customerId === user?.id);
  const featuredProducts = products.filter(p => p.isFeatured && p.isActive).slice(0, 4);

  const stats = [
    { label: 'Total Quotes', value: customerQuotes.length, icon: FileText, color: 'blue' },
    { label: 'Pending Quotes', value: customerQuotes.filter(q => q.status === 'pending').length, icon: Clock, color: 'yellow' },
    { label: 'Total Orders', value: customerOrders.length, icon: ShoppingCart, color: 'green' },
    { label: 'Active Orders', value: customerOrders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled').length, icon: TrendingUp, color: 'purple' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col">
        <div className="p-6 border-b border-slate-100">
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
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-green-50 hover:text-green-600 transition-colors"
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 px-4 py-3">
            <Avatar className="w-10 h-10">
              <AvatarFallback className="bg-green-100 text-green-600">
                {user?.name?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-slate-900 truncate">{user?.name}</p>
              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full mt-2"
            onClick={handleLogout}
          >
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
                <img 
                  src="/logo.jpg" 
                  alt="Biomedix Healthcare" 
                  className="h-10 w-auto"
                />
              </Link>
            </div>

            <div className="hidden md:flex items-center gap-4 flex-1 max-w-md mx-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button
                onClick={() => setIsChatOpen(true)}
                className="p-2 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg"
              >
                <MessageCircle className="w-5 h-5" />
              </button>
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
                Here's what's happening with your account today.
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
                  </div>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Featured Products */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-900">Featured Products</h2>
                <Link 
                  to="/customer/products" 
                  className="text-sm text-green-600 hover:text-green-700 flex items-center gap-1"
                >
                  View All
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {featuredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-medium text-slate-900 truncate">{product.name}</h3>
                      <p className="text-sm text-slate-500 mt-1 line-clamp-2">{product.shortDescription}</p>
                      <Badge className={`mt-2 ${getQuoteStatusColor(product.stockStatus)}`}>
                        {product.stockStatus.replace('-', ' ')}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Quotes */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100">
                <div className="p-4 border-b border-slate-100">
                  <h2 className="text-lg font-semibold text-slate-900">Recent Quotes</h2>
                </div>
                <div className="p-4">
                  {customerQuotes.length === 0 ? (
                    <p className="text-slate-500 text-center py-4">No quotes yet</p>
                  ) : (
                    <div className="space-y-4">
                      {customerQuotes.slice(0, 3).map((quote) => {
                        const product = products.find(p => p.id === quote.productId);
                        return (
                          <div key={quote.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                            <div>
                              <p className="font-medium text-slate-900">{product?.name}</p>
                              <p className="text-sm text-slate-500">Qty: {quote.quantity}</p>
                            </div>
                            <Badge className={getQuoteStatusColor(quote.status)}>
                              {quote.status}
                            </Badge>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100">
                <div className="p-4 border-b border-slate-100">
                  <h2 className="text-lg font-semibold text-slate-900">Recent Orders</h2>
                </div>
                <div className="p-4">
                  {customerOrders.length === 0 ? (
                    <p className="text-slate-500 text-center py-4">No orders yet</p>
                  ) : (
                    <div className="space-y-4">
                      {customerOrders.slice(0, 3).map((order) => {
                        const product = products.find(p => p.id === order.productId);
                        return (
                          <div key={order.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                            <div>
                              <p className="font-medium text-slate-900">{product?.name}</p>
                              <p className="text-sm text-slate-500">{formatDate(order.createdAt)}</p>
                            </div>
                            <div className="text-right">
                              <Badge className={getOrderStatusColor(order.status)}>
                                {order.status}
                              </Badge>
                              {order.totalValue && (
                                <p className="text-sm font-medium text-slate-900 mt-1">
                                  {formatCurrency(order.totalValue)}
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Chatbot */}
      <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
