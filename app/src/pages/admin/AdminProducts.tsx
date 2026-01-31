import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2,
  X,
  Check,
  Star,
  Upload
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
  DialogDescription,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Link } from 'react-router-dom';
import { getProducts, setProducts, addImage } from '@/data/store';
import { getStockStatusColor, getStockStatusLabel, generateId } from '@/lib/utils';
import { toast } from 'sonner';
import type { Product } from '@/types';
import { initializeStore } from '@/data/store';

const categories = [
  { value: 'diagnostic-equipment', label: 'Diagnostic Equipment' },
  { value: 'surgical-instruments', label: 'Surgical Instruments' },
  { value: 'patient-monitoring', label: 'Patient Monitoring' },
  { value: 'imaging-systems', label: 'Imaging Systems' },
  { value: 'laboratory-equipment', label: 'Laboratory Equipment' },
  { value: 'hospital-furniture', label: 'Hospital Furniture' },
  { value: 'disposables', label: 'Disposables' },
  { value: 'icu-equipment', label: 'ICU Equipment' },
];

const certificationsList = [
  'ISO 13485',
  'CE Marked',
  'FDA Approved',
  'WHO-GMP',
  'BIS Certified',
  'NABL Accredited'
];

export default function AdminProducts() {
  // Initialize store on mount
  useEffect(() => {
    initializeStore();
  }, []);

  const [products, setProductsState] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load products from store
  useEffect(() => {
    setProductsState(getProducts());
  }, []);

  // Form states
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    description: '',
    shortDescription: '',
    category: 'diagnostic-equipment',
    brand: '',
    model: '',
    stockStatus: 'in-stock',
    stockQuantity: 0,
    unit: 'unit',
    priceOnRequest: true,
    isActive: true,
    isFeatured: false,
    images: [],
    specifications: [],
    features: [],
    certifications: [],
  });

  // Dynamic field states
  const [newSpec, setNewSpec] = useState({ label: '', value: '' });
  const [newFeature, setNewFeature] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    const matchesStock = stockFilter === 'all' || product.stockStatus === stockFilter;
    return matchesSearch && matchesCategory && matchesStock;
  });

  const handleAdd = () => {
    if (!formData.name || !formData.brand) {
      toast.error('Please fill in required fields');
      return;
    }
    
    const newProduct: Product = {
      ...formData,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as Product;
    
    const updated = [...products, newProduct];
    setProducts(updated);
    setProductsState(updated);
    setIsAddDialogOpen(false);
    toast.success('Product added successfully');
    resetForm();
  };

  const handleEdit = () => {
    if (!selectedProduct) return;
    
    const updated = products.map(p => 
      p.id === selectedProduct.id 
        ? { ...p, ...formData, updatedAt: new Date().toISOString() }
        : p
    );
    
    setProducts(updated);
    setProductsState(updated);
    setIsEditDialogOpen(false);
    toast.success('Product updated successfully');
  };

  const handleDelete = () => {
    if (!selectedProduct) return;
    
    const updated = products.filter(p => p.id !== selectedProduct.id);
    setProducts(updated);
    setProductsState(updated);
    setIsDeleteDialogOpen(false);
    toast.success('Product deleted successfully');
  };

  const openEdit = (product: Product) => {
    setSelectedProduct(product);
    setFormData(product);
    setIsEditDialogOpen(true);
  };

  const openDelete = (product: Product) => {
    setSelectedProduct(product);
    setIsDeleteDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      shortDescription: '',
      category: 'diagnostic-equipment',
      brand: '',
      model: '',
      stockStatus: 'in-stock',
      stockQuantity: 0,
      unit: 'unit',
      priceOnRequest: true,
      isActive: true,
      isFeatured: false,
      images: [],
      specifications: [],
      features: [],
      certifications: [],
    });
    setNewSpec({ label: '', value: '' });
    setNewFeature('');
    setNewImageUrl('');
  };

  // Handle file upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size should be less than 5MB');
      return;
    }

    setIsUploading(true);

    try {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        const imageId = generateId();
        addImage(imageId, base64);
        
        // Add to product images
        setFormData({
          ...formData,
          images: [...(formData.images || []), base64]
        });
        
        toast.success('Image uploaded successfully');
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      toast.error('Failed to upload image');
      setIsUploading(false);
    }
  };

  // Specification handlers
  const addSpecification = () => {
    if (!newSpec.label || !newSpec.value) return;
    setFormData({
      ...formData,
      specifications: [...(formData.specifications || []), { ...newSpec }]
    });
    setNewSpec({ label: '', value: '' });
  };

  const removeSpecification = (index: number) => {
    setFormData({
      ...formData,
      specifications: formData.specifications?.filter((_, i) => i !== index) || []
    });
  };

  // Feature handlers
  const addFeature = () => {
    if (!newFeature.trim()) return;
    setFormData({
      ...formData,
      features: [...(formData.features || []), newFeature.trim()]
    });
    setNewFeature('');
  };

  const removeFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features?.filter((_, i) => i !== index) || []
    });
  };

  // Image handlers
  const addImageUrl = () => {
    if (!newImageUrl.trim()) return;
    setFormData({
      ...formData,
      images: [...(formData.images || []), newImageUrl.trim()]
    });
    setNewImageUrl('');
  };

  const removeImage = (index: number) => {
    setFormData({
      ...formData,
      images: formData.images?.filter((_, i) => i !== index) || []
    });
  };

  // Certification handlers
  const toggleCertification = (cert: string) => {
    const current = formData.certifications || [];
    if (current.includes(cert)) {
      setFormData({
        ...formData,
        certifications: current.filter(c => c !== cert)
      });
    } else {
      setFormData({
        ...formData,
        certifications: [...current, cert]
      });
    }
  };

  const ProductForm = ({ isEdit = false }: { isEdit?: boolean }) => (
    <div className="space-y-6">
      {/* Basic Info */}
      <div className="space-y-4">
        <h4 className="font-semibold text-slate-900 border-b pb-2">Basic Information</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Product Name *</Label>
            <Input 
              value={formData.name} 
              onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
              placeholder="e.g., Digital X-Ray System"
            />
          </div>
          <div className="space-y-2">
            <Label>Category</Label>
            <Select 
              value={formData.category} 
              onValueChange={(v) => setFormData({ ...formData, category: v as any })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => (
                  <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Brand *</Label>
            <Input 
              value={formData.brand} 
              onChange={(e) => setFormData({ ...formData, brand: e.target.value })} 
              placeholder="e.g., MedTech Pro"
            />
          </div>
          <div className="space-y-2">
            <Label>Model</Label>
            <Input 
              value={formData.model} 
              onChange={(e) => setFormData({ ...formData, model: e.target.value })} 
              placeholder="e.g., DX-5000"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Short Description</Label>
          <Input 
            value={formData.shortDescription} 
            onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })} 
            placeholder="Brief description for product cards"
          />
        </div>
        <div className="space-y-2">
          <Label>Full Description</Label>
          <Textarea 
            value={formData.description} 
            onChange={(e) => setFormData({ ...formData, description: e.target.value })} 
            placeholder="Detailed product description"
            rows={3}
          />
        </div>
      </div>

      {/* Stock Info */}
      <div className="space-y-4">
        <h4 className="font-semibold text-slate-900 border-b pb-2">Stock Information</h4>
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Stock Status</Label>
            <Select 
              value={formData.stockStatus} 
              onValueChange={(v) => setFormData({ ...formData, stockStatus: v as any })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="in-stock">In Stock</SelectItem>
                <SelectItem value="low-stock">Low Stock</SelectItem>
                <SelectItem value="out-of-stock">Out of Stock</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Stock Quantity</Label>
            <Input 
              type="number"
              value={formData.stockQuantity} 
              onChange={(e) => setFormData({ ...formData, stockQuantity: parseInt(e.target.value) || 0 })} 
            />
          </div>
          <div className="space-y-2">
            <Label>Unit</Label>
            <Input 
              value={formData.unit} 
              onChange={(e) => setFormData({ ...formData, unit: e.target.value })} 
              placeholder="e.g., unit, piece, set"
            />
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="space-y-4">
        <h4 className="font-semibold text-slate-900 border-b pb-2">Product Images</h4>
        
        {/* File Upload */}
        <div className="flex items-center gap-4">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/*"
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
          >
            <Upload className="w-4 h-4 mr-2" />
            {isUploading ? 'Uploading...' : 'Upload Image'}
          </Button>
          <span className="text-sm text-slate-500">or</span>
          <div className="flex-1 flex gap-2">
            <Input 
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              placeholder="Enter image URL"
            />
            <Button type="button" onClick={addImageUrl} variant="outline">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        {/* Image Preview */}
        <div className="flex flex-wrap gap-2">
          {formData.images?.map((img, idx) => (
            <div key={idx} className="relative group">
              <img src={img} alt="" className="w-20 h-20 object-cover rounded-lg border" />
              <button
                onClick={() => removeImage(idx)}
                className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Specifications */}
      <div className="space-y-4">
        <h4 className="font-semibold text-slate-900 border-b pb-2">Specifications</h4>
        <div className="flex gap-2">
          <Input 
            value={newSpec.label}
            onChange={(e) => setNewSpec({ ...newSpec, label: e.target.value })}
            placeholder="Label (e.g., Resolution)"
            className="flex-1"
          />
          <Input 
            value={newSpec.value}
            onChange={(e) => setNewSpec({ ...newSpec, value: e.target.value })}
            placeholder="Value (e.g., 4096 x 4096)"
            className="flex-1"
          />
          <Button type="button" onClick={addSpecification} variant="outline">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        <div className="space-y-2">
          {formData.specifications?.map((spec, idx) => (
            <div key={idx} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
              <span className="text-sm"><strong>{spec.label}:</strong> {spec.value}</span>
              <button onClick={() => removeSpecification(idx)} className="text-red-500 hover:text-red-700">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="space-y-4">
        <h4 className="font-semibold text-slate-900 border-b pb-2">Features</h4>
        <div className="flex gap-2">
          <Input 
            value={newFeature}
            onChange={(e) => setNewFeature(e.target.value)}
            placeholder="Add a feature"
          />
          <Button type="button" onClick={addFeature} variant="outline">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.features?.map((feature, idx) => (
            <Badge key={idx} variant="secondary" className="flex items-center gap-1">
              {feature}
              <button onClick={() => removeFeature(idx)} className="ml-1 hover:text-red-500">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div className="space-y-4">
        <h4 className="font-semibold text-slate-900 border-b pb-2">Certifications</h4>
        <div className="flex flex-wrap gap-2">
          {certificationsList.map((cert) => (
            <button
              key={cert}
              onClick={() => toggleCertification(cert)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                formData.certifications?.includes(cert)
                  ? 'bg-green-100 text-green-700 border border-green-300'
                  : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
              }`}
            >
              {formData.certifications?.includes(cert) && <Check className="w-3 h-3 inline mr-1" />}
              {cert}
            </button>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div className="space-y-4">
        <h4 className="font-semibold text-slate-900 border-b pb-2">Settings</h4>
        <div className="flex flex-wrap gap-6">
          <div className="flex items-center gap-3">
            <Switch 
              checked={formData.isActive}
              onCheckedChange={(v) => setFormData({ ...formData, isActive: v })}
            />
            <Label>Active</Label>
          </div>
          <div className="flex items-center gap-3">
            <Switch 
              checked={formData.isFeatured}
              onCheckedChange={(v) => setFormData({ ...formData, isFeatured: v })}
            />
            <Label className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500" />
              Featured
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <Switch 
              checked={formData.priceOnRequest}
              onCheckedChange={(v) => setFormData({ ...formData, priceOnRequest: v })}
            />
            <Label>Price on Request</Label>
          </div>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <Button 
          onClick={isEdit ? handleEdit : handleAdd} 
          className="bg-blue-600 hover:bg-blue-700"
        >
          {isEdit ? 'Save Changes' : 'Add Product'}
        </Button>
        <Button 
          variant="outline" 
          onClick={() => isEdit ? setIsEditDialogOpen(false) : setIsAddDialogOpen(false)}
        >
          Cancel
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/admin/dashboard" className="p-2 hover:bg-slate-100 rounded-lg">
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Products</h1>
              <p className="text-sm text-slate-500">Manage your product catalog</p>
            </div>
          </div>
          <Button onClick={() => setIsAddDialogOpen(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>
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
            { label: 'Total Products', value: products.length, color: 'blue' },
            { label: 'Active', value: products.filter(p => p.isActive).length, color: 'green' },
            { label: 'Featured', value: products.filter(p => p.isFeatured).length, color: 'purple' },
            { label: 'Low Stock', value: products.filter(p => p.stockStatus === 'low-stock').length, color: 'orange' },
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
                <SelectItem value="all">All Categories</SelectItem>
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
        </div>

        {/* Products Table */}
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
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Category</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Brand</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Stock</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.images[0] || '/logo.jpg'}
                          alt={product.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium text-slate-900">{product.name}</p>
                          {product.isFeatured && <Badge className="bg-blue-100 text-blue-700 text-xs">Featured</Badge>}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="capitalize text-slate-600">{product.category.replace('-', ' ')}</span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{product.brand}</td>
                    <td className="px-6 py-4">
                      <Badge className={getStockStatusColor(product.stockStatus)}>
                        {getStockStatusLabel(product.stockStatus)}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        product.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {product.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" onClick={() => openEdit(product)}>
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600" onClick={() => openDelete(product)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </main>

      {/* Add Product Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
            <DialogDescription>Fill in all the details to add a new product to the catalog.</DialogDescription>
          </DialogHeader>
          <ProductForm />
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          <ProductForm isEdit />
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Product</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete &quot;{selectedProduct?.name}&quot;? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-4 mt-4">
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete} className="flex-1">
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
