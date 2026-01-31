import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  CheckCircle, 
  XCircle, 
  Search,
  Filter,
  Eye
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
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { getQuotes, setQuotes, getProducts, getCustomers } from '@/data/store';
import { Link } from 'react-router-dom';
import { formatDate, formatCurrency, getQuoteStatusColor, getQuoteStatusLabel } from '@/lib/utils';
import { toast } from 'sonner';
import type { Quote } from '@/types';

export default function AdminQuotes() {
  const [quotes, setQuotesState] = useState<Quote[]>([]);
  
  useEffect(() => {
    setQuotesState(getQuotes());
  }, []);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');
  const [estimatedValue, setEstimatedValue] = useState('');

  const filteredQuotes = quotes.filter(quote => {
    const products = getProducts();
    const customers = getCustomers();
    const product = products.find(p => p.id === quote.productId);
    const customer = customers.find(c => c.id === quote.customerId);
    const matchesSearch = 
      product?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer?.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || quote.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleApprove = () => {
    if (!selectedQuote) return;
    
    const updated = quotes.map(q => 
      q.id === selectedQuote.id 
        ? { 
            ...q, 
            status: 'approved' as const, 
            adminNotes,
            estimatedValue: parseFloat(estimatedValue) || undefined,
            updatedAt: new Date().toISOString()
          }
        : q
    );
    
    setQuotes(updated);
    setQuotesState(updated);
    setIsDetailOpen(false);
    toast.success('Quote approved successfully');
    resetForm();
  };

  const handleReject = () => {
    if (!selectedQuote) return;
    
    const updated = quotes.map(q => 
      q.id === selectedQuote.id 
        ? { 
            ...q, 
            status: 'rejected' as const, 
            adminNotes,
            updatedAt: new Date().toISOString()
          }
        : q
    );
    
    setQuotes(updated);
    setQuotesState(updated);
    setIsDetailOpen(false);
    toast.success('Quote rejected');
    resetForm();
  };

  const openDetail = (quote: Quote) => {
    setSelectedQuote(quote);
    setAdminNotes(quote.adminNotes || '');
    setEstimatedValue(quote.estimatedValue?.toString() || '');
    setIsDetailOpen(true);
  };

  const resetForm = () => {
    setAdminNotes('');
    setEstimatedValue('');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center gap-4">
          <Link to="/admin/dashboard" className="p-2 hover:bg-slate-100 rounded-lg">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Quote Requests</h1>
            <p className="text-sm text-slate-500">Review and manage customer quote requests</p>
          </div>
        </div>
      </header>

      <main className="p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
        >
          {[
            { label: 'Total Quotes', value: quotes.length, color: 'blue' },
            { label: 'Pending', value: quotes.filter(q => q.status === 'pending').length, color: 'yellow' },
            { label: 'Approved', value: quotes.filter(q => q.status === 'approved').length, color: 'green' },
            { label: 'Rejected', value: quotes.filter(q => q.status === 'rejected').length, color: 'red' },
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
                placeholder="Search quotes..."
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
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="converted">Converted</SelectItem>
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
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Quote ID</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Customer</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Product</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Qty</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Date</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredQuotes.map((quote) => {
                  const products = getProducts();
                  const customers = getCustomers();
                  const product = products.find(p => p.id === quote.productId);
                  const customer = customers.find(c => c.id === quote.customerId);
                  return (
                    <tr key={quote.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm text-slate-600">#{quote.id.slice(-6).toUpperCase()}</span>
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
                      <td className="px-6 py-4 text-slate-600">{quote.quantity}</td>
                      <td className="px-6 py-4">
                        <Badge className={getQuoteStatusColor(quote.status)}>
                          {getQuoteStatusLabel(quote.status)}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-sm">{formatDate(quote.createdAt)}</td>
                      <td className="px-6 py-4">
                        <Button variant="ghost" size="sm" onClick={() => openDetail(quote)}>
                          <Eye className="w-4 h-4 mr-2" />
                          Review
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
            <DialogTitle>Quote Review</DialogTitle>
          </DialogHeader>
          {selectedQuote && (
            <div className="space-y-4">
              {(() => {
                const products = getProducts();
                const customers = getCustomers();
                const product = products.find(p => p.id === selectedQuote.productId);
                const customer = customers.find(c => c.id === selectedQuote.customerId);
                return (
                  <>
                    <div className="flex items-center gap-4">
                      <img src={product?.images[0]} alt={product?.name} className="w-20 h-20 rounded-lg object-cover" />
                      <div>
                        <h3 className="font-semibold text-slate-900">{product?.name}</h3>
                        <p className="text-sm text-slate-500">{product?.brand}</p>
                        <Badge className={`mt-2 ${getQuoteStatusColor(selectedQuote.status)}`}>
                          {getQuoteStatusLabel(selectedQuote.status)}
                        </Badge>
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
                        <span className="font-medium">{selectedQuote.quantity} units</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-500">Requested On</span>
                        <span className="font-medium">{formatDate(selectedQuote.createdAt)}</span>
                      </div>
                    </div>

                    {selectedQuote.notes && (
                      <div>
                        <Label className="text-sm text-slate-500">Customer Notes</Label>
                        <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg mt-1">{selectedQuote.notes}</p>
                      </div>
                    )}

                    {selectedQuote.status === 'pending' && (
                      <>
                        <div className="space-y-2">
                          <Label>Estimated Value (₹)</Label>
                          <Input 
                            type="number" 
                            placeholder="Enter estimated value"
                            value={estimatedValue}
                            onChange={(e) => setEstimatedValue(e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Admin Notes</Label>
                          <Textarea 
                            placeholder="Add your notes..."
                            value={adminNotes}
                            onChange={(e) => setAdminNotes(e.target.value)}
                            rows={3}
                          />
                        </div>
                        <div className="flex gap-4">
                          <Button onClick={handleApprove} className="flex-1 bg-green-600 hover:bg-green-700">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                          <Button onClick={handleReject} variant="destructive" className="flex-1">
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      </>
                    )}

                    {selectedQuote.status !== 'pending' && (
                      <>
                        {selectedQuote.estimatedValue && (
                          <div>
                            <Label className="text-sm text-slate-500">Estimated Value</Label>
                            <p className="text-lg font-semibold text-green-600">{formatCurrency(selectedQuote.estimatedValue)}</p>
                          </div>
                        )}
                        {selectedQuote.adminNotes && (
                          <div>
                            <Label className="text-sm text-slate-500">Admin Notes</Label>
                            <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg mt-1">{selectedQuote.adminNotes}</p>
                          </div>
                        )}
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
