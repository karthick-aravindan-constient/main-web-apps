import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Heart } from 'lucide-react';
import WhatsAppCTA from './WhatsAppCTA';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-saffron-900 to-amber-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-saffron-400 rounded-full flex items-center justify-center">
                <span className="text-saffron-900 font-bold">ॐ</span>
              </div>
              <span className="font-serif font-bold text-xl">PITRU KARMA</span>
            </div>
            <p className="text-orange-100 leading-relaxed">
              Guiding souls on their sacred journey with tradition, empathy, and spiritual precision. 
              Serving Chennai and beyond with 24/7 compassionate care.
            </p>
            <div className="flex items-center space-x-2 text-orange-200">
              <Heart size={16} className="text-red-400" />
              <span className="text-sm italic">"The Journey Beyond Journey"</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gold-200">Quick Links</h3>
            <div className="space-y-2">
              {[
                { name: 'Our Services', path: '/services' },
                { name: 'Subscription Plans', path: '/subscriptions' },
                { name: 'NRI Services', path: '/nri-services' },
                { name: 'Pricing', path: '/pricing' },
                { name: 'About Us', path: '/about' },
                { name: 'Testimonials', path: '/testimonials' },
                { name: 'Vendor Registration', path: '/vendor-registration' },
              ].map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block text-orange-200 hover:text-gold-200 transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gold-200">Core Services</h3>
            <div className="space-y-2 text-orange-200">
              <p>• Immediate Response Team</p>
              <p>• Certified Vedic Rituals</p>
              <p>• Cremation Services</p>
              <p>• Post-Death Rituals</p>
              <p>• Virtual Puja Services</p>
              <p>• Astrology Consultations</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gold-200">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-green-400" />
                <div>
                  <p className="text-orange-200">24/7 Emergency</p>
                  <p className="font-semibold">+91 6381 928 351</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-green-400">
                  <WhatsAppCTA 
                    className="text-orange-200 hover:text-gold-200 bg-transparent hover:bg-transparent p-0 shadow-none text-sm"
                    message="Hello PITRU KARMA, I need assistance with funeral/ritual services."
                  />
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-blue-400" />
                <div>
                  <p className="text-orange-200">Email</p>
                  <p className="font-semibold">care@pitrukarma.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-red-400" />
                <div>
                  <p className="text-orange-200">Chennai HQ</p>
                  <p className="font-semibold">T. Nagar, Chennai</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock size={16} className="text-yellow-400" />
                <div>
                  <p className="text-orange-200">Available</p>
                  <p className="font-semibold">24/7 All Days</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-orange-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-orange-300 text-sm">
              © 2025 PITRU KARMA. All rights reserved. | Serving with devotion since inception.
            </div>
            <div className="flex space-x-6 text-sm text-orange-300">
              <Link to="/privacy" className="hover:text-gold-200 transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-gold-200 transition-colors duration-200">
                Terms of Service
              </Link>
              <Link to="/blog" className="hover:text-gold-200 transition-colors duration-200">
                Blog & Resources
              </Link>
              <Link to="/admin" className="hover:text-gold-200 transition-colors duration-200">
                Admin Portal
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;