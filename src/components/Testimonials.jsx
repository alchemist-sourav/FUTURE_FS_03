import { motion } from 'framer-motion';
import { testimonialsData } from '../data/testimonialsData';
import { FiStar } from 'react-icons/fi';

const Testimonials = () => {
  return (
    <section className="py-20 bg-coffee-900 text-white relative overflow-hidden">
      {/* Decorative bg elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-coffee-800 rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-coffee-800 rounded-full blur-3xl opacity-50 translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-coffee-300 uppercase tracking-wider text-sm font-semibold">Testimonials</span>
          <h2 className="text-4xl font-serif font-bold mt-2">What Our Customers Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonialsData.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-coffee-800/50 backdrop-blur-sm p-8 rounded-2xl border border-coffee-700"
            >
              <div className="flex text-gold mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="fill-current" />
                ))}
              </div>
              <p className="text-coffee-100 italic mb-6 text-sm leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full border-2 border-coffee-600 mr-4"
                />
                <div>
                  <h4 className="font-serif font-semibold">{testimonial.name}</h4>
                  <p className="text-coffee-400 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
