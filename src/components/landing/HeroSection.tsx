import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export function HeroSection() {
  const benefits = [
    'Case management made simple',
    'Secure client portal',
    'Time tracking & billing',
  ];

  return (
    <section className="relative min-h-screen pt-20 md:pt-24 overflow-hidden bg-gradient-hero">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-200 rounded-full blur-3xl opacity-30 animate-float-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-40 animate-float" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-emerald-100/20 to-transparent rounded-full" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-6rem)]">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <CheckCircle size={16} />
              Trusted by 500+ Law Firms
            </motion.div>

            <h1 className="font-outfit text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight mb-6">
              The Smarter Way to{' '}
              <span className="text-gradient">Manage Your Legal Practice</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8">
              Streamline case management, client communication, and billing in one powerful platform. 
              Built for modern law firms.
            </p>

            {/* Benefits list */}
            <ul className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-2 text-muted-foreground"
                >
                  <CheckCircle className="text-primary" size={18} />
                  <span>{benefit}</span>
                </motion.li>
              ))}
            </ul>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link to="/login?signup=true">
                <Button size="lg" className="bg-gradient-emerald hover:opacity-90 text-lg px-8 py-6 w-full sm:w-auto">
                  Start Free Trial
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                <Play className="mr-2" size={20} />
                Watch Demo
              </Button>
            </motion.div>
          </motion.div>

          {/* Right content - Dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main dashboard card */}
              <div className="bg-background rounded-2xl shadow-2xl border p-4 animate-float">
                <div className="bg-gray-900 rounded-xl overflow-hidden">
                  {/* Browser header */}
                  <div className="flex items-center gap-2 px-4 py-3 bg-gray-800">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <div className="flex-1 mx-4">
                      <div className="bg-gray-700 rounded-md px-3 py-1 text-xs text-gray-400">
                        app.lawfirm.com/dashboard
                      </div>
                    </div>
                  </div>
                  {/* Dashboard preview */}
                  <div className="p-4 bg-gray-50">
                    <div className="grid grid-cols-3 gap-3">
                      {/* Sidebar mock */}
                      <div className="col-span-1 bg-gray-800 rounded-lg p-3 space-y-2">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <div key={i} className="h-8 bg-gray-700 rounded animate-pulse" />
                        ))}
                      </div>
                      {/* Main content mock */}
                      <div className="col-span-2 space-y-3">
                        <div className="grid grid-cols-3 gap-2">
                          {['24', '12', '$45K'].map((stat, i) => (
                            <div key={i} className="bg-background rounded-lg p-3 text-center shadow">
                              <div className="text-2xl font-bold text-primary">{stat}</div>
                              <div className="text-xs text-muted-foreground">
                                {['Active Cases', 'Clients', 'Revenue'][i]}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="bg-background rounded-lg p-3 shadow">
                          <div className="h-32 bg-gradient-to-r from-emerald-100 to-emerald-50 rounded flex items-end justify-around p-2">
                            {[60, 80, 45, 90, 70, 85].map((h, i) => (
                              <div
                                key={i}
                                className="bg-primary rounded-t"
                                style={{ height: `${h}%`, width: '12%' }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating stats cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-6 -left-6 bg-background rounded-xl shadow-lg border p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="text-primary" size={20} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">98%</div>
                    <div className="text-xs text-muted-foreground">Client Satisfaction</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute -top-4 -right-4 bg-background rounded-xl shadow-lg border p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <span className="text-primary font-bold">⚡</span>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">50%</div>
                    <div className="text-xs text-muted-foreground">Time Saved</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
