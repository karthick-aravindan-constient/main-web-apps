import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Calendar, Users, Heart, Star, Clock, Shield, MessageCircle, CheckCircle, CreditCard } from 'lucide-react';
import WhatsAppCTA from '../components/WhatsAppCTA';

type Service = {
  title: string;
  description: string;
  image: string;
  features: string[];
};

const HomePage = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const services = [
    {
      title: 'Immediate Response',
      description: 'Professional body preparation and emergency response team available 24/7',
      image: '/Immeadeatite response time.png',
      features: ['24/7 Emergency Team', 'Body Preparation', 'Transportation']
    },
    {
      title: 'Vedic Rituals',
      description: 'Certified priests conducting authentic rituals in Tamil, Telugu, Kannada traditions',
      image: '/vedic_rituals_fire.png',
      features: ['Certified Priests', 'Multi-language', 'Traditional Authentic']
    },
    {
      title: 'NRI Services',
      description: 'Virtual participation and international support for families worldwide',
      image: '/Remote view.png',
      features: ['Live Streaming', 'Virtual Participation', 'Global Support']
    },
    {
      title: 'Post-Death Rituals',
      description: 'Complete management of 9th to 13th day, 41st, 90th, and annual Shraddha',
      image: '/9th Day.png',
      features: ['Shraddha Services', 'Annual Reminders', 'Complete Management']
    },
    {
      title: 'Astrology Consultation',
      description: 'Expert guidance on Pitru Dosha, karma clearing, and spiritual remedies',
      image: '/Astrolgy support.png',
      features: ['Pitru Dosha Analysis', 'Karma Clearing', 'Spiritual Remedies']
    },
    {
      title: 'Subscription Plans',
      description: 'Annual packages with reminders and prepaid services for peace of mind',
      image: '/Complete logistics.png',
      features: ['Annual Plans', 'Automatic Reminders', 'Prepaid Benefits']
    },
  ];

  return (
    <div className="animate-fade-in pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-saffron-50 via-orange-50 to-amber-50 py-20 lg:py-32 overflow-hidden">
        {/* <div className="absolute inset-0 bg-[url('/About.png')] bg-cover bg-center opacity-10"></div> */}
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
                {/* <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 bg-white text-saffron-700 font-semibold rounded-lg border-2 border-saffron-600 hover:bg-saffron-50 transition-all duration-200 shadow-lg"
                >
                  <Phone className="mr-2 w-5 h-5" />
                  Talk to Us
                </Link> */}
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
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-saffron-900/30 to-transparent"></div>
              </div>
              {/* <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-semibold text-gray-800">e</span>
                </div>
              </div> */}
            </div>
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
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-slide-up cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedService(service)}
              >
                <div className="overflow-hidden bg-white flex items-center justify-center" style={{height: '220px'}}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-auto object-contain object-center "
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
          {/* Modal Popup */}
          {selectedService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
              <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 relative animate-fade-in">
                <button
                  className="absolute top-4 right-4 text-gray-500 hover:text-saffron-700 text-2xl font-bold"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close"
                >
                  &times;
                </button>
                <div className="flex flex-col items-center">
                  <img
                    src={selectedService.image}
                    alt={selectedService.title}
                    className="w-full max-w-xs h-auto object-contain rounded-lg mb-4"
                  />
                  <h3 className="text-2xl font-bold text-saffron-700 mb-2">{selectedService.title}</h3>
                  <p className="text-gray-700 mb-4 text-center">{selectedService.description}</p>
                  <ul className="space-y-2 mb-2">
                    {selectedService.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-saffron-400 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
          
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

      {/* Mahalaya Sraddham Special Section */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="mb-4">
                  <span className="inline-flex items-center px-4 py-2 bg-saffron-100 text-saffron-800 rounded-full text-sm font-medium">
                    <Calendar className="w-4 h-4 mr-2" />
                    September 8-21, 2025
                  </span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-6">
                  Mahalaya Śrāddham 2025
                  <span className="block text-xl text-saffron-600 mt-2">
                    पितृ पक्ष - Sacred Ancestral Worship
                  </span>
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  A simplified alternative to traditional Parvana Śrāddha. Perform sacred offerings 
                  to Brahmins with complete Vedic accuracy. Duration: 20-30 minutes.
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">At your home with expert Vadhiyar guidance</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">At sacred Theerthams near your home</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Remote participation for NRI families</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                  <Link
                    to="/mahalaya-sraddham"
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-saffron-600 to-gold-600 text-white font-semibold rounded-lg hover:from-saffron-700 hover:to-gold-700 transition-all duration-200 shadow-lg"
                  >
                    <Calendar className="mr-2 w-5 h-5" />
                    Learn More
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                  <a
                    href="https://rzp.io/rzp/83Ssa4VN"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 bg-white text-saffron-700 font-semibold rounded-lg border-2 border-saffron-600 hover:bg-saffron-50 transition-all duration-200 shadow-lg"
                  >
                    <CreditCard className="mr-2 w-5 h-5" />
                    Book Now
                  </a>
                </div>
              </div>
              <div className="text-center">
                <div className="mb-6">
                  <div className="relative rounded-xl overflow-hidden shadow-lg mb-4">
                    <iframe
                      width="100%"
                      height="200"
                      src="https://www.youtube.com/embed/U96SHP8dfrM"
                      title="Mahalaya Sraddham Services - PITRU KARMA"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="rounded-xl"
                    ></iframe>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Watch our guide to understand the sacred Mahalaya Sraddham process
                  </p>
                </div>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-saffron-100 to-gold-100 rounded-full mb-4">
                  <Star className="w-8 h-8 text-saffron-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Sacred Dates</h3>
                <p className="text-gray-600 mb-3 text-sm">
                  September 8-21, 2025 (Mahalaya Amavasya)
                </p>
                <div className="text-xs text-saffron-600 font-medium">
                  Limited slots available
                </div>
              </div>
            </div>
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
              Emergency: +91 6381 928 351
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