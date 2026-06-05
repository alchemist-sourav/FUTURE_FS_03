import { motion } from 'framer-motion';

const galleryImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", colSpan: "md:col-span-2", rowSpan: "md:row-span-2" },
  { id: 2, src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", colSpan: "col-span-1", rowSpan: "row-span-1" },
  { id: 3, src: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", colSpan: "col-span-1", rowSpan: "row-span-1" },
  { id: 4, src: "https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", colSpan: "col-span-1", rowSpan: "md:row-span-2" },
  { id: 5, src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", colSpan: "md:col-span-2", rowSpan: "row-span-1" },
  { id: 6, src: "https://images.unsplash.com/photo-1445116572658-220740702852?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", colSpan: "col-span-1", rowSpan: "row-span-1" },
  { id: 7, src: "https://images.unsplash.com/photo-1507133750076-a664426543ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", colSpan: "md:col-span-2", rowSpan: "md:row-span-2" },
  { id: 8, src: "https://images.unsplash.com/photo-1495474472205-51f8ba81829f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", colSpan: "col-span-1", rowSpan: "row-span-1" },
];

const Gallery = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 bg-cream min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-serif font-bold text-coffee-900 mb-4">Our Gallery</h1>
          <p className="text-coffee-600 max-w-2xl mx-auto">
            A visual journey through the Bean Haven experience. From our aesthetic interiors to our handcrafted delights.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-4 gap-4 auto-rows-[250px]">
          {galleryImages.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`${img.colSpan} ${img.rowSpan} overflow-hidden rounded-2xl group relative shadow-sm`}
            >
              <div className="absolute inset-0 bg-coffee-900/0 group-hover:bg-coffee-900/20 transition-colors z-10 duration-300"></div>
              <img 
                src={img.src} 
                alt={`Gallery image ${img.id}`} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Gallery;
