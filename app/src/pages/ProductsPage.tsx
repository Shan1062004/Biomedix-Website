import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ChevronLeft, MessageCircle } from 'lucide-react';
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
import { getProducts } from '@/data/store';
import { Link } from 'react-router-dom';
import { getStockStatusColor, getStockStatusLabel } from '@/lib/utils';
import type { Product } from '@/types';

const categories = [
  { value: 'all', label: 'All Categories' },
  { value: 'diagnostic-equipment', label: 'Diagnostic Equipment' },
  { value: 'surgical-instruments', label: 'Surgical Instruments' },
  { value: 'patient-monitoring', label: 'Patient Monitoring' },
  { value: 'imaging-systems', label: 'Imaging Systems' },
  { value: 'laboratory-equipment', label: 'Laboratory Equipment' },
  { value: 'hospital-furniture', label: 'Hospital Furniture' },
  { value: 'disposables', label: 'Disposables' },
  { value: 'icu-equipment', label: 'ICU Equipment' },
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    const matchesStock = stockFilter === 'all' || product.stockStatus === stockFilter;
    return matchesSearch && matchesCategory && matchesStock && product.isActive;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link to="/" className="p-2 hover:bg-slate-100 rounded-lg">
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Our Products</h1>
              <p className="text-sm text-slate-500">Browse our complete medical equipment catalog</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => (
                  <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={stockFilter} onValueChange={setStockFilter}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Stock Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="in-stock">In Stock</SelectItem>
                <SelectItem value="low-stock">Low Stock</SelectItem>
                <SelectItem value="out-of-stock">Out of Stock</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg transition-shadow"
            >
              <div className="relative">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 right-3">
                  <Badge className={getStockStatusColor(product.stockStatus)}>
                    {getStockStatusLabel(product.stockStatus)}
                  </Badge>
                </div>
                {product.isFeatured && (
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-blue-100 text-blue-700">Featured</Badge>
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <span className="text-xs text-slate-500 uppercase tracking-wide">
                  {product.category.replace('-', ' ')}
                </span>
                <h3 className="font-semibold text-slate-900 mt-2 mb-2">{product.name}</h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-2">{product.shortDescription}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-slate-600">{product.brand}</span>
                  <span className="text-sm font-medium text-slate-900">{product.model}</span>
                </div>

                <Link to="/auth">
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-700"
                    disabled={product.stockStatus === 'out-of-stock'}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Get Quote
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500">No products found matching your criteria</p>
          </div>
        )}
      </main>
    </div>
  );
}
