import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, MessageCircle, CheckCircle, Shield, Truck, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getProducts } from '@/data/store';
import { Link, useParams } from 'react-router-dom';
import { getStockStatusColor, getStockStatusLabel } from '@/lib/utils';
import type { Product } from '@/types';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [product, setProduct] = useState<Product | null>(null);
  
  useEffect(() => {
    const products = getProducts();
    const found = products.find(p => p.id === id);
    setProduct(found || products[0]);
  }, [id]);
  
  if (!product) return null;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link to="/products" className="p-2 hover:bg-slate-100 rounded-lg">
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Product Details</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 mb-4">
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      selectedImage === idx ? 'border-green-600' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Badge className={getStockStatusColor(product.stockStatus)}>
                {getStockStatusLabel(product.stockStatus)}
              </Badge>
              {product.isFeatured && (
                <Badge className="bg-blue-100 text-blue-700">Featured</Badge>
              )}
            </div>

            <h1 className="text-3xl font-bold text-slate-900 mb-2">{product.name}</h1>
            <p className="text-slate-500 mb-4">{product.brand} • {product.model}</p>
            
            <p className="text-slate-600 mb-6">{product.description}</p>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Shield className="w-5 h-5 text-green-600" />
                ISO Certified
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Truck className="w-5 h-5 text-green-600" />
                Free Delivery
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Award className="w-5 h-5 text-green-600" />
                Warranty Included
              </div>
            </div>

            <Link to="/auth">
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-green-600 hover:bg-green-700"
                disabled={product.stockStatus === 'out-of-stock'}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Get Quote
              </Button>
            </Link>

            <Tabs className="mt-8">
              <TabsList>
                <TabsTrigger value="specs">Specifications</TabsTrigger>
                <TabsTrigger value="features">Features</TabsTrigger>
                <TabsTrigger value="certifications">Certifications</TabsTrigger>
              </TabsList>
              
              <TabsContent value="specs" className="mt-4">
                <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                  <table className="w-full">
                    <tbody>
                      {product.specifications.map((spec) => (
                        <tr key={spec.label} className="border-b last:border-0">
                          <td className="py-3 text-slate-500">{spec.label}</td>
                          <td className="py-3 text-slate-900 font-medium text-right">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>
              
              <TabsContent value="features" className="mt-4">
                <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                  <ul className="space-y-3">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TabsContent>
              
              <TabsContent value="certifications" className="mt-4">
                <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                  <div className="flex flex-wrap gap-2">
                    {product.certifications.map((cert) => (
                      <Badge key={cert} variant="outline" className="px-4 py-2">
                        {cert}
                      </Badge>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
