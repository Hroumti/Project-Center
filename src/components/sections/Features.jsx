import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Users, Calendar, DollarSign, Shield } from 'lucide-react';
import FeatureCard from '../ui/FeatureCard';

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px',
  });

  // Animation variants for the container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  // Feature data as per requirements 3.3, 3.4, 3.5, 3.6
  const features = [
    {
      id: 'client-management',
      icon: Users,
      title: 'Client Management',
      description: 'Complete member profiles with advanced filtering and data import capabilities.',
      features: [
        'Detailed client profiles with contact information',
        'Advanced filtering and search capabilities',
        'Excel import for bulk member data',
        'Member photo and document storage'
      ]
    },
    {
      id: 'membership-tracking',
      icon: Calendar,
      title: 'Membership Tracking',
      description: 'Automated membership management with expiration tracking and status monitoring.',
      features: [
        'Automatic membership expiration alerts',
        'Real-time membership status management',
        'Flexible membership plan configurations',
        'Attendance tracking and reporting'
      ]
    },
    {
      id: 'financials',
      icon: DollarSign,
      title: 'Financials',
      description: 'Comprehensive financial management with professional receipts and expense tracking.',
      features: [
        'Professional PDF receipt generation',
        'Detailed expense tracking and categorization',
        'Revenue reporting and analytics',
        'Payment history and outstanding balances'
      ]
    },
    {
      id: 'security',
      icon: Shield,
      title: 'Security',
      description: 'Enterprise-grade security with local data storage and encrypted password protection.',
      features: [
        'Bcrypt password hashing for security',
        'Local SQLite database storage',
        'No cloud dependencies or data sharing',
        'Encrypted sensitive data protection'
      ]
    }
  ];

  return (
    <section id="features" className="responsive-padding-section responsive-padding-container bg-gray-50" data-testid="features-section">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-8 sm:mb-10 lg:mb-12"
        >
          <h2 className="responsive-text-section font-bold text-gray-900 mb-3 sm:mb-4">
            Powerful Features for Modern Gyms
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Everything you need to manage your gym efficiently, securely, and completely offline.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              features={feature.features}
              delay={index * 0.1}
              className="h-full"
              data-testid={`feature-card-${feature.id}`}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;