import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiTwitter, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-coffee-900 text-coffee-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-3xl font-bold text-white">
                Bean Haven<span className="text-coffee-400">.</span>
              </span>
            </Link>
            <p className="text-coffee-300 text-sm leading-relaxed max-w-xs">
              Brewing moments of joy in the heart of Kochi. Your perfect escape for premium coffee, fresh bakes, and great conversations.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-white transition-colors"><FiInstagram size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><FiFacebook size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><FiTwitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links Col */}
          <div>
            <h4 className="text-white font-serif font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-coffee-300">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/menu" className="hover:text-white transition-colors">Menu</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/booking" className="hover:text-white transition-colors">Book a Table</Link></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-white font-serif font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3 text-coffee-300 text-sm">
              <li className="flex items-start">
                <FiMapPin className="mr-3 mt-1 flex-shrink-0" />
                <span>123 Marine Drive Road,<br />Kochi, Kerala 682031<br />India</span>
              </li>
              <li className="flex items-center">
                <FiPhone className="mr-3 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <FiMail className="mr-3 flex-shrink-0" />
                <span>hello@beanhaven.cafe</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours Col */}
          <div>
            <h4 className="text-white font-serif font-semibold text-lg mb-4">Opening Hours</h4>
            <ul className="space-y-2 text-coffee-300 text-sm">
              <li className="flex justify-between border-b border-coffee-800 pb-2">
                <span>Mon - Fri</span>
                <span>7:00 AM - 9:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-coffee-800 pb-2">
                <span>Saturday</span>
                <span>8:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between pb-2">
                <span>Sunday</span>
                <span>8:00 AM - 8:00 PM</span>
              </li>
            </ul>
          </div>
          
        </div>

        <div className="border-t border-coffee-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-coffee-400">
          <p>&copy; {new Date().getFullYear()} Bean Haven Café. All rights reserved.</p>
          <div className="space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
