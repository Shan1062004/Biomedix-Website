import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  Plus, 
  Search,
  AlertTriangle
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
import { Textarea } from '@/components/ui/textarea';
import { getProducts, setProducts } from '@/data/store';
import { Link } from 'react-router-dom';
import { generateId } from '@/lib/utils';
import { toast } from 'sonner';
import type { Product, StockStatus } from '@/types';

interface InventoryItem {
  productId: string;
  quantity: number;
  reserved: number;
  reorderLevel: number;
  transactions: {
    id: string;
    type: 'in' | 'out' | 'adjustment';
    quantity: number;
    reason: string;
    date: string;
  }[];
}

export default function AdminInventory() {
  const [products, setProductsState] = useState<Product[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  
  useEffect(() => {
    const prods = getProducts();
    setProductsState(prods);
    setInventory(prods.map(p => ({
      productId: p.id,
      quantity: p.stockQuantity,
      reserved: p.stockStatus === 'in-stock' ? Math.floor(p.stockQuantity * 0.1) : 0,
      reorderLevel: 5,
      transactions: []
    })));
  }, []);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [isAdjustOpen, setIsAdjustOpen] = useState(false);
  const [adjustQuantity, setAdjustQuantity] = useState('');
  const [adjustReason, setAdjustReason] = useState('');
  const [adjustType, setAdjustType] = useState<'in' | 'out'>('in');

  const filteredInventory = inventory.filter(item => {
    const product = products.find(p => p.id === item.productId);
    return product?.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const lowStockItems = inventory.filter(item => {
    const available = item.quantity - item.reserved;
    return available <= item.reorderLevel;
  });

  const handleAdjust = () => {
    if (!selectedItem || !adjustQuantity) return;
    
    const qty = parseInt(adjustQuantity);
    const updated = inventory.map(item => {
      if (item.productId === selectedItem.productId) {
        const newQuantity = adjustType === 'in' 
          ? item.quantity + qty 
          : Math.max(0, item.quantity - qty);
        
        return {
          ...item,
          quantity: newQuantity,
          transactions: [
            {
              id: generateId(),
              type: adjustType,
              quantity: qty,
              reason: adjustReason,
              date: new Date().toISOString()
            },
            ...item.transactions
          ]
        };
      }
      return item;
    });
    
    setInventory(updated);
    
    // Update product stock in store
    const updatedProducts = products.map(p => {
      const item = updated.find(i => i.productId === p.id);
      if (item) {
        const newStockStatus: StockStatus = item.quantity === 0 ? 'out-of-stock' : 
                      item.quantity <= item.reorderLevel ? 'low-stock' : 'in-stock';
        return {
          ...p,
          stockQuantity: item.quantity,
          stockStatus: newStockStatus
        };
      }
      return p;
    });
    setProducts(updatedProducts);
    setProductsState(updatedProducts);
    
    setIsAdjustOpen(false);
    toast.success(`Stock ${adjustType === 'in' ? 'added' : 'removed'} successfully`);
    resetForm();
  };

  const openAdjust = (item: InventoryItem) => {
    setSelectedItem(item);
    setIsAdjustOpen(true);
  };

  const resetForm = () => {
    setAdjustQuantity('');
    setAdjustReason('');
    setAdjustType('in');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/admin/dashboard" className="p-2 hover:bg-slate-100 rounded-lg">
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Inventory Management</h1>
              <p className="text-sm text-slate-500">Track and manage product stock levels</p>
            </div>
          </div>
        </div>
      </header>

      <main className="p-6">
        {lowStockItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6"
          >
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <div>
                <p className="font-medium text-amber-900">Low Stock Alert</p>
                <p className="text-sm text-amber-700">{lowStockItems.length} product(s) are at or below reorder level</p>
              </div>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
        >
          {[
            { label: 'Total SKUs', value: inventory.length, color: 'blue' },
            { label: 'In Stock', value: inventory.filter(i => i.quantity > i.reorderLevel).length, color: 'green' },
            { label: 'Low Stock', value: lowStockItems.length, color: 'orange' },
            { label: 'Out of Stock', value: inventory.filter(i => i.quantity === 0).length, color: 'red' },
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
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Search inventory..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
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
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Product</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Total Stock</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Reserved</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Available</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredInventory.map((item) => {
                  const product = products.find(p => p.id === item.productId);
                  const available = item.quantity - item.reserved;
                  const isLow = available <= item.reorderLevel;
                  
                  return (
                    <tr key={item.productId} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={product?.images[0]} alt={product?.name} className="w-12 h-12 rounded-lg object-cover" />
                          <div>
                            <p className="font-medium text-slate-900">{product?.name}</p>
                            <p className="text-sm text-slate-500">{product?.brand}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-medium">{item.quantity}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-slate-600">{item.reserved}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`font-medium ${isLow ? 'text-amber-600' : 'text-green-600'}`}>
                          {available}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={isLow ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}>
                          {isLow ? 'Low Stock' : 'OK'}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" onClick={() => openAdjust(item)}>
                            <Plus className="w-4 h-4 mr-1" />
                            Adjust
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </main>

      <Dialog open={isAdjustOpen} onOpenChange={setIsAdjustOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Adjust Stock</DialogTitle>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4">
              {(() => {
                const product = products.find(p => p.id === selectedItem.productId);
                return (
                  <>
                    <div className="flex items-center gap-4">
                      <img src={product?.images[0]} alt={product?.name} className="w-16 h-16 rounded-lg object-cover" />
                      <div>
                        <h3 className="font-semibold text-slate-900">{product?.name}</h3>
                        <p className="text-sm text-slate-500">Current: {selectedItem.quantity} units</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Adjustment Type</Label>
                      <Select value={adjustType} onValueChange={(v) => setAdjustType(v as 'in' | 'out')}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="in">Stock In (Add)</SelectItem>
                          <SelectItem value="out">Stock Out (Remove)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Quantity</Label>
                      <Input 
                        type="number" 
                        placeholder="Enter quantity"
                        value={adjustQuantity}
                        onChange={(e) => setAdjustQuantity(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Reason</Label>
                      <Textarea 
                        placeholder="Enter reason for adjustment..."
                        value={adjustReason}
                        onChange={(e) => setAdjustReason(e.target.value)}
                        rows={2}
                      />
                    </div>

                    <div className="flex gap-4">
                      <Button onClick={handleAdjust} className="flex-1 bg-blue-600 hover:bg-blue-700">
                        Confirm Adjustment
                      </Button>
                      <Button variant="outline" onClick={() => setIsAdjustOpen(false)}>
                        Cancel
                      </Button>
                    </div>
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
