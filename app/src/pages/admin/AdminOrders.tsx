import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  Search,
  Filter,
  Eye,
  Truck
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
import { Label } from '@/components/ui/label';
import { getOrders, setOrders, getProducts, getCustomers } from '@/data/store';
import { Link } from 'react-router-dom';
import { formatDate, formatCurrency, getOrderStatusColor, getOrderStatusLabel } from '@/lib/utils';
import { toast } from 'sonner';
import type { Order } from '@/types';

export default function AdminOrders() {
  const [orders, setOrdersState] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState('');

  useEffect(() => {
    setOrdersState(getOrders());
  }, []);

  const filteredOrders = orders.filter(order => {
    const products = getProducts();
    const customers = getCustomers();
    const product = products.find(p => p.id === order.productId);
    const customer = customers.find(c => c.id === order.customerId);
    const matchesSearch = 
      product?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleUpdateStatus = (newStatus: string) => {
    if (!selectedOrder) return;
    
    const updated = orders.map(o => 
      o.id === selectedOrder.id 
        ? { 
            ...o, 
            status: newStatus as any,
            trackingNumber: trackingNumber || o.trackingNumber,
            updatedAt: new Date().toISOString()
          }
        : o
    );
    
    setOrders(updated);
    setOrdersState(updated);
    toast.success(`Order status updated to ${newStatus}`);
    setSelectedOrder(null);
    setIsDetailOpen(false);
    setTrackingNumber('');
  };

  const openDetail = (order: Order) => {
    setSelectedOrder(order);
    setTrackingNumber(order.trackingNumber || '');
    setIsDetailOpen(true);
  };

  const statusFlow = ['placed', 'confirmed', 'processing', 'shipped', 'delivered'];

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center gap-4">
          <Link to="/admin/dashboard" className="p-2 hover:bg-slate-100 rounded-lg">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Orders</h1>
            <p className="text-sm text-slate-500">Manage customer orders</p>
          </div>
        </div>
      </header>

      <main className="p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6"
        >
          {[
            { label: 'Total Orders', value: orders.length, color: 'blue' },
            { label: 'Placed', value: orders.filter(o => o.status === 'placed').length, color: 'slate' },
            { label: 'Processing', value: orders.filter(o => ['confirmed', 'processing'].includes(o.status)).length, color: 'yellow' },
            { label: 'Shipped', value: orders.filter(o => o.status === 'shipped').length, color: 'purple' },
            { label: 'Delivered', value: orders.filter(o => o.status === 'delivered').length, color: 'green' },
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
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Customer</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Product</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Total</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Date</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((order) => {
                  const products = getProducts();
                  const customers = getCustomers();
                  const product = products.find(p => p.id === order.productId);
                  const customer = customers.find(c => c.id === order.customerId);
                  return (
                    <tr key={order.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm text-slate-600">#{order.id.slice(-6).toUpperCase()}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-slate-900">{customer?.name}</p>
                          <p className="text-sm text-slate-500">{customer?.company}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={product?.images[0]} alt={product?.name} className="w-10 h-10 rounded-lg object-cover" />
                          <span className="font-medium text-slate-900">{product?.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {order.totalValue ? formatCurrency(order.totalValue) : 'N/A'}
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={getOrderStatusColor(order.status)}>
                          {getOrderStatusLabel(order.status)}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-sm">{formatDate(order.createdAt)}</td>
                      <td className="px-6 py-4">
                        <Button variant="ghost" size="sm" onClick={() => openDetail(order)}>
                          <Eye className="w-4 h-4 mr-2" />
                          Manage
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </main>

      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              {(() => {
                const products = getProducts();
                const customers = getCustomers();
                const product = products.find(p => p.id === selectedOrder.productId);
                const customer = customers.find(c => c.id === selectedOrder.customerId);
                const currentStatusIndex = statusFlow.indexOf(selectedOrder.status);
                
                return (
                  <>
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        {statusFlow.map((status, index) => (
                          <div key={status} className="flex items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                              index <= currentStatusIndex 
                                ? 'bg-green-600 text-white' 
                                : 'bg-slate-200 text-slate-400'
                            }`}>
                              {index + 1}
                            </div>
                            {index < statusFlow.length - 1 && (
                              <div className={`w-6 h-0.5 ${
                                index < currentStatusIndex ? 'bg-green-600' : 'bg-slate-200'
                              }`} />
                            )}
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between text-xs text-slate-500">
                        <span>Placed</span>
                        <span>Confirmed</span>
                        <span>Processing</span>
                        <span>Shipped</span>
                        <span>Delivered</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <img src={product?.images[0]} alt={product?.name} className="w-20 h-20 rounded-lg object-cover" />
                      <div>
                        <h3 className="font-semibold text-slate-900">{product?.name}</h3>
                        <p className="text-sm text-slate-500">{product?.brand}</p>
                        <p className="text-sm font-medium text-green-600 mt-1">
                          {selectedOrder.totalValue ? formatCurrency(selectedOrder.totalValue) : 'N/A'}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-lg space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-500">Customer</span>
                        <span className="font-medium">{customer?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-500">Company</span>
                        <span className="font-medium">{customer?.company}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-500">Quantity</span>
                        <span className="font-medium">{selectedOrder.quantity} units</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-500">Ordered On</span>
                        <span className="font-medium">{formatDate(selectedOrder.createdAt)}</span>
                      </div>
                    </div>

                    {selectedOrder.status === 'shipped' && selectedOrder.trackingNumber && (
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

                    {selectedOrder.status !== 'delivered' && selectedOrder.status !== 'cancelled' && (
                      <>
                        {selectedOrder.status === 'processing' && (
                          <div className="space-y-2">
                            <Label>Tracking Number</Label>
                            <Input 
                              placeholder="Enter tracking number"
                              value={trackingNumber}
                              onChange={(e) => setTrackingNumber(e.target.value)}
                            />
                          </div>
                        )}
                        
                        <div className="space-y-2">
                          <Label>Update Status</Label>
                          <div className="flex flex-wrap gap-2">
                            {statusFlow
                              .filter((_, idx) => idx > currentStatusIndex)
                              .map(status => (
                                <Button
                                  key={status}
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleUpdateStatus(status)}
                                >
                                  Mark as {status}
                                </Button>
                              ))}
                          </div>
                        </div>
                      </>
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
