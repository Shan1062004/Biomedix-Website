import type { Product, Customer, Admin, Quote, Order, Inventory, ChatMessage } from '@/types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Digital X-Ray System DX-5000',
    description: 'Advanced digital X-ray system with high-resolution imaging capabilities. Features include AI-powered image enhancement, low radiation dosage, and instant image processing. Ideal for hospitals and diagnostic centers.',
    shortDescription: 'High-resolution digital X-ray with AI enhancement',
    category: 'imaging-systems',
    images: [
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80',
      'https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80'
    ],
    specifications: [
      { label: 'Resolution', value: '4096 x 4096 pixels' },
      { label: 'Detector Size', value: '43 x 43 cm' },
      { label: 'Power', value: '50-150 kV' },
      { label: 'Exposure Time', value: '0.01-10 seconds' },
      { label: 'Weight', value: '180 kg' }
    ],
    features: [
      'AI-powered image enhancement',
      'Low radiation dosage',
      'Instant image processing',
      'DICOM compatible',
      'Remote diagnostics support'
    ],
    stockStatus: 'in-stock',
    stockQuantity: 15,
    unit: 'unit',
    priceOnRequest: true,
    brand: 'MedTech Pro',
    model: 'DX-5000',
    certifications: ['ISO 13485', 'CE Marked', 'FDA Approved'],
    isActive: true,
    isFeatured: true,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-30T15:30:00Z'
  },
  {
    id: '2',
    name: 'Patient Monitor Pro PM-200',
    description: 'Multi-parameter patient monitoring system with ECG, SpO2, NIBP, temperature, and respiration monitoring. Features a 15-inch touchscreen display and wireless connectivity.',
    shortDescription: 'Multi-parameter patient monitor with 15" display',
    category: 'patient-monitoring',
    images: [
      'https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80',
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80'
    ],
    specifications: [
      { label: 'Display', value: '15-inch touchscreen' },
      { label: 'ECG Leads', value: '12-lead' },
      { label: 'SpO2 Range', value: '0-100%' },
      { label: 'NIBP Range', value: '0-300 mmHg' },
      { label: 'Battery Life', value: '4 hours' }
    ],
    features: [
      'Multi-parameter monitoring',
      'Wireless connectivity',
      'Alarm management system',
      'Trend data storage',
      'Portable design'
    ],
    stockStatus: 'in-stock',
    stockQuantity: 25,
    unit: 'unit',
    priceOnRequest: true,
    brand: 'VitalCare',
    model: 'PM-200',
    certifications: ['ISO 13485', 'CE Marked'],
    isActive: true,
    isFeatured: true,
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-28T12:00:00Z'
  },
  {
    id: '3',
    name: 'Surgical LED Light SL-1000',
    description: 'High-intensity LED surgical light with shadowless illumination. Features adjustable color temperature and intensity control for optimal visibility during procedures.',
    shortDescription: 'Shadowless LED surgical light system',
    category: 'surgical-instruments',
    images: [
      'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&q=80',
      'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=800&q=80'
    ],
    specifications: [
      { label: 'Light Intensity', value: '160,000 lux' },
      { label: 'Color Temperature', value: '3500-5000K adjustable' },
      { label: 'CRI', value: '> 95' },
      { label: 'Life Span', value: '50,000 hours' },
      { label: 'Power', value: '80W' }
    ],
    features: [
      'Shadowless illumination',
      'Adjustable color temperature',
      'Touchless control',
      'Sterilizable handle',
      'Energy efficient'
    ],
    stockStatus: 'low-stock',
    stockQuantity: 5,
    unit: 'unit',
    priceOnRequest: true,
    brand: 'SurgiLight',
    model: 'SL-1000',
    certifications: ['ISO 13485', 'CE Marked'],
    isActive: true,
    isFeatured: false,
    createdAt: '2024-01-08T11:00:00Z',
    updatedAt: '2024-01-25T14:00:00Z'
  },
  {
    id: '4',
    name: 'ECG Machine 12-Channel ECG-1200',
    description: 'Professional 12-channel ECG machine with automatic analysis and interpretation. Features high-resolution thermal printing and digital storage.',
    shortDescription: '12-channel ECG with auto-analysis',
    category: 'diagnostic-equipment',
    images: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
      'https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=800&q=80'
    ],
    specifications: [
      { label: 'Channels', value: '12' },
      { label: 'Sampling Rate', value: '1000 Hz' },
      { label: 'Resolution', value: '24-bit' },
      { label: 'Paper Speed', value: '5/10/25/50 mm/s' },
      { label: 'Display', value: '10-inch color LCD' }
    ],
    features: [
      'Auto-analysis and interpretation',
      'High-resolution printing',
      'Digital storage',
      'Network connectivity',
      'Pediatric mode'
    ],
    stockStatus: 'in-stock',
    stockQuantity: 20,
    unit: 'unit',
    priceOnRequest: true,
    brand: 'CardioTech',
    model: 'ECG-1200',
    certifications: ['ISO 13485', 'CE Marked', 'FDA Approved'],
    isActive: true,
    isFeatured: true,
    createdAt: '2024-01-05T08:00:00Z',
    updatedAt: '2024-01-22T10:30:00Z'
  },
  {
    id: '5',
    name: 'Ultrasound Scanner US-800',
    description: 'Portable ultrasound scanner with high-frequency transducers. Features real-time imaging, Doppler mode, and image storage capabilities.',
    shortDescription: 'Portable ultrasound with Doppler mode',
    category: 'imaging-systems',
    images: [
      'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=800&q=80',
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80'
    ],
    specifications: [
      { label: 'Display', value: '15-inch LED' },
      { label: 'Transducers', value: '3.5-12 MHz' },
      { label: 'Imaging Modes', value: 'B/M/Color/Doppler' },
      { label: 'Storage', value: '500GB SSD' },
      { label: 'Battery', value: '3 hours' }
    ],
    features: [
      'Real-time imaging',
      'Color Doppler',
      'Portable design',
      'Image storage',
      'Multiple probes'
    ],
    stockStatus: 'out-of-stock',
    stockQuantity: 0,
    unit: 'unit',
    priceOnRequest: true,
    brand: 'UltraSound Pro',
    model: 'US-800',
    certifications: ['ISO 13485', 'CE Marked'],
    isActive: true,
    isFeatured: false,
    createdAt: '2024-01-03T14:00:00Z',
    updatedAt: '2024-01-20T16:00:00Z'
  },
  {
    id: '6',
    name: 'Defibrillator DF-500',
    description: 'Biphasic defibrillator with AED mode and manual override. Features ECG monitoring, pacing capability, and clear voice prompts.',
    shortDescription: 'Biphasic defibrillator with AED mode',
    category: 'icu-equipment',
    images: [
      'https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=800&q=80',
      'https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80'
    ],
    specifications: [
      { label: 'Energy Range', value: '2-360 Joules' },
      { label: 'Waveform', value: 'Biphasic' },
      { label: 'Charging Time', value: '< 5 seconds' },
      { label: 'Battery', value: '100+ shocks' },
      { label: 'Weight', value: '5.5 kg' }
    ],
    features: [
      'AED mode',
      'Manual override',
      'ECG monitoring',
      'Pacing capability',
      'Voice prompts'
    ],
    stockStatus: 'in-stock',
    stockQuantity: 12,
    unit: 'unit',
    priceOnRequest: true,
    brand: 'LifeSave',
    model: 'DF-500',
    certifications: ['ISO 13485', 'CE Marked', 'FDA Approved'],
    isActive: true,
    isFeatured: false,
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-18T09:00:00Z'
  }
];

