import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 bg-cream min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-coffee-500 uppercase tracking-wider text-sm font-semibold">Our Story</span>
          <h1 className="text-5xl font-serif font-bold text-coffee-900 mt-2">More Than Just Coffee</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gold/20 rounded-3xl transform translate-x-4 translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Barista making coffee" 
              className="relative z-10 rounded-3xl shadow-xl w-full object-cover h-[500px]"
            />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-coffee-700 leading-relaxed"
          >
            <p className="text-xl font-medium text-coffee-900">
              Founded in 2021, Bean Haven Café began with a simple mission: to create a space where the community can gather over exceptional coffee and food.
            </p>
            <p>
              Nestled in the vibrant heart of Kochi, we are passionate about the art of coffee making. We source our beans ethically from the finest estates in Chikmagalur and roast them in small batches to ensure maximum flavor in every cup.
            </p>
            <p>
              But we are more than just a place to get your morning caffeine fix. Our in-house bakers start their day before sunrise to craft artisanal breads, pastries, and cakes that perfectly complement our beverage menu.
            </p>
            
            <div className="pt-6 grid grid-cols-2 gap-6 border-t border-coffee-200 mt-8">
              <div>
                <h3 className="font-serif font-bold text-2xl text-coffee-900 mb-2">Our Mission</h3>
                <p className="text-sm">To fuel your day with premium quality and unparalleled warmth.</p>
              </div>
              <div>
                <h3 className="font-serif font-bold text-2xl text-coffee-900 mb-2">Our Vision</h3>
                <p className="text-sm">To be Kochi's most loved community space for coffee enthusiasts.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Team Section */}
        <div className="mt-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-coffee-900">Meet The Artisans</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: "Arun Kumar", role: "Head Roaster", img: "https://images.unsplash.com/photo-1583336214534-11882cd55106?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
              { name: "Meera Nair", role: "Head Pastry Chef", img: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
              { name: "Kiran Thomas", role: "Lead Barista", img: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" }
            ].map((member, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center group"
              >
                <div className="relative mb-6 mx-auto w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-serif font-bold text-xl text-coffee-900">{member.name}</h3>
                <p className="text-coffee-500">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
