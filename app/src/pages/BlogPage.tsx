import { motion } from 'framer-motion';
import { ChevronLeft, Calendar, User, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of Medical Imaging: AI-Powered Diagnostics',
    excerpt: 'Explore how artificial intelligence is revolutionizing medical imaging and improving diagnostic accuracy.',
    category: 'Technology',
    author: 'Dr. Rajesh Sharma',
    date: '2024-01-15',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    featured: true
  },
  {
    id: 2,
    title: 'Essential Medical Equipment for New Hospitals',
    excerpt: 'A comprehensive guide to the must-have medical equipment for setting up a new healthcare facility.',
    category: 'Healthcare',
    author: 'Priya Patel',
    date: '2024-01-10',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80',
    featured: false
  },
  {
    id: 3,
    title: 'Patient Monitoring Systems: A Complete Overview',
    excerpt: 'Understanding the different types of patient monitoring systems and their applications.',
    category: 'Products',
    author: 'Amit Kumar',
    date: '2024-01-05',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80',
    featured: false
  },
  {
    id: 4,
    title: 'Medical Device Regulations in India: 2024 Update',
    excerpt: 'Stay updated with the latest regulatory changes affecting medical devices in India.',
    category: 'Regulations',
    author: 'Dr. Sneha Gupta',
    date: '2023-12-28',
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=800&q=80',
    featured: false
  },
  {
    id: 5,
    title: 'How to Choose the Right X-Ray System',
    excerpt: 'Key factors to consider when selecting an X-ray system for your diagnostic center.',
    category: 'Buying Guide',
    author: 'Vikram Mehta',
    date: '2023-12-20',
    image: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&q=80',
    featured: false
  },
  {
    id: 6,
    title: 'Maintaining Your Medical Equipment: Best Practices',
    excerpt: 'Tips and guidelines for ensuring the longevity and optimal performance of your medical equipment.',
    category: 'Maintenance',
    author: 'Rahul Desai',
    date: '2023-12-15',
    image: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=800&q=80',
    featured: false
  }
];

const categories = ['All', 'Technology', 'Healthcare', 'Products', 'Regulations', 'Buying Guide', 'Maintenance'];

export default function BlogPage() {
  const featuredPost = blogPosts.find(p => p.featured);
  const regularPosts = blogPosts.filter(p => !p.featured);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link to="/" className="p-2 hover:bg-slate-100 rounded-lg">
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Blog</h1>
              <p className="text-sm text-slate-500">Insights and updates from Biomedix</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Post */}
        {featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
              <div className="grid lg:grid-cols-2">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-64 lg:h-full object-cover"
                />
                <div className="p-8 flex flex-col justify-center">
                  <Badge className="w-fit bg-green-100 text-green-700 mb-4">
                    Featured
                  </Badge>
                  <span className="text-sm text-green-600 font-medium mb-2">
                    {featuredPost.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                    {featuredPost.title}
                  </h2>
                  <p className="text-slate-600 mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {featuredPost.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {featuredPost.date}
                    </span>
                  </div>
                  <Button className="w-fit bg-green-600 hover:bg-green-700">
                    Read Article
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 bg-white rounded-full text-sm font-medium text-slate-600 hover:bg-green-50 hover:text-green-600 transition-colors border border-slate-200"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <span className="text-sm text-green-600 font-medium">
                  {post.category}
                </span>
                <h3 className="font-semibold text-slate-900 mt-2 mb-2 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </main>
    </div>
  );
}