export const mockCustomers: Customer[] = [
  {
    id: 'c1',
    email: 'dr.sharma@cityhospital.com',
    name: 'Dr. Rajesh Sharma',
    role: 'customer',
    isVerified: true,
    company: 'City Hospital',
    phone: '+91 98765 43210',
    address: {
      street: '123 Medical Center Road',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      country: 'India'
    },
    gstNumber: '27AABCU9603R1ZX',
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-30T15:00:00Z'
  },
  {
    id: 'c2',
    email: 'admin@metromedical.com',
    name: 'Priya Patel',
    role: 'customer',
    isVerified: true,
    company: 'Metro Medical Supplies',
    phone: '+91 98765 43211',
    address: {
      street: '456 Healthcare Avenue',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110001',
      country: 'India'
    },
    gstNumber: '07AABCU9603R1ZX',
    createdAt: '2024-01-15T11:00:00Z',
    updatedAt: '2024-01-28T12:00:00Z'
  }
];

export const mockAdmins: Admin[] = [
  {
    id: 'a1',
    email: 'admin@biomedix.com',
    name: 'Super Admin',
    role: 'admin',
    isVerified: true,
    department: 'Management',
    permissions: ['all'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-30T00:00:00Z'
  },
  {
    id: 'a2',
    email: 'sales@biomedix.com',
    name: 'Sales Manager',
    role: 'admin',
    isVerified: true,
    department: 'Sales',
    permissions: ['quotes', 'orders', 'customers'],
    createdAt: '2024-01-05T10:00:00Z',
    updatedAt: '2024-01-25T15:00:00Z'
  }
];

export const mockQuotes: Quote[] = [
  {
    id: 'q1',
    customerId: 'c1',
    productId: '1',
    quantity: 2,
    status: 'approved',
    notes: 'Urgent requirement for new radiology department',
    adminNotes: 'Approved with 10% discount for bulk order',
    estimatedValue: 4500000,
    createdAt: '2024-01-28T10:00:00Z',
    updatedAt: '2024-01-29T14:00:00Z'
  },
  {
    id: 'q2',
    customerId: 'c2',
    productId: '2',
    quantity: 5,
    status: 'pending',
    notes: 'Need for multiple ICU units',
    createdAt: '2024-01-30T09:00:00Z',
    updatedAt: '2024-01-30T09:00:00Z'
  },
  {
    id: 'q3',
    customerId: 'c1',
    productId: '4',
    quantity: 1,
    status: 'converted',
    notes: 'Replacement for old machine',
    estimatedValue: 850000,
    createdAt: '2024-01-25T11:00:00Z',
    updatedAt: '2024-01-27T16:00:00Z'
  }
];

export const mockOrders: Order[] = [
  {
    id: 'o1',
    quoteId: 'q3',
    customerId: 'c1',
    productId: '4',
    quantity: 1,
    status: 'delivered',
    totalValue: 850000,
    deliveryDate: '2024-02-05',
    trackingNumber: 'BLUEDART123456',
    createdAt: '2024-01-27T16:00:00Z',
    updatedAt: '2024-02-05T10:00:00Z'
  }
];

export const mockInventory: Inventory[] = [
  {
    productId: '1',
    quantity: 15,
    reservedQuantity: 2,
    availableQuantity: 13,
    reorderLevel: 5,
    reorderQuantity: 20,
    lastUpdated: '2024-01-30T15:30:00Z',
    transactions: [
      {
        id: 't1',
        type: 'out',
        quantity: 2,
        reason: 'Quote #q1 reservation',
        performedBy: 'a1',
        createdAt: '2024-01-28T10:00:00Z'
      }
    ]
  },
  {
    productId: '2',
    quantity: 25,
    reservedQuantity: 5,
    availableQuantity: 20,
    reorderLevel: 8,
    reorderQuantity: 30,
    lastUpdated: '2024-01-30T12:00:00Z',
    transactions: []
  }
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: 'm1',
    role: 'bot',
    content: 'Hello! Welcome to Biomedix Healthcare. I\'m your AI assistant. How can I help you today?',
    timestamp: '2024-01-30T10:00:00Z'
  }
];

