import React, { useState } from 'react';
import { Clock, Users, Video, Calendar, Star, MapPin, Phone, Heart } from 'lucide-react';

type CoreService = {
  title: string;
  description: string;
  image: string;
  features: string[];
  icon: any;
};

const ServicesPage = () => {
  const [selectedCoreService, setSelectedCoreService] = useState<CoreService | null>(null);
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Comprehensive Ritual Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            From immediate response to annual remembrance, we provide authentic Hindu after-death care 
            services with spiritual precision and cultural sensitivity.
          </p>
        </div>
      </section>

      {/* Core Offerings */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Core Offerings
            </h2>
            <p className="text-xl text-gray-600">
              Essential services for the sacred final journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                title: 'Immediate Response Team',
                description: 'Professional body preparation and emergency response available 24/7 across Chennai',
                icon: Clock,
                features: [
                  '24/7 Emergency Response',
                  'Professional Body Preparation',
                  'Transportation Services',
                  'Ice Box & Preservation',
                  'Documentation Assistance',
                  'Family Coordination'
                ],
                image: '/Immeadeatite response time.png'
              },
              {
                title: 'Certified Vedic Rituals',
                description: 'Authentic Hindu rituals performed by certified priests in Tamil, Telugu, Kannada traditions',
                icon: Star,
                features: [
                  'Certified Vedic Priests',
                  'Multi-language Support (Tamil, Telugu, Kannada)',
                  'Traditional Ritual Materials',
                  'Sacred Fire Ceremonies',
                  'Mantra Recitations',
                  'Family Guidance'
                ],
                image: '/Virtual Pooja.png'
              },
              {
                title: 'Cremation Services',
                description: 'Complete crematorium booking and management with traditional and electric options',
                icon: MapPin,
                features: [
                  'Electric Crematorium Booking',
                  'Traditional Pyre Arrangements',
                  'Crematorium Coordination',
                  'Ash Collection Services',
                  'River Immersion Arrangements',
                  'Memorial Setup'
                ],
                image: '/Creamtion Services.png'
              },
              {
                title: 'Complete Logistics',
                description: 'Comprehensive support including vehicles, garlands, obituary, and catering arrangements',
                icon: Users,
                features: [
                  'Vehicle Arrangements',
                  'Fresh Flower Garlands',
                  'Obituary Preparation & Publishing',
                  'Catering Services',
                  'Venue Arrangements',
                  'Photography/Videography'
                ],
                image: '/Complete logistics.png'
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-orange-50 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-slide-up cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedCoreService(service)}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-48 object-cover object-center hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center mb-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-saffron-100 text-saffron-600 rounded-full mr-4">
                      <service.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-gray-900">{service.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  <div className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-saffron-400 rounded-full mr-3 flex-shrink-0"></div>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Modal Popup for Core Offerings */}
          {selectedCoreService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
              <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 relative animate-fade-in">
                <button
                  className="absolute top-4 right-4 text-gray-500 hover:text-saffron-700 text-2xl font-bold"
                  onClick={() => setSelectedCoreService(null)}
                  aria-label="Close"
                >
                  &times;
                </button>
                <div className="flex flex-col items-center">
                  <img
                    src={selectedCoreService.image}
                    alt={selectedCoreService.title}
                    className="w-full max-w-xs h-auto object-contain rounded-lg mb-4"
                  />
                  <h3 className="text-2xl font-bold text-saffron-700 mb-2">{selectedCoreService.title}</h3>
                  <p className="text-gray-700 mb-4 text-center">{selectedCoreService.description}</p>
                  <ul className="space-y-2 mb-2">
                    {selectedCoreService.features.map((feature, idx) => (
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
        </div>
      </section>

      {/* Post-Death Rituals */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Post-Death Ritual Management
            </h2>
            <p className="text-xl text-gray-600">
              Complete spiritual journey from 9th day to annual Shraddha
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                day: '9th Day',
                ritual: 'Navami Shraddha',
                description: 'First major ritual marking the soul\'s initial transition',
                duration: '2-3 hours'
              },
              {
                day: '10th Day',
                ritual: 'Pangali Tharpanam ',
                description: 'Nithyavidhi Prabhudabali Visarjanam Shanti Homam Ananda Homam',
                duration: '4-5 hours'
              },
              {
                day: '11th Day',
                ritual: 'Ekoddishta',
                description: 'Athma Taking Sukshma Sariram and preparing for its journey Adhiya Masigam Annam Samarpithal',
                duration: '2 hours'
              },
              {
                day: '12th Day',
                ritual: 'Sapindikaranam',
                description: 'Pratham To Pitru. Joining the ancestors Shradham ',
                duration: '3-4 hours'
              },
              {
                day: '13th Day',
                ritual: 'Gruha Alangaram',
                description: 'Eiyal Goshti Sevagalam SharmaSlokam Sampardhya Bashnam',
                duration: '3-4 hours'
              },
             
              {
                day: 'Masiyams',
                ritual: 'Monthly Shradham ',
                description: 'Performing masiyams on the departed souls monthly thithi',
                duration: '2-3 hours'
              },
              {
                day: 'Mahalaya',
                ritual: 'Pitru Paksha',
                description: 'Sacred fortnight dedicated to ancestral worship',
                duration: 'Multi-day'
              },
              {
                day: 'Varshabdegam',
                ritual: 'Dosha Nivaran',
                description: 'Repeat of all rituals from 9th to 13th day ',
                duration: '2-4 hours for four days'
              },
            ].map((ritual, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-center mb-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-saffron-100 to-gold-100 rounded-full mb-3">
                    <Calendar className="w-8 h-8 text-saffron-600" />
                  </div>
                  <div className="text-lg font-bold text-saffron-700">{ritual.day}</div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">{ritual.ritual}</h3>
                <p className="text-sm text-gray-600 mb-3 text-center">{ritual.description}</p>
                <div className="text-center">
                  <span className="inline-flex items-center px-3 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full">
                    <Clock className="w-3 h-3 mr-1" />
                    {ritual.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value-Added Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Value-Added Services
            </h2>
            <p className="text-xl text-gray-600">
              Modern conveniences enhancing traditional practices
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Live Streaming Services',
                description: 'HD quality streaming for remote family members worldwide',
                icon: Video,
                features: [
                  'HD Live Streaming',
                  'Multi-camera Setup',
                  'Real-time Chat Support',
                  'Recording Services',
                  'Private YouTube Links',
                  'International Access'
                ],
                price: 'From ₹5,000'
              },
              {
                title: 'Virtual Zoom Rituals',
                description: 'Online participation with priest kit delivery for NRI families',
                icon: Users,
                features: [
                  'Zoom-based Ceremonies',
                  'Priest Kit Delivery',
                  'Step-by-step Guidance',
                  'Multi-timezone Support',
                  'Digital Certificates',
                  'Follow-up Support'
                ],
                price: 'From ₹8,000'
              },
              {
                title: 'Astrology Consultations',
                description: 'Expert guidance on Pitru Dosha, karma clearing, and remedies',
                icon: Star,
                features: [
                  'Pitru Dosha Analysis',
                  'Karmic Assessment',
                  'Remedial Solutions',
                  'Personalized Reports',
                  'Follow-up Sessions',
                  'Family Consultations'
                ],
                price: 'From ₹2,500'
              },
              {
                title: 'Shraddha Reminders',
                description: 'Automated calendar system with advance notifications',
                icon: Calendar,
                features: [
                  'Automated Reminders',
                  'Calendar Integration',
                  'SMS & Email Alerts',
                  'Preparation Checklists',
                  'Priest Booking',
                  'Material Delivery'
                ],
                price: 'From ₹1,200/year'
              },
              {
                title: 'Memorial Services',
                description: 'Creating lasting tributes and memorial arrangements',
                icon: Heart,
                features: [
                  'Photo Memorials',
                  'Digital Tributes',
                  'Memorial Plaques',
                  'Garden Memorials',
                  'Online Condolences',
                  'Annual Remembrance'
                ],
                price: 'From ₹3,000'
              },
              {
                title: '24/7 Support Helpline',
                description: 'Round-the-clock emotional and logistical support',
                icon: Phone,
                features: [
                  'Emergency Hotline',
                  'Grief Counseling',
                  'Ritual Guidance',
                  'Documentation Help',
                  'Multi-language Support',
                  'Family Coordination'
                ],
                price: 'Complimentary'
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-orange-50 rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-saffron-100 text-saffron-600 rounded-full mr-4">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                    {/* <p className="text-saffron-600 font-medium">{service.price}</p> */}
                  </div>
                </div>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <div className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-saffron-400 rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-saffron-600 to-gold-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-6">
            Need Our Services?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Contact our compassionate team for immediate assistance or to discuss your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="inline-flex items-center px-8 py-4 bg-white text-saffron-700 font-semibold rounded-lg hover:bg-orange-50 transition-all duration-200 shadow-lg">
              <Phone className="mr-2 w-5 h-5" />
              Emergency: +91 6381 928 351
            </button>
            <button className="inline-flex items-center px-8 py-4 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all duration-200 shadow-lg">
              <Users className="mr-2 w-5 h-5" />
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;