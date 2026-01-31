import { motion } from 'framer-motion';

export function LogoCarousel() {
  const logos = [
    'Anderson & Partners',
    'Smith Legal Group',
    'Justice Associates',
    'Harper Law Firm',
    'Morrison & Co',
    'Legal Eagles LLC',
    'Cohen Partners',
    'Williams Law',
  ];

  return (
    <section className="py-12 md:py-16 bg-background border-y">
      <div className="container mx-auto px-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground mb-8 font-medium"
        >
          Trusted by leading law firms worldwide
        </motion.p>

        <div className="relative overflow-hidden">
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

          {/* Scrolling container */}
          <div className="flex animate-scroll">
            {/* Double the logos for seamless loop */}
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-8 md:mx-12"
              >
                <div className="flex items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-gray-500">{logo.charAt(0)}</span>
                  </div>
                  <span className="font-semibold whitespace-nowrap">{logo}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
