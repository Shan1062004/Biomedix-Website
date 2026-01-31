import { motion } from 'framer-motion';
import { ChevronLeft, Award, Users, Globe, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

const values = [
  {
    icon: Award,
    title: 'Quality Excellence',
    description: 'We never compromise on quality. Every product meets international standards.'
  },
  {
    icon: Users,
    title: 'Customer First',
    description: 'Our customers are at the heart of everything we do.'
  },
  {
    icon: Globe,
    title: 'Global Standards',
    description: 'ISO certified products that meet worldwide healthcare requirements.'
  },
  {
    icon: Target,
    title: 'Innovation',
    description: 'Constantly evolving to bring the latest medical technology to India.'
  }
];

const certifications = [
  'ISO 13485:2016',
  'CE Marked Products',
  'FDA Registered',
  'WHO-GMP Certified'
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link to="/" className="p-2 hover:bg-slate-100 rounded-lg">
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-slate-900">About Us</h1>
              <p className="text-sm text-slate-500">Learn about Biomedix Healthcare</p>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative bg-slate-900 py-20">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&q=80')] bg-cover bg-center opacity-20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Leading Healthcare Innovation in India
              </h2>
              <p className="text-lg text-slate-300">
                Biomedix Healthcare Solutions has been at the forefront of medical equipment distribution since 2009. We partner with world-class manufacturers to bring cutting-edge healthcare technology to Indian hospitals and clinics.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '15+', label: 'Years Experience' },
                { value: '500+', label: 'Hospital Partners' },
                { value: '1000+', label: 'Products' },
                { value: '25+', label: 'States Covered' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <p className="text-3xl font-bold text-green-600">{stat.value}</p>
                  <p className="text-sm text-slate-600">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl p-8 shadow-sm border border-slate-100"
              >
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
                <p className="text-slate-600">
                  To make quality healthcare accessible across India by providing world-class medical equipment at competitive prices, backed by exceptional service and support.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl p-8 shadow-sm border border-slate-100"
              >
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
                <p className="text-slate-600">
                  To become India&apos;s most trusted healthcare partner, empowering medical institutions with innovative technology that saves lives and improves patient outcomes.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Core Values</h3>
              <p className="text-slate-600">The principles that guide everything we do</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-2">{value.title}</h4>
                  <p className="text-sm text-slate-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Certifications</h3>
              <p className="text-slate-600">Meeting global quality standards</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {certifications.map((cert) => (
                <div key={cert} className="px-6 py-3 bg-slate-100 rounded-full">
                  <span className="font-medium text-slate-700">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
