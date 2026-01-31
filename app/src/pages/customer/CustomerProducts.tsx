import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  MessageCircle, 
  ChevronLeft,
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
import { getProducts } from '@/data/store';
import { getStockStatusColor, getStockStatusLabel } from '@/lib/utils';
import { Link } from 'react-router-dom';
import Chatbot from '@/components/Chatbot';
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

export default function CustomerProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    const matchesStock = stockFilter === 'all' || product.stockStatus === stockFilter;
    return matchesSearch && matchesCategory && matchesStock && product.isActive;
  });

  const handleGetQuote = (productId: string) => {
    setSelectedProduct(productId);
    setIsChatOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center gap-4">
          <Link to="/customer/dashboard" className="p-2 hover:bg-slate-100 rounded-lg">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Products</h1>
            <p className="text-sm text-slate-500">Browse our medical equipment catalog</p>
          </div>
        </div>
      </header>

      <main className="p-6">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 mb-6"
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
                <Package className="w-4 h-4 mr-2" />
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="relative">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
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
              
              <div className="p-4">
                <div className="mb-2">
                  <span className="text-xs text-slate-500 uppercase tracking-wide">
                    {product.category.replace('-', ' ')}
                  </span>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2 line-clamp-1">{product.name}</h3>
                <p className="text-sm text-slate-500 mb-3 line-clamp-2">{product.shortDescription}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-slate-600">{product.brand}</span>
                  <span className="text-sm font-medium text-slate-900">{product.model}</span>
                </div>

                <Button
                  onClick={() => handleGetQuote(product.id)}
                  className="w-full bg-green-600 hover:bg-green-700"
                  disabled={product.stockStatus === 'out-of-stock'}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Get Quote
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No products found</h3>
            <p className="text-slate-500">Try adjusting your search or filters</p>
          </div>
        )}
      </main>

      {/* Chatbot */}
      <Chatbot 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        productId={selectedProduct || undefined}
      />
    </div>
  );
}
