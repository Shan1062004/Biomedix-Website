import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  FileText, 
  Search,
  Filter,
  Eye,
  MessageCircle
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
import { getQuotes, getProducts } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { Link } from 'react-router-dom';
import { formatDate, formatCurrency, getQuoteStatusColor, getQuoteStatusLabel } from '@/lib/utils';
import Chatbot from '@/components/Chatbot';
import type { Quote, Product } from '@/types';

export default function CustomerQuotes() {
  const { user } = useAuth();
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    setQuotes(getQuotes());
    setProducts(getProducts());
  }, []);

  const customerQuotes = quotes.filter(q => q.customerId === user?.id);

  const filteredQuotes = customerQuotes.filter(quote => {
    const product = products.find(p => p.id === quote.productId);
    const matchesSearch = product?.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || quote.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/customer/dashboard" className="p-2 hover:bg-slate-100 rounded-lg">
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-slate-900">My Quotes</h1>
              <p className="text-sm text-slate-500">Track your quotation requests</p>
            </div>
          </div>
          <Button 
            onClick={() => setIsChatOpen(true)}
            className="bg-green-600 hover:bg-green-700"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Request New Quote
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
            { label: 'Total Quotes', value: customerQuotes.length, color: 'blue' },
            { label: 'Pending', value: customerQuotes.filter(q => q.status === 'pending').length, color: 'yellow' },
            { label: 'Approved', value: customerQuotes.filter(q => q.status === 'approved').length, color: 'green' },
            { label: 'Converted', value: customerQuotes.filter(q => q.status === 'converted').length, color: 'purple' },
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

        {/* Quotes Table */}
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
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Product</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Quantity</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Date</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredQuotes.map((quote) => {
                  const product = products.find(p => p.id === quote.productId);
                  return (
                    <tr key={quote.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm text-slate-600">#{quote.id.slice(-6).toUpperCase()}</span>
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
                      <td className="px-6 py-4 text-slate-600">{quote.quantity} units</td>
                      <td className="px-6 py-4">
                        <Badge className={getQuoteStatusColor(quote.status)}>
                          {getQuoteStatusLabel(quote.status)}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-sm">
                        {formatDate(quote.createdAt)}
                      </td>
                      <td className="px-6 py-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedQuote(quote)}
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

          {filteredQuotes.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-2">No quotes found</h3>
              <p className="text-slate-500 mb-4">Request a quote for products you're interested in</p>
              <Button 
                onClick={() => setIsChatOpen(true)}
                className="bg-green-600 hover:bg-green-700"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Request Quote
              </Button>
            </div>
          )}
        </motion.div>
      </main>

      {/* Quote Detail Dialog */}
      <Dialog open={!!selectedQuote} onOpenChange={() => setSelectedQuote(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Quote Details</DialogTitle>
          </DialogHeader>
          {selectedQuote && (
            <div className="space-y-4">
              {(() => {
                const product = products.find(p => p.id === selectedQuote.productId);
                return (
                  <>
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
                        <p className="text-sm text-slate-500">Quote ID</p>
                        <p className="font-mono text-sm">#{selectedQuote.id.slice(-6).toUpperCase()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Status</p>
                        <Badge className={getQuoteStatusColor(selectedQuote.status)}>
                          {getQuoteStatusLabel(selectedQuote.status)}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Quantity</p>
                        <p className="font-medium">{selectedQuote.quantity} units</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Requested On</p>
                        <p className="font-medium">{formatDate(selectedQuote.createdAt)}</p>
                      </div>
                      {selectedQuote.estimatedValue && (
                        <div>
                          <p className="text-sm text-slate-500">Estimated Value</p>
                          <p className="font-medium text-green-600">{formatCurrency(selectedQuote.estimatedValue)}</p>
                        </div>
                      )}
                    </div>

                    {selectedQuote.notes && (
                      <div>
                        <p className="text-sm text-slate-500 mb-1">Your Notes</p>
                        <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg">{selectedQuote.notes}</p>
                      </div>
                    )}

                    {selectedQuote.adminNotes && (
                      <div>
                        <p className="text-sm text-slate-500 mb-1">Admin Response</p>
                        <p className="text-sm text-slate-700 bg-blue-50 p-3 rounded-lg">{selectedQuote.adminNotes}</p>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Chatbot */}
      <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
