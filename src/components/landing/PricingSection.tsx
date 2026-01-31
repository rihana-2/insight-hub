import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Starter',
    price: 49,
    description: 'Perfect for solo practitioners and small practices.',
    features: [
      'Up to 50 active cases',
      '5 GB document storage',
      'Basic time tracking',
      'Email support',
      '1 user included',
    ],
    popular: false,
  },
  {
    name: 'Professional',
    price: 99,
    description: 'For growing firms that need more power.',
    features: [
      'Unlimited active cases',
      '50 GB document storage',
      'Advanced time tracking & billing',
      'Client portal access',
      'Priority support',
      'Up to 10 users',
      'Custom branding',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 249,
    description: 'For large firms with advanced needs.',
    features: [
      'Everything in Professional',
      'Unlimited storage',
      'Unlimited users',
      'Advanced analytics',
      'API access',
      'Dedicated account manager',
      'Custom integrations',
      'SLA guarantee',
    ],
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block bg-emerald-100 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            Pricing
          </span>
          <h2 className="font-outfit text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose the plan that fits your practice. All plans include a 14-day free trial.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                plan.popular
                  ? 'bg-primary text-primary-foreground scale-105 shadow-xl'
                  : 'bg-background border'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 text-gray-900 px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}

              <h3 className="font-outfit text-2xl font-bold mb-2">{plan.name}</h3>
              <p className={`text-sm mb-4 ${plan.popular ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                {plan.description}
              </p>

              <div className="mb-6">
                <span className="text-4xl font-bold">${plan.price}</span>
                <span className={plan.popular ? 'text-primary-foreground/80' : 'text-muted-foreground'}>
                  /month
                </span>
              </div>

              <Link to="/login?signup=true">
                <Button
                  className={`w-full mb-6 ${
                    plan.popular
                      ? 'bg-white text-primary hover:bg-gray-100'
                      : 'bg-gradient-emerald'
                  }`}
                  size="lg"
                >
                  Start Free Trial
                </Button>
              </Link>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className={`flex-shrink-0 mt-0.5 ${
                        plan.popular ? 'text-emerald-300' : 'text-primary'
                      }`}
                      size={18}
                    />
                    <span className={plan.popular ? 'text-primary-foreground/90' : 'text-muted-foreground'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
