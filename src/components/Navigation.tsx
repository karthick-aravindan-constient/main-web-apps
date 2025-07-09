import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import WhatsAppCTA from './WhatsAppCTA';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'NRI', path: '/nri-services' },
    { name: 'Network', path: '/network' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Blog', path: '/blog' },
    // { name: 'Contact', path: '/contact' },
    { name: 'Join Network', path: '/vendor-registration' },
  ];

  
  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-lg fixed top-0 w-full z-50 border-b border-saffron-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="/WhatsApp Image 2025-06-25 at 11.21.29_07494c74.jpg" 
              alt="PITRU KARMA Logo" 
              className="w-14 h-14 object-contain"
            />
            <div className="flex flex-col">
              <span className="font-serif font-bold text-xl text-saffron-800">PITRU KARMA</span>
              
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'bg-saffron-100 text-saffron-800'
                    : item.name === 'Join Network'
                    ? 'text-saffron-700 hover:bg-saffron-50 hover:text-saffron-800 border border-saffron-200'
                    : 'text-gray-700 hover:bg-saffron-50 hover:text-saffron-700'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Contact Buttons */}
          <div className="hidden md:flex items-center space-x-2">
            <WhatsAppCTA className="text-sm px-4 py-2" />
            {/* <button className="flex items-center space-x-1 bg-saffron-600 text-white px-4 py-2 rounded-lg hover:bg-saffron-700 transition-colors duration-200"> */}
              {/* <Phone size={16} /> */}
              {/* <span className="text-sm">24/7 Support</span> */}
            {/* </button> */}
          </div>


          
          

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-gray-600 hover:text-saffron-600 hover:bg-saffron-50"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-saffron-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'bg-saffron-100 text-saffron-800'
                      : item.name === 'Join Network'
                      ? 'text-saffron-700 hover:bg-saffron-50 hover:text-saffron-800 border border-saffron-200'
                      : 'text-gray-700 hover:bg-saffron-50 hover:text-saffron-700'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 space-y-2">
                <WhatsAppCTA className="w-full justify-center" />
                <button className="w-full flex items-center justify-center space-x-1 bg-saffron-600 text-white px-4 py-2 rounded-lg hover:bg-saffron-700 transition-colors duration-200">
                  <Phone size={16} />
                  <span>24/7 Support</span>
                </button>
              </div>
            </div>
          </div>
        )}

      
      </div>
    </nav>
  );
};

export default Navigation;