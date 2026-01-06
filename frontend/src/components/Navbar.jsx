import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search } from 'lucide-react';
import { Button } from './ui/button';

const Navbar = ({ cartItemsCount }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
              <span className="text-2xl text-white font-bold">S</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent" style={{ fontFamily: 'Playfair Display, serif' }}>
              SweetHeaven
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-base font-medium transition-colors duration-300 hover:text-amber-600 ${
                isActive('/') ? 'text-amber-600' : 'text-gray-700'
              }`}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className={`text-base font-medium transition-colors duration-300 hover:text-amber-600 ${
                isActive('/shop') ? 'text-amber-600' : 'text-gray-700'
              }`}
            >
              Shop
            </Link>
            <Link
              to="/about"
              className={`text-base font-medium transition-colors duration-300 hover:text-amber-600 ${
                isActive('/about') ? 'text-amber-600' : 'text-gray-700'
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`text-base font-medium transition-colors duration-300 hover:text-amber-600 ${
                isActive('/contact') ? 'text-amber-600' : 'text-gray-700'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:flex text-gray-700 hover:text-amber-600 hover:bg-amber-50 transition-colors duration-300"
            >
              <Search className="h-5 w-5" />
            </Button>
            <Link to="/cart">
              <Button
                variant="ghost"
                size="icon"
                className="relative text-gray-700 hover:text-amber-600 hover:bg-amber-50 transition-colors duration-300"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                    {cartItemsCount}
                  </span>
                )}
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-amber-100 shadow-lg">
          <div className="px-4 py-6 space-y-4">
            <Link
              to="/"
              className={`block text-base font-medium transition-colors duration-300 hover:text-amber-600 ${
                isActive('/') ? 'text-amber-600' : 'text-gray-700'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className={`block text-base font-medium transition-colors duration-300 hover:text-amber-600 ${
                isActive('/shop') ? 'text-amber-600' : 'text-gray-700'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Shop
            </Link>
            <Link
              to="/about"
              className={`block text-base font-medium transition-colors duration-300 hover:text-amber-600 ${
                isActive('/about') ? 'text-amber-600' : 'text-gray-700'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`block text-base font-medium transition-colors duration-300 hover:text-amber-600 ${
                isActive('/contact') ? 'text-amber-600' : 'text-gray-700'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
