import { motion } from 'framer-motion';
import { FiCoffee, FiWifi, FiSunrise, FiBriefcase } from 'react-icons/fi';

const features = [
  {
    icon: <FiCoffee size={32} />,
    title: 'Premium Coffee',
    description: 'Ethically sourced beans, roasted to perfection and brewed with passion.'
  },
  {
    icon: <FiSunrise size={32} />,
    title: 'Fresh Bakery',
    description: 'Artisanal breads and pastries baked fresh in-house every single morning.'
  },
  {
    icon: <FiWifi size={32} />,
    title: 'Free High-Speed WiFi',
    description: 'Stay connected with reliable, fast internet perfect for remote workers.'
  },
  {
    icon: <FiBriefcase size={32} />,
    title: 'Comfortable Workspace',
    description: 'Ergonomic seating, ample power outlets, and a quiet, inspiring atmosphere.'
  }
];

const Features = () => {
  return (
    <section className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-coffee-500 uppercase tracking-wider text-sm font-semibold">Why Choose Us</span>
          <h2 className="text-4xl font-serif font-bold text-coffee-900 mt-2">More Than Just a Café</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-coffee-100 hover:shadow-md transition-shadow text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-coffee-50 text-coffee-600 mb-6 group-hover:bg-coffee-600 group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-coffee-900 mb-3">{feature.title}</h3>
              <p className="text-coffee-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
