import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Calendar, Users, Heart, Star, Clock, Shield, MessageCircle } from 'lucide-react';
import WhatsAppCTA from '../components/WhatsAppCTA';

const HomePage = () => {
  return (
    <div className="animate-fade-in pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-saffron-50 via-orange-50 to-amber-50 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1191377/pexels-photo-1191377.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <div className="mb-6">
                <span className="inline-flex items-center px-4 py-2 bg-saffron-100 text-saffron-800 rounded-full text-sm font-medium">
                  <Heart className="w-4 h-4 mr-2 text-red-500" />
                  Chennai's Most Trusted After-Death Care
                </span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-serif font-bold text-gray-900 mb-6 leading-tight">
                The Path to{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-saffron-600 to-gold-600">
                  Moksha
                </span>
              </h1>
              <p className="text-xl text-gray-700 mb-4 font-medium">
                Guided with Tradition, Served with Empathy
              </p>
              <p className="text-lg text-saffron-600 mb-2 font-medium">
                पितृकर्मा मार्गः मोक्षाय
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Full-service Hindu funeral and ritual management. Chennai-based. NRI-friendly.
                Compassionate care when it matters most.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <WhatsAppCTA 
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-saffron-600 to-gold-600 text-white font-semibold rounded-lg hover:from-saffron-700 hover:to-gold-700 transition-all duration-200 shadow-lg hover:shadow-xl animate-glow"
                  message="🙏 I need assistance with Hindu funeral and ritual services. Please help me with booking."
                >
                  <span className="mr-2">Book Ritual</span>
                  <ArrowRight className="w-5 h-5" />
                </WhatsAppCTA>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 bg-white text-saffron-700 font-semibold rounded-lg border-2 border-saffron-600 hover:bg-saffron-50 transition-all duration-200 shadow-lg"
                >
                  <Phone className="mr-2 w-5 h-5" />
                  Talk to Us
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex items-center px-8 py-4 bg-transparent text-saffron-700 font-semibold rounded-lg border-2 border-saffron-300 hover:bg-saffron-50 transition-all duration-200"
                >
                  Explore Packages
                </Link>
              </div>
            </div>
            <div className="relative animate-slide-up">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/hero page.jpg"
                  alt="Traditional Hindu rituals"
                  className="w-full h-96 lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-saffron-900/30 to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-semibold text-gray-800">24/7 Available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, label: '5000+', sublabel: 'Families Served' },
              { icon: Star, label: '4.9/5', sublabel: 'Customer Rating' },
              { icon: Clock, label: '24/7', sublabel: 'Emergency Support' },
              { icon: Shield, label: '15+', sublabel: 'Years Experience' },
            ].map((stat, index) => (
              <div key={index} className="text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-saffron-100 to-gold-100 rounded-full mb-4">
                  <stat.icon className="w-8 h-8 text-saffron-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Comprehensive Care Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From immediate response to annual remembrance, we handle every aspect with spiritual precision and cultural sensitivity
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Immediate Response',
                description: 'Professional body preparation and emergency response team available 24/7',
                image: 'https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
                features: ['24/7 Emergency Team', 'Body Preparation', 'Transportation']
              },
              {
                title: 'Vedic Rituals',
                description: 'Certified priests conducting authentic rituals in Tamil, Telugu, Kannada traditions',
                image: 'https://images.pexels.com/photos/3881104/pexels-photo-3881104.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
                features: ['Certified Priests', 'Multi-language', 'Traditional Authentic']
              },
              {
                title: 'NRI Services',
                description: 'Virtual participation and international support for families worldwide',
                image: 'https://images.pexels.com/photos/4195342/pexels-photo-4195342.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
                features: ['Live Streaming', 'Virtual Participation', 'Global Support']
              },
              {
                title: 'Post-Death Rituals',
                description: 'Complete management of 9th to 13th day, 41st, 90th, and annual Shraddha',
                image: 'https://images.pexels.com/photos/1191377/pexels-photo-1191377.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
                features: ['Shraddha Services', 'Annual Reminders', 'Complete Management']
              },
              {
                title: 'Astrology Consultation',
                description: 'Expert guidance on Pitru Dosha, karma clearing, and spiritual remedies',
                image: 'https://images.pexels.com/photos/4040567/pexels-photo-4040567.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
                features: ['Pitru Dosha Analysis', 'Karma Clearing', 'Spiritual Remedies']
              },
              {
                title: 'Subscription Plans',
                description: 'Annual packages with reminders and prepaid services for peace of mind',
                image: 'https://images.pexels.com/photos/289586/pexels-photo-289586.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
                features: ['Annual Plans', 'Automatic Reminders', 'Prepaid Benefits']
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <div className="w-2 h-2 bg-saffron-400 rounded-full mr-3"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-saffron-600 to-gold-600 text-white font-semibold rounded-lg hover:from-saffron-700 hover:to-gold-700 transition-all duration-200 shadow-lg"
            >
              View All Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-saffron-600 to-gold-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-6">
            Need Immediate Assistance?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Our compassionate team is available 24/7 to guide you through this sacred journey with dignity and care.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="inline-flex items-center px-8 py-4 bg-white text-saffron-700 font-semibold rounded-lg hover:bg-orange-50 transition-all duration-200 shadow-lg">
              <Phone className="mr-2 w-5 h-5" />
              Call Emergency: +91 98765 43210
            </button>
            <WhatsAppCTA className="inline-flex items-center px-8 py-4 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all duration-200 shadow-lg">
              <MessageCircle className="mr-2 w-5 h-5" />
              WhatsApp Support
            </WhatsAppCTA>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;