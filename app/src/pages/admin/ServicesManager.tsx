import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const mockServices = [
  {
    _id: '1',
    title: 'Installation & Setup',
    description: 'Professional installation and configuration of all medical equipment.',
    icon: 'settings',
    category: 'installation',
    isActive: true,
    isFeatured: true,
    order: 1
  },
  {
    _id: '2',
    title: 'Maintenance & Repair',
    description: 'Comprehensive AMC packages and on-demand repair services.',
    icon: 'wrench',
    category: 'maintenance',
    isActive: true,
    isFeatured: true,
    order: 2
  },
  {
    _id: '3',
    title: 'Training & Support',
    description: 'Hands-on training for your staff to ensure optimal utilization.',
    icon: 'graduation-cap',
    category: 'training',
    isActive: true,
    isFeatured: false,
    order: 3
  },
  {
    _id: '4',
    title: 'Calibration & Validation',
    description: 'Regular calibration services to maintain accuracy and compliance.',
    icon: 'clipboard-check',
    category: 'calibration',
    isActive: true,
    isFeatured: false,
    order: 4
  }
];

export default function ServicesManager() {
  const [services, setServices] = useState(mockServices);
  const [editingService, setEditingService] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingService._id) {
      setServices(services.map(s => s._id === editingService._id ? editingService : s));
    } else {
      setServices([...services, { ...editingService, _id: Date.now().toString(), order: services.length + 1 }]);
    }
    setIsDialogOpen(false);
    setEditingService(null);
  };

  const handleDelete = (id: string) => {
    setServices(services.filter(s => s._id !== id));
  };

  const moveService = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === services.length - 1) return;
    
    const newServices = [...services];
    const swapIndex = direction === 'up' ? index - 1 : index + 1;
    [newServices[index], newServices[swapIndex]] = [newServices[swapIndex], newServices[index]];
    setServices(newServices.map((s, i) => ({ ...s, order: i + 1 })));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Services</h1>
          <p className="text-slate-500">Manage your service offerings</p>
        </div>
        <Button 
          onClick={() => {
            setEditingService({ title: '', description: '', icon: 'settings', category: 'installation', isActive: true, isFeatured: false });
            setIsDialogOpen(true);
          }}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Service
        </Button>
      </div>

      {/* Services List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Order</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Service</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Category</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {services.map((service, index) => (
                <tr key={service._id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => moveService(index, 'up')}
                        className="p-1 hover:bg-slate-200 rounded"
                        disabled={index === 0}
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => moveService(index, 'down')}
                        className="p-1 hover:bg-slate-200 rounded"
                        disabled={index === services.length - 1}
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                      <span className="ml-2 text-slate-500">{service.order}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-slate-900">{service.title}</p>
                      <p className="text-sm text-slate-500 line-clamp-1">{service.description}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="capitalize text-slate-600">{service.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${service.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {service.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setEditingService(service);
                          setIsDialogOpen(true);
                        }}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-red-600"
                        onClick={() => handleDelete(service._id)}
                      >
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

      {/* Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingService?._id ? 'Edit Service' : 'Add Service'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4 mt-4">
            <div>
              <Label>Title</Label>
              <Input
                value={editingService?.title || ''}
                onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                required
              />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                value={editingService?.description || ''}
                onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                required
              />
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Switch
                  checked={editingService?.isActive}
                  onCheckedChange={(checked) => setEditingService({ ...editingService, isActive: checked })}
                />
                <Label>Active</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={editingService?.isFeatured}
                  onCheckedChange={(checked) => setEditingService({ ...editingService, isFeatured: checked })}
                />
                <Label>Featured</Label>
              </div>
            </div>
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
              Save Service
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
