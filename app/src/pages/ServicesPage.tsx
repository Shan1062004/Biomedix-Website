import { motion } from 'framer-motion';
import { ChevronLeft, Wrench, Truck, GraduationCap, Headphones, Shield, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: Wrench,
    title: 'Installation & Setup',
    description: 'Professional installation and configuration of all medical equipment by certified technicians.',
    features: ['On-site installation', 'System configuration', 'Initial calibration', 'Safety checks']
  },
  {
    icon: GraduationCap,
    title: 'Training & Education',
    description: 'Comprehensive training programs for your staff to operate equipment efficiently and safely.',
    features: ['Hands-on training', 'Operation manuals', 'Safety protocols', 'Certification programs']
  },
  {
    icon: Headphones,
    title: '24/7 Technical Support',
    description: 'Round-the-clock technical assistance to ensure your equipment runs smoothly.',
    features: ['Phone support', 'Remote diagnostics', 'On-site visits', 'Emergency response']
  },
  {
    icon: Wrench,
    title: 'Maintenance & Repair',
    description: 'Regular maintenance and prompt repair services to minimize downtime.',
    features: ['Preventive maintenance', 'Annual contracts', 'Spare parts', 'Quick repairs']
  },
  {
    icon: Truck,
    title: 'Logistics & Delivery',
    description: 'Reliable nationwide delivery with careful handling of sensitive equipment.',
    features: ['Nationwide coverage', 'Safe packaging', 'Tracking system', 'White glove delivery']
  },
  {
    icon: Shield,
    title: 'Warranty & Compliance',
    description: 'Extended warranty options and compliance assistance for regulatory requirements.',
    features: ['Extended warranties', 'Compliance consulting', 'Documentation', 'Audit support']
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link to="/" className="p-2 hover:bg-slate-100 rounded-lg">
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Our Services</h1>
              <p className="text-sm text-slate-500">Comprehensive healthcare solutions</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            End-to-End Healthcare Solutions
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            From installation to ongoing support, we provide comprehensive services to ensure your medical equipment operates at peak performance.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <service.icon className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{service.title}</h3>
              <p className="text-sm text-slate-600 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center bg-green-600 rounded-2xl p-8 sm:p-12"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Need Customized Service?
          </h3>
          <p className="text-green-100 mb-6 max-w-xl mx-auto">
            Contact our team to discuss your specific requirements and create a tailored service package.
          </p>
          <Link to="/contact">
            <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-slate-100">
              Contact Us
            </Button>
          </Link>
        </motion.div>
      </main>
    </div>
  );
}
