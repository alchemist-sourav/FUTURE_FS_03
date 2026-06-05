import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';

const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 bg-cream min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif font-bold text-coffee-900 mb-4">Get in Touch</h1>
          <p className="text-coffee-600 max-w-2xl mx-auto">
            Have a question, feedback, or just want to say hi? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-10"
          >
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-coffee-50">
              <h3 className="text-2xl font-serif font-bold text-coffee-900 mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-coffee-50 text-coffee-600 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                    <FiMapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-coffee-900">Visit Us</h4>
                    <p className="text-coffee-600 mt-1">123 Marine Drive Road,<br/>Kochi, Kerala 682031<br/>India</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-coffee-50 text-coffee-600 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                    <FiPhone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-coffee-900">Call Us</h4>
                    <p className="text-coffee-600 mt-1">+91 98765 43210</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-coffee-50 text-coffee-600 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                    <FiMail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-coffee-900">Email Us</h4>
                    <p className="text-coffee-600 mt-1">hello@beanhaven.cafe</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-coffee-50 text-coffee-600 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                    <FiClock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-coffee-900">Opening Hours</h4>
                    <p className="text-coffee-600 mt-1">Mon - Fri: 7:00 AM - 9:00 PM<br/>Sat - Sun: 8:00 AM - 10:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-coffee-50">
              <h3 className="text-2xl font-serif font-bold text-coffee-900 mb-6">Send us a Message</h3>
              <form className="space-y-4">
                <div>
                  <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-xl border border-coffee-200 focus:border-coffee-500 focus:ring-2 focus:ring-coffee-200 outline-none transition-all bg-cream" />
                </div>
                <div>
                  <input type="email" placeholder="Your Email" className="w-full px-4 py-3 rounded-xl border border-coffee-200 focus:border-coffee-500 focus:ring-2 focus:ring-coffee-200 outline-none transition-all bg-cream" />
                </div>
                <div>
                  <textarea rows="4" placeholder="Your Message" className="w-full px-4 py-3 rounded-xl border border-coffee-200 focus:border-coffee-500 focus:ring-2 focus:ring-coffee-200 outline-none transition-all bg-cream resize-none"></textarea>
                </div>
                <button type="submit" className="w-full py-4 rounded-xl font-bold text-white bg-coffee-800 hover:bg-coffee-900 transition-colors shadow-md">
                  Send Message
                </button>
              </form>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 rounded-3xl overflow-hidden shadow-sm border border-coffee-50 relative bg-coffee-100 flex items-center justify-center">
              <div className="absolute inset-0">
                <iframe 
                  title="Google Maps Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d125745.86477884877!2d76.22384666572562!3d9.982236531985474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d514abec6bf%3A0xbd582caa5844192!2sKochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
