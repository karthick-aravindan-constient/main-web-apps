import { useState } from 'react';
import { Calendar, Clock, Users, MapPin, Star, Heart, CheckCircle, Phone, MessageCircle, Home, CreditCard } from 'lucide-react';
import WhatsAppCTA from '../components/WhatsAppCTA';
import { trackPaymentClick, trackWhatsAppClick, trackMahalayaSraddhamInterest } from '../lib/analytics';

type ThithiDate = {
  date: string;
  thithi: string;
  significance?: string;
};

type ServiceOption = {
  title: string;
  description: string;
  features: string[];
  icon: any;
  price?: string;
};

const MahalayaSraddhamPage = () => {
  const [selectedService, setSelectedService] = useState<ServiceOption | null>(null);

  const thithiDates: ThithiDate[] = [
    { date: '8th Sept', thithi: 'Prathamai Thithi' },
    { date: '9th Sept', thithi: 'Dwitiya Thithi' },
    { date: '10th Sept', thithi: 'Tritiyai Thithi' },
    { date: '11th Sept', thithi: 'Chaturthi Thithi' },
    { date: '12th Sept', thithi: 'Panchami Thithi & Shashthi Thithi', significance: 'Maha Bharani Thithi' },
    { date: '13th Sept', thithi: 'Saptami Thithi' },
    { date: '14th Sept', thithi: 'Ashtami Thithi', significance: 'Madhyashtami' },
    { date: '15th Sept', thithi: 'Navami Thithi' },
    { date: '16th Sept', thithi: 'Dashami Thithi' },
    { date: '18th Sept', thithi: 'Dwadashi Thithi' },
    { date: '19th Sept', thithi: 'Trayodashi Thithi' },
    { date: '20th Sept', thithi: 'Chaturdashi Thithi' },
    { date: '21st Sept', thithi: 'Sarva Pitru Amavasya', significance: 'Mahalaya Amavasya' },
  ];

  const serviceOptions: ServiceOption[] = [
    {
      title: 'At Your Home',
      description: 'Personal guidance from our expert Vadhiyar in the comfort of your home',
      icon: Home,
      features: [
        'Expert Vadhiyar guidance',
        'All materials arranged by us',
        'Complete Vedic accuracy',
        'Personalized attention',
        'Flexible timing',
        'No preparation stress'
      ]
    },
    {
      title: 'At Sacred Theerthams',
      description: 'Perform the ritual at sacred water bodies near your home in the city',
      icon: MapPin,
      features: [
        'Sacred location benefits',
        'Experienced Vadhiyars',
        'All materials provided',
        'Vedic accuracy guaranteed',
        'City convenience',
        'Spiritual atmosphere'
      ]
    },
    {
      title: 'Remote Participation (NRI)',
      description: 'Live streaming service for families abroad with complete ritual participation',
      icon: Users,
      features: [
        'HD live streaming',
        'Real-time interaction',
        'Priest kit delivery',
        'Step-by-step guidance',
        'Multi-timezone support',
        'Digital certificates'
      ]
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6">
            <span className="inline-flex items-center px-4 py-2 bg-saffron-100 text-saffron-800 rounded-full text-sm font-medium">
              <Calendar className="w-4 h-4 mr-2" />
              September 8-21, 2025
            </span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-serif font-bold text-gray-900 mb-6 leading-tight">
            Mahalaya Śrāddham
            <span className="block text-2xl lg:text-3xl text-saffron-600 mt-2">
              पितृ पक्ष 2025
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed">
            A sacred ceremony performed annually in reverence to one's departed ancestors (Pitṛus). 
            During Mahalaya Paksha, offerings made with devotion bring blessings, remove Pitru Dosha, 
            and ensure peace for the souls of forefathers.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a
              href="https://rzp.io/rzp/83Ssa4VN"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackPaymentClick('mahalaya_sraddham_hero');
                trackMahalayaSraddhamInterest();
              }}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-saffron-600 to-gold-600 text-white font-semibold rounded-lg hover:from-saffron-700 hover:to-gold-700 transition-all duration-200 shadow-lg"
            >
              <span className="mr-2">Book Mahalaya Sraddham</span>
              <Calendar className="w-5 h-5" />
            </a>
            <WhatsAppCTA 
              className="inline-flex items-center px-8 py-4  text-saffron-700 font-semibold rounded-lg border-2 border-saffron-300 hover:bg-saffron-50 transition-all duration-200"
              message="🙏 I'm interested in Mahalaya Sraddham services for 2025. Please provide more details."
              onClick={() => trackWhatsAppClick('mahalaya_sraddham_hero')}
            >
              <Phone className="mr-2 w-5 h-5" />
              Call: +91 6381 928 351
            </WhatsAppCTA>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              {/* Mahalaya Sraddham Image */}
              <div className="mb-8">
                <img
                  src="/Mahayala Srardham.jpeg"
                  alt="Mahalaya Sraddham - Traditional offerings including rice, dal, bananas, and nutmeg"
                  className="w-full h-full object-cover rounded-xl shadow-lg"
                />
              </div>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-6">
                Simplified Alternative to Traditional Parvana Śrāddha
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Mahalaya Śrāddham offers a simplified alternative to the traditional Parvana Śrāddha. 
                It is performed by offering Arisi (rice), Paruppu (dal), Vazhakkai (raw banana), 
                and bananas to one, two, five, or more Brahmins, based on one's capacity.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Calendar className="w-6 h-6 text-saffron-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Duration</h3>
                    <p className="text-gray-600">September 8-21, 2025 (Amavasya)</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-6 h-6 text-saffron-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Ritual Duration</h3>
                    <p className="text-gray-600">Approximately 20-30 minutes</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Star className="w-6 h-6 text-saffron-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Special Manner</h3>
                    <p className="text-gray-600">Conducted with complete Vedic accuracy</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="animate-slide-up">
              <div className="bg-gradient-to-br from-saffron-50 to-orange-50 rounded-xl p-8">
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6 text-center">
                  Mahalaya Paksha 2025
                </h3>
                <div className="space-y-3">
                  {thithiDates.map((thithi, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
                      <div>
                        <span className="font-semibold text-gray-900">{thithi.date}</span>
                        <div className="text-sm text-gray-600">{thithi.thithi}</div>
                        {thithi.significance && (
                          <div className="text-xs text-saffron-600 font-medium">{thithi.significance}</div>
                        )}
                      </div>
                      <div className="w-3 h-3 bg-saffron-400 rounded-full"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Options */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Places to Perform Mahalaya Śrāddham
            </h2>
            <p className="text-xl text-gray-600">
              Choose the option that best suits your family's needs and location
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceOptions.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-slide-up cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedService(service)}
              >
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-saffron-100 text-saffron-600 rounded-full mr-4">
                      <service.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video and Payment Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* YouTube Video */}
            <div className="animate-slide-up">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                Watch Our Mahalaya Sraddham Guide
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Learn more about our Mahalaya Sraddham services and see how we conduct 
                these sacred rituals with complete Vedic accuracy.
              </p>
              <div className="relative rounded-xl overflow-hidden shadow-lg">
                <iframe
                  width="100%"
                  height="315"
                  src="https://www.youtube.com/embed/U96SHP8dfrM"
                  title="Mahalaya Sraddham Services - PITRU KARMA"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-xl"
                ></iframe>
              </div>
            </div>

            {/* Payment Section */}
            <div className="animate-slide-up">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                Secure Online Payment
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Book your Mahalaya Sraddham 2025 with our secure payment gateway. 
                Choose your preferred service option and complete the booking process.
              </p>
              <div className="bg-gradient-to-br from-saffron-50 to-orange-50 rounded-xl p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-saffron-100 text-saffron-600 rounded-full mb-4">
                    <CreditCard className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Quick Booking</h3>
                  <p className="text-gray-600">Secure payment powered by Razorpay</p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">SSL encrypted transactions</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Multiple payment options</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Instant confirmation</span>
                  </div>
                </div>
                <a
                  href="https://rzp.io/rzp/83Ssa4VN"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackPaymentClick('mahalaya_sraddham_payment_section')}
                  className="w-full mt-6 inline-flex items-center justify-center px-6 py-4 bg-gradient-to-r from-saffron-600 to-gold-600 text-white font-semibold rounded-lg hover:from-saffron-700 hover:to-gold-700 transition-all duration-200 shadow-lg"
                >
                  <CreditCard className="mr-2 w-5 h-5" />
                  Pay Now & Book
                </a>
                <p className="text-xs text-gray-500 mt-3 text-center">
                  You will be redirected to our secure payment page
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Pitru Karma Promise */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              The Pitru Karma Promise
            </h2>
            <p className="text-xl text-gray-600">
              Our commitment to authentic, accurate, and fulfilling spiritual service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Authenticity',
                description: 'Vedic Pāṭhaśāla–certified and highly experienced priests',
                icon: Star,
                color: 'from-saffron-500 to-gold-500'
              },
              {
                title: 'Accuracy',
                description: 'Every ritual is performed strictly as per Thithi, Gotra, and Vedic tradition',
                icon: CheckCircle,
                color: 'from-green-500 to-emerald-500'
              },
              {
                title: 'Assurance',
                description: 'We guarantee the highest quality of service and a deeply fulfilling devotee experience',
                icon: Heart,
                color: 'from-red-500 to-pink-500'
              }
            ].map((promise, index) => (
              <div
                key={index}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r ${promise.color} text-white rounded-full mb-6`}>
                  <promise.icon className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{promise.title}</h3>
                <p className="text-gray-600 leading-relaxed">{promise.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NRI Services Highlight */}
      <section className="py-16 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-6">
                  Special NRI Services
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  For NRIs and families abroad, we provide remote participation through live streaming. 
                  The Śrāddham will be conducted strictly as per the Thithi by experienced Vadhiyars, 
                  ensuring complete Vedic accuracy.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">All Śrāddham materials arranged and brought by us</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Relieves you of any preparation stress</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Complete Vedic accuracy guaranteed</span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-r from-saffron-100 to-gold-100 rounded-full mb-6">
                  <Users className="w-16 h-16 text-saffron-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Remote Participation</h3>
                <p className="text-gray-600 mb-6">
                  Join the sacred ceremony from anywhere in the world with our live streaming service
                </p>
                <WhatsAppCTA 
                  className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all duration-200"
                  message="I'm an NRI interested in Mahalaya Sraddham remote participation services."
                >
                  <MessageCircle className="mr-2 w-5 h-5" />
                  NRI Consultation
                </WhatsAppCTA>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-saffron-600 to-gold-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-6">
            Book Your Mahalaya Śrāddham 2025
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Secure your preferred date and location for this sacred ceremony. 
            Limited slots available for each Thithi.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a
              href="https://rzp.io/rzp/83Ssa4VN"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackPaymentClick('mahalaya_sraddham_cta')}
              className="inline-flex items-center px-8 py-4 bg-white text-saffron-700 font-semibold rounded-lg hover:bg-orange-50 transition-all duration-200 shadow-lg"
            >
              <CreditCard className="mr-2 w-5 h-5" />
              Pay & Book Now
            </a>
            <WhatsAppCTA 
              className="inline-flex items-center px-8 py-4 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all duration-200 shadow-lg"
              message="I want to book Mahalaya Sraddham for 2025. Please help me choose the best date and service option."
            >
              <MessageCircle className="mr-2 w-5 h-5" />
              WhatsApp Support
            </WhatsAppCTA>
            <button className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-saffron-700 transition-all duration-200">
              <Phone className="mr-2 w-5 h-5" />
              +91 6381 928 351
            </button>
          </div>
        </div>
      </section>

      {/* Modal Popup for Service Details */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 relative animate-fade-in">
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-saffron-700 text-2xl font-bold"
              onClick={() => setSelectedService(null)}
              aria-label="Close"
              type="button"
            >
              &times;
            </button>
            <div className="flex flex-col items-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-saffron-100 text-saffron-600 rounded-full mb-4">
                <selectedService.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-saffron-700 mb-2">{selectedService.title}</h3>
              <p className="text-gray-700 mb-4 text-center">{selectedService.description}</p>
              <ul className="space-y-2 mb-6">
                {selectedService.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col space-y-3 w-full">
                <a
                  href="https://rzp.io/rzp/83Ssa4VN"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackPaymentClick(`mahalaya_sraddham_modal_${selectedService.title.toLowerCase().replace(/\s+/g, '_')}`)}
                  className="w-full inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-saffron-600 to-gold-600 text-white font-semibold rounded-lg hover:from-saffron-700 hover:to-gold-700 transition-all duration-200 shadow-lg"
                >
                  <CreditCard className="mr-2 w-5 h-5" />
                  Book This Service
                </a>
                <WhatsAppCTA 
                  className="w-full justify-center"
                  message={`I'm interested in the ${selectedService.title} option for Mahalaya Sraddham 2025. Please provide more details.`}
                >
                  Get More Information
                </WhatsAppCTA>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MahalayaSraddhamPage;
