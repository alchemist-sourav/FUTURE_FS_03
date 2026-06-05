import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-gold tracking-[0.2em] uppercase text-sm font-semibold mb-4 block">
            Welcome to Kochi's Finest
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-white font-bold mb-6 leading-tight">
            Where Every Cup <br/> Tells a Story.
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
            Experience artisanal coffee, fresh-baked pastries, and a welcoming atmosphere in the heart of the city. Your perfect daily escape.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/menu" 
              className="bg-coffee-600 text-white px-8 py-3 rounded-full font-medium hover:bg-coffee-500 transition-colors w-full sm:w-auto"
            >
              Explore Menu
            </Link>
            <Link 
              to="/booking" 
              className="bg-transparent border border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-coffee-900 transition-colors w-full sm:w-auto"
            >
              Book a Table
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
