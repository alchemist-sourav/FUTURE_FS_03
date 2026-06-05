import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Features from '../components/Features';
import ProductCard from '../components/ProductCard';
import Testimonials from '../components/Testimonials';
import { menuData } from '../data/menuData';

const Home = () => {
  const popularItems = menuData.filter(item => item.popular).slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      <Features />
      
      {/* Popular Products Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-coffee-500 uppercase tracking-wider text-sm font-semibold">Our Favorites</span>
              <h2 className="text-4xl font-serif font-bold text-coffee-900 mt-2">Popular Menu Items</h2>
            </div>
            <a href="/menu" className="hidden md:inline-block text-coffee-600 font-medium hover:text-coffee-800 transition-colors border-b-2 border-coffee-200 hover:border-coffee-800 pb-1">
              View Full Menu &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularItems.map((item, index) => (
              <ProductCard key={item.id} product={item} index={index} />
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <a href="/menu" className="inline-block bg-coffee-800 text-white px-8 py-3 rounded-full font-medium hover:bg-coffee-700 transition-colors">
              View Full Menu
            </a>
          </div>
        </div>
      </section>

      <Testimonials />
    </motion.div>
  );
};

export default Home;
