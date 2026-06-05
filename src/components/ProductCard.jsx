import { motion } from 'framer-motion';

const ProductCard = ({ product, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-coffee-50 group flex flex-col h-full"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.popular && (
          <span className="absolute top-4 right-4 bg-gold text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
            Popular
          </span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-serif text-xl font-bold text-coffee-900">{product.name}</h3>
          <span className="font-medium text-coffee-600 bg-coffee-50 px-2 py-1 rounded-md text-sm">{product.price}</span>
        </div>
        <p className="text-coffee-500 text-sm mb-4 flex-grow">{product.description}</p>
        <button className="w-full py-2.5 rounded-xl border border-coffee-200 text-coffee-700 font-medium hover:bg-coffee-600 hover:text-white hover:border-coffee-600 transition-colors mt-auto">
          Order Now
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
