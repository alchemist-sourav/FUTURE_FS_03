import { motion } from 'framer-motion';
import BookingForm from '../components/BookingForm';

const Booking = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 bg-cream min-h-screen relative"
    >
      {/* Background decorative image */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none bg-[url('https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center bg-fixed"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <BookingForm />
      </div>
    </motion.div>
  );
};

export default Booking;
