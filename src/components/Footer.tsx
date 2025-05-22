
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Footer = () => {
  return (
    <footer className="bg-threadverse-dark text-white pt-12 pb-6">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Newsletter */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xl font-bold">Join the Vibe</h3>
            <p className="text-gray-300">Subscribe to get exclusive offers, early access, and Gen-Z content you'll love.</p>
            <div className="flex">
              <Input 
                placeholder="Your email" 
                className="rounded-r-none bg-threadverse-dark bg-opacity-40 border-gray-700 text-white" 
              />
              <Button className="rounded-l-none bg-threadverse-purple hover:bg-opacity-90">
                Subscribe
              </Button>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-bold mb-4">Shop</h3>
            <ul className="space-y-2">
              <li><Link to="/women" className="text-gray-300 hover:text-white">Women</Link></li>
              <li><Link to="/men" className="text-gray-300 hover:text-white">Men</Link></li>
              <li><Link to="/kids" className="text-gray-300 hover:text-white">Kids</Link></li>
              <li><Link to="/collections" className="text-gray-300 hover:text-white">Collections</Link></li>
              <li><Link to="/new-arrivals" className="text-gray-300 hover:text-white">New Arrivals</Link></li>
            </ul>
          </div>
          
          {/* Policies */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-bold mb-4">Policies</h3>
            <ul className="space-y-2">
              <li><Link to="/returns" className="text-gray-300 hover:text-white">Returns & Exchanges</Link></li>
              <li><Link to="/shipping" className="text-gray-300 hover:text-white">Shipping Info</Link></li>
              <li><Link to="/privacy" className="text-gray-300 hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-gray-300 hover:text-white">Terms & Conditions</Link></li>
              <li><Link to="/faq" className="text-gray-300 hover:text-white">FAQ</Link></li>
            </ul>
          </div>
          
          {/* Company */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-bold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-white">About Us</Link></li>
              <li><Link to="/careers" className="text-gray-300 hover:text-white">Careers</Link></li>
              <li><Link to="/sustainability" className="text-gray-300 hover:text-white">Sustainability</Link></li>
              <li><Link to="/stores" className="text-gray-300 hover:text-white">Store Locator</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white">Contact Us</Link></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-bold mb-4">Connect</h3>
            <div className="flex space-x-3 mb-4">
              <Button variant="ghost" size="icon" className="rounded-full border border-gray-700 hover:bg-threadverse-purple">
                <Instagram size={18} />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full border border-gray-700 hover:bg-threadverse-purple">
                <Facebook size={18} />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full border border-gray-700 hover:bg-threadverse-purple">
                <Twitter size={18} />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full border border-gray-700 hover:bg-threadverse-purple">
                <Youtube size={18} />
              </Button>
            </div>
            <div className="space-y-2">
              <div className="flex items-center">
                <Mail size={16} className="mr-2" />
                <a href="mailto:hello@threadverse.com" className="text-gray-300 hover:text-white">hello@threadverse.com</a>
              </div>
              <div className="flex items-center">
                <Phone size={16} className="mr-2" />
                <a href="tel:+919876543210" className="text-gray-300 hover:text-white">+91 98765 43210</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-6 border-t border-gray-800 text-sm text-gray-400 flex flex-col md:flex-row justify-between items-center">
          <p>© 2025 ThreadVerse. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-4">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms of Service</Link>
            <Link to="/cookie-policy" className="hover:text-white">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
