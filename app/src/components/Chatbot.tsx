import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Send, 
  Bot, 
  User, 
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { mockProducts, mockQuotes, chatbotResponses } from '@/data/mockData';
import { generateId, getStockStatusLabel } from '@/lib/utils';
import type { ChatMessage, ChatContext } from '@/types';
import { useAuth } from '@/context/AuthContext';

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  productId?: string;
}

export default function Chatbot({ isOpen, onClose, productId }: ChatbotProps) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [context, setContext] = useState<ChatContext>({ step: 'greeting' });
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize chat
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const greeting = chatbotResponses.greeting[Math.floor(Math.random() * chatbotResponses.greeting.length)];
      addBotMessage(greeting);
      
      if (productId) {
        const product = mockProducts.find(p => p.id === productId);
        if (product) {
          setContext({ step: 'quantity_input', currentProduct: product });
          setTimeout(() => {
            addBotMessage(`I see you're interested in the ${product.name}. How many units would you like to request a quote for?`);
          }, 500);
        }
      }
    }
  }, [isOpen, productId]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const addBotMessage = (content: string, metadata?: any) => {
    const message: ChatMessage = {
      id: generateId(),
      role: 'bot',
      content,
      timestamp: new Date().toISOString(),
      metadata
    };
    setMessages(prev => [...prev, message]);
  };

  const addUserMessage = (content: string) => {
    const message: ChatMessage = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, message]);
    return message;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userContent = input.trim();
    addUserMessage(userContent);
    setInput('');
    setIsTyping(true);

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Process based on context
    if (context.step === 'greeting') {
      // Check if user mentioned a product
      const mentionedProduct = mockProducts.find(p => 
        userContent.toLowerCase().includes(p.name.toLowerCase()) ||
        userContent.toLowerCase().includes(p.category.toLowerCase().replace('-', ' '))
      );

      if (mentionedProduct) {
        setContext({ step: 'quantity_input', currentProduct: mentionedProduct });
        addBotMessage(`I can help you with the ${mentionedProduct.name}. ${mentionedProduct.shortDescription}. How many units would you like to request a quote for?`);
      } else if (userContent.toLowerCase().includes('quote') || userContent.toLowerCase().includes('price')) {
        addBotMessage('I can help you get a quote for our products. Which product are you interested in? Here are some of our popular items:');
        const productList = mockProducts.slice(0, 3).map(p => `• ${p.name}`).join('\n');
        setTimeout(() => addBotMessage(productList), 500);
      } else if (userContent.toLowerCase().includes('stock') || userContent.toLowerCase().includes('available')) {
        addBotMessage('I can check stock availability for you. Which product would you like to know about?');
      } else if (userContent.toLowerCase().includes('delivery') || userContent.toLowerCase().includes('shipping')) {
        addBotMessage(chatbotResponses.faq.delivery);
      } else if (userContent.toLowerCase().includes('warranty')) {
        addBotMessage(chatbotResponses.faq.warranty);
      } else if (userContent.toLowerCase().includes('payment')) {
        addBotMessage(chatbotResponses.faq.payment);
      } else if (userContent.toLowerCase().includes('support') || userContent.toLowerCase().includes('help')) {
        addBotMessage(chatbotResponses.faq.support);
      } else {
        addBotMessage('I can help you with:\n• Product inquiries and quotes\n• Stock availability\n• Delivery information\n• Warranty details\n• Payment options\n\nWhat would you like to know?');
      }
    } else if (context.step === 'quantity_input' && context.currentProduct) {
      const quantity = parseInt(userContent);
      
      if (isNaN(quantity) || quantity <= 0) {
        addBotMessage('Please enter a valid number of units.');
      } else {
        const product = context.currentProduct;
        const inventoryItem = { quantity: product.stockQuantity, available: product.stockQuantity }; // Mock inventory
        
        if (product.stockStatus === 'out-of-stock') {
          addBotMessage(chatbotResponses.outOfStock(product.name));
          setContext({ step: 'greeting' });
        } else if (quantity > inventoryItem.available) {
          addBotMessage(chatbotResponses.insufficientStock(product.name, inventoryItem.available, quantity));
          setContext({ step: 'greeting', currentProduct: product });
        } else {
          setContext({ step: 'confirmation', currentProduct: product, quantity });
          addBotMessage(`Perfect! You'd like to request a quote for ${quantity} unit(s) of ${product.name}. The current stock status is: ${getStockStatusLabel(product.stockStatus)}.\n\nShall I proceed with creating the quote request? (Yes/No)`);
        }
      }
    } else if (context.step === 'confirmation') {
      if (userContent.toLowerCase() === 'yes' || userContent.toLowerCase() === 'y') {
        if (context.currentProduct && context.quantity) {
          // Create quote
          const newQuote = {
            id: generateId(),
            customerId: user?.id || 'guest',
            productId: context.currentProduct.id,
            quantity: context.quantity,
            status: 'pending' as const,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };
          mockQuotes.push(newQuote);
          
          addBotMessage(chatbotResponses.quoteCreated(newQuote.id), { quoteId: newQuote.id, action: 'quote_request' });
          setContext({ step: 'complete' });
        }
      } else if (userContent.toLowerCase() === 'no' || userContent.toLowerCase() === 'n') {
        addBotMessage('No problem! Is there anything else I can help you with?');
        setContext({ step: 'greeting' });
      } else {
        addBotMessage('Please reply with Yes or No to confirm.');
      }
    } else if (context.step === 'complete') {
      addBotMessage('Is there anything else I can help you with today?');
      setContext({ step: 'greeting' });
    }

    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    { label: 'Get Quote', action: () => {
      setContext({ step: 'greeting' });
      addBotMessage('Which product would you like a quote for?');
    }},
    { label: 'Check Stock', action: () => {
      setContext({ step: 'greeting' });
      addBotMessage('Which product would you like to check stock for?');
    }},
    { label: 'View Products', action: () => {
      const productList = mockProducts.filter(p => p.isActive).map(p => `• ${p.name} - ${getStockStatusLabel(p.stockStatus)}`).join('\n');
      addBotMessage(`Here are our available products:\n${productList}`);
    }}
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-4 right-4 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col z-50"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-gradient-to-r from-green-500 to-green-600 rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Biomedix Assistant</h3>
                <p className="text-xs text-green-100">AI-powered support</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-2 max-w-[80%] ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.role === 'user' 
                        ? 'bg-green-100' 
                        : 'bg-slate-100'
                    }`}>
                      {message.role === 'user' ? (
                        <User className="w-4 h-4 text-green-600" />
                      ) : (
                        <Bot className="w-4 h-4 text-slate-600" />
                      )}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm whitespace-pre-line ${
                      message.role === 'user'
                        ? 'bg-green-600 text-white rounded-br-md'
                        : 'bg-slate-100 text-slate-800 rounded-bl-md'
                    }`}>
                      {message.content}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-slate-600" />
                    </div>
                    <div className="p-3 rounded-2xl bg-slate-100 rounded-bl-md">
                      <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </ScrollArea>

          {/* Quick Actions */}
          <div className="px-4 py-2 border-t border-slate-100">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={action.action}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-full text-xs font-medium text-slate-700 whitespace-nowrap transition-colors"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-100">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1"
              />
              <Button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="bg-green-600 hover:bg-green-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
