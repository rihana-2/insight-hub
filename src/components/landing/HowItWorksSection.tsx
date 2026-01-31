import { motion } from 'framer-motion';
import { Briefcase, UserPlus, Receipt, Users } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Briefcase,
    title: 'Create Case',
    description: 'Set up new matters with all relevant details, deadlines, and assigned team members.',
  },
  {
    number: '02',
    icon: UserPlus,
    title: 'Manage Clients',
    description: 'Add clients, track communication history, and maintain detailed contact records.',
  },
  {
    number: '03',
    icon: Receipt,
    title: 'Track Billing',
    description: 'Log time entries, generate invoices, and monitor payments in real-time.',
  },
  {
    number: '04',
    icon: Users,
    title: 'Collaborate',
    description: 'Work together with your team using channels, direct messages, and shared documents.',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block bg-emerald-100 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            How It Works
          </span>
          <h2 className="font-outfit text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Get Started in Minutes
          </h2>
          <p className="text-lg text-muted-foreground">
            Simple steps to transform how you manage your legal practice.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary/50 to-primary/10" />
              )}

              <div className="relative bg-background rounded-2xl p-6 border hover:shadow-lg transition-shadow">
                {/* Step number */}
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  {step.number}
                </div>

                <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                  <step.icon className="text-primary" size={28} />
                </div>

                <h3 className="font-outfit text-xl font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
