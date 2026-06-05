import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { menuData } from '../data/menuData';
import ProductCard from '../components/ProductCard';

const Menu = () => {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filteredMenu = menuData.filter(item => {
    const matchesFilter = filter === 'all' || item.category === filter;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                          item.description.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 bg-cream min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-serif font-bold text-coffee-900 mb-4">Our Menu</h1>
          <p className="text-coffee-600 max-w-2xl mx-auto">
            Explore our carefully curated selection of artisanal coffees and freshly baked goods.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex bg-white p-1 rounded-xl shadow-sm border border-coffee-100">
            {['all', 'coffee', 'food'].map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-lg font-medium capitalize transition-all ${
                  filter === category 
                    ? 'bg-coffee-800 text-white shadow-md' 
                    : 'text-coffee-600 hover:text-coffee-900 hover:bg-coffee-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="w-full md:w-72">
            <input
              type="text"
              placeholder="Search menu..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-5 py-3 rounded-xl border border-coffee-200 focus:border-coffee-500 focus:ring-2 focus:ring-coffee-200 outline-none transition-all shadow-sm bg-white"
            />
          </div>
        </div>

        {/* Menu Grid */}
        {filteredMenu.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            <AnimatePresence>
              {filteredMenu.map((item, index) => (
                <ProductCard key={item.id} product={item} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-20 text-coffee-500">
            <p className="text-xl">No items found matching your search.</p>
            <button 
              onClick={() => {setSearch(''); setFilter('all');}}
              className="mt-4 text-coffee-800 underline hover:text-coffee-600"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Menu;
