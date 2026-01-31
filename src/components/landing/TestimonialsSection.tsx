import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "LawFirm has completely transformed how we manage our practice. The time tracking alone has saved us countless hours each week.",
    author: "Sarah Mitchell",
    role: "Managing Partner",
    firm: "Mitchell & Associates",
    rating: 5,
  },
  {
    quote: "The client portal feature has dramatically improved our client communication. Our clients love the transparency it provides.",
    author: "David Chen",
    role: "Senior Partner",
    firm: "Chen Legal Group",
    rating: 5,
  },
  {
    quote: "As a solo practitioner, LawFirm gives me enterprise-level tools at a price I can afford. It's been a game-changer for my practice.",
    author: "Jennifer Rodriguez",
    role: "Attorney at Law",
    firm: "Rodriguez Law Office",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block bg-emerald-100 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="font-outfit text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Trusted by Legal Professionals
          </h2>
          <p className="text-lg text-muted-foreground">
            See what other law firms are saying about LawFirm.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background rounded-2xl p-8 border hover:shadow-lg transition-shadow"
            >
              <Quote className="text-primary/20 mb-4" size={40} />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="text-amber-400 fill-amber-400" size={18} />
                ))}
              </div>

              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                  {testimonial.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.firm}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
