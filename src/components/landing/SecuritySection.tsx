import { motion } from 'framer-motion';
import { Shield, Lock, Server, CheckCircle } from 'lucide-react';

const securityFeatures = [
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified with comprehensive security controls.',
  },
  {
    icon: Lock,
    title: 'End-to-End Encryption',
    description: 'All data encrypted at rest and in transit with AES-256.',
  },
  {
    icon: Server,
    title: '99.9% Uptime SLA',
    description: 'Reliable infrastructure with automatic backups and failover.',
  },
];

const complianceItems = [
  'GDPR Compliant',
  'ABA Compliance',
  'HIPAA Ready',
  'State Bar Approved',
  'ISO 27001',
  'Regular Audits',
];

export function SecuritySection() {
  return (
    <section className="py-20 md:py-28 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block bg-emerald-500/20 text-emerald-400 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Security & Compliance
            </span>
            <h2 className="font-outfit text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Your Data Security is Our Priority
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Built with enterprise-grade security from the ground up. We take the protection of your clients' 
              sensitive information seriously.
            </p>

            <div className="space-y-6">
              {securityFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="text-emerald-400" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right content - Compliance badges */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gray-800 rounded-2xl p-8"
          >
            <h3 className="font-outfit text-2xl font-semibold mb-6">
              Compliance & Certifications
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {complianceItems.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3 bg-gray-700/50 rounded-xl p-4"
                >
                  <CheckCircle className="text-emerald-400 flex-shrink-0" size={20} />
                  <span className="font-medium">{item}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-gray-700">
              <p className="text-gray-400 text-sm">
                We undergo regular third-party security audits and maintain the highest standards 
                of data protection for legal professionals.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
