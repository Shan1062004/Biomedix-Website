import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  ShoppingCart, 
  Search,
  Filter,
  Eye,
  Truck,
  Package
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { getOrders, getProducts } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { Link } from 'react-router-dom';
import { formatDate, formatCurrency, getOrderStatusColor, getOrderStatusLabel } from '@/lib/utils';
import type { Order, Product } from '@/types';

export default function CustomerOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    setOrders(getOrders());
    setProducts(getProducts());
  }, []);

  const customerOrders = orders.filter(o => o.customerId === user?.id);

  const filteredOrders = customerOrders.filter(order => {
    const product = products.find(p => p.id === order.productId);
    const matchesSearch = product?.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center gap-4">
          <Link to="/customer/dashboard" className="p-2 hover:bg-slate-100 rounded-lg">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-slate-900">My Orders</h1>
            <p className="text-sm text-slate-500">Track your order status and history</p>
          </div>
        </div>
      </header>

      <main className="p-6">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
        >
          {[
            { label: 'Total Orders', value: customerOrders.length, color: 'blue' },
            { label: 'Processing', value: customerOrders.filter(o => ['placed', 'confirmed', 'processing'].includes(o.status)).length, color: 'yellow' },
            { label: 'Shipped', value: customerOrders.filter(o => o.status === 'shipped').length, color: 'purple' },
            { label: 'Delivered', value: customerOrders.filter(o => o.status === 'delivered').length, color: 'green' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-4 shadow-sm border border-slate-100"
            >
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-40">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="placed">Placed</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="shipped">Shipped</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Orders Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Order ID</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Product</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Quantity</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Total</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Date</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((order) => {
                  const product = products.find((p: Product) => p.id === order.productId);
                  return (
                    <tr key={order.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm text-slate-600">#{order.id.slice(-6).toUpperCase()}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product?.images[0]}
                            alt={product?.name}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <span className="font-medium text-slate-900">{product?.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{order.quantity} units</td>
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {order.totalValue ? formatCurrency(order.totalValue) : 'N/A'}
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={getOrderStatusColor(order.status)}>
                          {getOrderStatusLabel(order.status)}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-sm">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="px-6 py-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredOrders.length === 0 && (
            <div className="text-center py-12">
              <ShoppingCart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-2">No orders yet</h3>
              <p className="text-slate-500 mb-4">Your orders will appear here once you place them</p>
              <Link to="/customer/products">
                <Button className="bg-green-600 hover:bg-green-700">
                  <Package className="w-4 h-4 mr-2" />
                  Browse Products
                </Button>
              </Link>
            </div>
          )}
        </motion.div>
      </main>

      {/* Order Detail Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              {(() => {
                const product = products.find(p => p.id === selectedOrder.productId);
                return (
                  <>
                    {/* Order Status Timeline */}
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        {['placed', 'confirmed', 'processing', 'shipped', 'delivered'].map((status, index, arr) => {
                          const isActive = arr.indexOf(selectedOrder.status) >= index;
                          const isCurrent = selectedOrder.status === status;
                          return (
                            <div key={status} className="flex items-center">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                isActive ? 'bg-green-600 text-white' : 'bg-slate-200 text-slate-400'
                              } ${isCurrent ? 'ring-4 ring-green-100' : ''}`}>
                                {index + 1}
                              </div>
                              {index < arr.length - 1 && (
                                <div className={`w-8 h-0.5 ${
                                  arr.indexOf(selectedOrder.status) > index ? 'bg-green-600' : 'bg-slate-200'
                                }`} />
                              )}
                            </div>
                          );
                        })}
                      </div>
                      <div className="flex justify-between mt-2 text-xs text-slate-500">
                        <span>Placed</span>
                        <span>Confirmed</span>
                        <span>Processing</span>
                        <span>Shipped</span>
                        <span>Delivered</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <img
                        src={product?.images[0]}
                        alt={product?.name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-slate-900">{product?.name}</h3>
                        <p className="text-sm text-slate-500">{product?.brand}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm text-slate-500">Order ID</p>
                        <p className="font-mono text-sm">#{selectedOrder.id.slice(-6).toUpperCase()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Status</p>
                        <Badge className={getOrderStatusColor(selectedOrder.status)}>
                          {getOrderStatusLabel(selectedOrder.status)}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Quantity</p>
                        <p className="font-medium">{selectedOrder.quantity} units</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Total Value</p>
                        <p className="font-medium text-green-600">{selectedOrder.totalValue ? formatCurrency(selectedOrder.totalValue) : 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Ordered On</p>
                        <p className="font-medium">{formatDate(selectedOrder.createdAt)}</p>
                      </div>
                      {selectedOrder.deliveryDate && (
                        <div>
                          <p className="text-sm text-slate-500">Expected Delivery</p>
                          <p className="font-medium">{formatDate(selectedOrder.deliveryDate)}</p>
                        </div>
                      )}
                    </div>

                    {selectedOrder.trackingNumber && (
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Truck className="w-5 h-5 text-blue-600" />
                          <div>
                            <p className="text-sm text-slate-500">Tracking Number</p>
                            <p className="font-mono font-medium text-blue-600">{selectedOrder.trackingNumber}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