// Chatbot responses
export const chatbotResponses = {
  greeting: [
    "Hello! Welcome to Biomedix Healthcare. I'm your AI assistant. How can I help you today?",
    "Hi there! I'm here to help you with product inquiries and quotes. What can I assist you with?",
    "Welcome! I'm your Biomedix assistant. Looking for medical equipment? Let me know what you need!"
  ],
  stockCheck: (productName: string, available: number) => 
    `The ${productName} currently has ${available} units available in stock.`,
  quoteRequest: (productName: string, quantity: number) =>
    `Thank you! I've noted your interest in ${quantity} unit(s) of ${productName}. Let me create a quote request for you.`,
  outOfStock: (productName: string) =>
    `I apologize, but the ${productName} is currently out of stock. Would you like me to notify you when it becomes available?`,
  insufficientStock: (productName: string, available: number, requested: number) =>
    `I see you need ${requested} units of ${productName}, but we only have ${available} available. Would you like to proceed with ${available} units or be notified when more stock arrives?`,
  quoteCreated: (quoteId: string) =>
    `Great! Your quote request #${quoteId} has been created. Our team will review it and get back to you within 24 hours. You'll receive updates via email and WhatsApp.`,
  faq: {
    delivery: 'We typically deliver within 7-14 business days depending on your location. For urgent requirements, please contact our sales team.',
    warranty: 'All our products come with standard manufacturer warranty. Extended warranty options are available for select products.',
    payment: 'We accept bank transfers, cheques, and letter of credit for B2B orders. Payment terms can be discussed with our sales team.',
    installation: 'Yes, we provide installation and training services for all major equipment. This is included in the quote.',
    support: 'Our technical support team is available 24/7. You can reach us at +91 12345 67890 or support@biomedix.com'
  }
};
