import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Shield, 
  HardDrive, 
  WifiOff, 
  Lock, 
  Database, 
  CheckCircle,
  ArrowDown,
  Monitor
} from 'lucide-react';
import GlassCard from '../ui/GlassCard';

const Privacy = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px',
  });

  // Animation variants for staggered entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 40,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    },
  };

  return (
    <section id="privacy" className="responsive-padding-section responsive-padding-container bg-gradient-to-br from-gray-50 to-white" data-testid="privacy-section">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-12 sm:mb-14 lg:mb-16"
        >
          <h2 className="responsive-text-section font-bold text-gray-900 mb-3 sm:mb-4">
            Your Data Stays Yours
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Complete offline operation means your sensitive gym data never leaves your machine. 
            No cloud subscriptions, no data sharing, no privacy concerns.
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 auto-rows-fr"
        >
          {/* Main Privacy Card - Spans 2 columns on larger screens */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <GlassCard className="p-8 h-full bg-gradient-to-br from-primary-50 to-white border-primary-200">
              <div className="flex items-start space-x-4 mb-6">
                <div className="p-3 bg-primary-100 rounded-lg">
                  <Shield className="w-8 h-8 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-card font-semibold text-gray-900 mb-2">
                    Complete Offline Operation
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Your gym management system operates entirely on your local machine. 
                    No internet connection required for daily operations, ensuring your 
                    business runs smoothly regardless of connectivity issues.
                  </p>
                </div>
              </div>
              
              {/* Data Flow Visualization */}
              <div className="flex items-center justify-center space-x-4 mt-8">
                <div className="flex flex-col items-center">
                  <div className="p-3 bg-white rounded-lg shadow-sm border border-gray-200">
                    <Database className="w-6 h-6 text-gray-700" />
                  </div>
                  <span className="text-sm text-gray-600 mt-2">Your Data</span>
                </div>
                
                <ArrowDown className="w-5 h-5 text-gray-400 rotate-90" />
                
                <div className="flex flex-col items-center">
                  <div className="p-3 bg-primary-100 rounded-lg">
                    <Monitor className="w-6 h-6 text-primary-600" />
                  </div>
                  <span className="text-sm text-gray-600 mt-2">Your Machine</span>
                </div>
                
                <div className="flex flex-col items-center opacity-50">
                  <div className="p-3 bg-gray-100 rounded-lg relative">
                    <WifiOff className="w-6 h-6 text-gray-400" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-8 h-0.5 bg-red-500 rotate-45"></div>
                    </div>
                  </div>
                  <span className="text-sm text-gray-400 mt-2">No Cloud</span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* No Cloud Subscriptions Card */}
          <motion.div variants={itemVariants}>
            <GlassCard className="p-6 h-full bg-gradient-to-br from-green-50 to-white border-green-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  No Cloud Subscriptions
                </h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Pay once, own forever. No monthly fees, no subscription traps, 
                no vendor lock-in. Your gym management system is truly yours.
              </p>
              
              <div className="mt-4 space-y-2">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-gray-700">One-time purchase</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-gray-700">No recurring fees</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-gray-700">Lifetime updates</span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Local Storage Card */}
          <motion.div variants={itemVariants}>
            <GlassCard className="p-6 h-full bg-gradient-to-br from-blue-50 to-white border-blue-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <HardDrive className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Local Data Storage
                </h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                All your gym data is stored locally on your machine using 
                secure SQLite databases. You have complete control and ownership.
              </p>
              
              <div className="flex items-center space-x-2 text-sm text-blue-700 bg-blue-50 px-3 py-2 rounded-lg">
                <Database className="w-4 h-4" />
                <span>SQLite Database</span>
              </div>
            </GlassCard>
          </motion.div>

          {/* Security & Encryption Card */}
          <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-1">
            <GlassCard className="p-6 h-full bg-gradient-to-br from-purple-50 to-white border-purple-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Lock className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Enterprise Security
                </h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Military-grade encryption protects your sensitive data, 
                with Bcrypt password hashing and encrypted local storage.
              </p>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Bcrypt password hashing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Encrypted data at rest</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Zero data transmission</span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Privacy Benefits Card - Spans remaining space */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <GlassCard className="p-6 h-full bg-gradient-to-br from-gray-50 to-white border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Why Offline-First Matters for Your Gym
              </h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Shield className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm">Complete Privacy</h4>
                      <p className="text-xs text-slate-600">Member data never leaves your premises</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <WifiOff className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm">Always Available</h4>
                      <p className="text-xs text-slate-600">Works without internet connection</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm">No Vendor Lock-in</h4>
                      <p className="text-xs text-slate-600">Your data, your control, forever</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <HardDrive className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm">Performance</h4>
                      <p className="text-xs text-slate-600">Lightning-fast local operations</p>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Privacy;