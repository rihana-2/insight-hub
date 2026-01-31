import { motion } from 'framer-motion';
import { FileText, Users, Clock, FolderOpen, MessageSquare, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: FileText,
    title: 'Case Management',
    description: 'Organize matters, track deadlines, and manage case documents all in one place.',
  },
  {
    icon: Users,
    title: 'Client Portal',
    description: 'Secure client communication with a branded portal for document sharing and updates.',
  },
  {
    icon: Clock,
    title: 'Time Tracking & Billing',
    description: 'Track billable hours, generate invoices, and manage payments effortlessly.',
  },
  {
    icon: FolderOpen,
    title: 'Document Management',
    description: 'Store, organize, and search documents with version control and secure access.',
  },
  {
    icon: MessageSquare,
    title: 'Team Collaboration',
    description: 'Real-time messaging, task assignments, and team coordination tools.',
  },
  {
    icon: BarChart3,
    title: 'Reports & Analytics',
    description: 'Gain insights with customizable reports on performance, revenue, and productivity.',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block bg-emerald-100 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="font-outfit text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Everything You Need to Run Your Practice
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful tools designed specifically for law firms to streamline operations and delight clients.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-6 md:p-8 bg-background rounded-2xl border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <feature.icon size={24} className="text-primary group-hover:text-primary-foreground" />
              </div>
              <h3 className="font-outfit text-xl font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
