import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-amber-50 to-white border-t border-amber-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                <span className="text-xl text-white font-bold">S</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent" style={{ fontFamily: 'Playfair Display, serif' }}>
                SweetHeaven
              </span>
            </div>
            <p className="text-gray-600 text-sm">
              Delivering premium sweets from around the world to your doorstep. Quality, tradition, and taste in every bite.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors duration-300">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors duration-300">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors duration-300">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/shop" className="text-gray-600 hover:text-amber-600 transition-colors duration-300 text-sm">
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 hover:text-amber-600 transition-colors duration-300 text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-amber-600 transition-colors duration-300 text-sm">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors duration-300 text-sm">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors duration-300 text-sm">
                  Shipping Information
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors duration-300 text-sm">
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors duration-300 text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors duration-300 text-sm">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-sm text-gray-600">
                <MapPin className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <span>123 Sweet Street, Confectionery Plaza, London, UK</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-600">
                <Phone className="h-5 w-5 text-amber-600 flex-shrink-0" />
                <span>+44 20 1234 5678</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-600">
                <Mail className="h-5 w-5 text-amber-600 flex-shrink-0" />
                <span>hello@sweetheaven.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-amber-200 text-center">
          <p className="text-sm text-gray-600">
            &copy; {new Date().getFullYear()} SweetHeaven. All rights reserved. Crafted with love for sweet lovers worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
