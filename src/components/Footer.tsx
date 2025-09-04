
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-vizag-dark text-white">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Vizag Explorer</h3>
            <p className="text-sm text-gray-300">
              Discover the jewel of Andhra Pradesh with its pristine beaches, scenic hills, and rich cultural heritage.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm text-gray-300 hover:text-white">Home</Link></li>
              <li><Link to="/places" className="text-sm text-gray-300 hover:text-white">Places to Visit</Link></li>
              <li><Link to="/restaurants" className="text-sm text-gray-300 hover:text-white">Restaurants</Link></li>
              <li><Link to="/activities" className="text-sm text-gray-300 hover:text-white">Things to Do</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="text-sm text-gray-300">Email: info@vizagexplorer.com</li>
              <li className="text-sm text-gray-300">Phone: +91 9876543210</li>
              <li className="text-sm text-gray-300">Address: Visakhapatnam, Andhra Pradesh, India</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="text-gray-300 hover:text-white">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="#" className="text-gray-300 hover:text-white">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-300">&copy; {new Date().getFullYear()} Vizag Explorer. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
            <ul className="flex space-x-6">
              <li><Link to="/privacy" className="text-xs text-gray-300 hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-xs text-gray-300 hover:text-white">Terms of Service</Link></li>
              <li><Link to="/faq" className="text-xs text-gray-300 hover:text-white">FAQ</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
