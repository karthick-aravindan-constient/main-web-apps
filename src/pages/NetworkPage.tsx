import React from 'react';
import { Users, MapPin, Star, Award, CheckCircle, Heart } from 'lucide-react';

const NetworkPage = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Our Trusted Network
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            A comprehensive ecosystem of spiritual experts, certified professionals, and trusted partners 
            ensuring authentic and seamless service delivery across all touchpoints.
          </p>
        </div>
      </section>

      {/* Network Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              { number: '50+', label: 'Certified Vedic Priests', icon: Users },
              { number: '25+', label: 'Partner Crematoriums', icon: MapPin },
              { number: '15+', label: 'Expert Astrologers', icon: Star },
              { number: '100+', label: 'Service Partners', icon: Award },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-saffron-100 to-gold-100 rounded-full mb-4">
                  <stat.icon className="w-8 h-8 text-saffron-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vedic Priests */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Certified Vedic Priests & Astrologers
            </h2>
            <p className="text-xl text-gray-600">
              Authentic spiritual guidance from qualified and experienced practitioners
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="animate-slide-up">
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Our Spiritual Team</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-saffron-100 text-saffron-600 rounded-full flex-shrink-0">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Certified Vedic Scholars</h4>
                    <p className="text-gray-600">All priests hold formal certifications from recognized Vedic institutions and have minimum 10 years of experience in conducting traditional Hindu rituals.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gold-100 text-gold-600 rounded-full flex-shrink-0">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Multi-lingual Expertise</h4>
                    <p className="text-gray-600">Our priests are fluent in Tamil, Telugu, Kannada, Sanskrit, Hindi, and English, ensuring authentic communication in your preferred language.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 text-green-600 rounded-full flex-shrink-0">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Regional Specializations</h4>
                    <p className="text-gray-600">Specialists in Tamil Brahmin, Telugu Brahmin, Kannada Brahmin, and other regional traditions, ensuring culturally accurate ceremonies.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex-shrink-0">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Continuous Training</h4>
                    <p className="text-gray-600">Regular workshops and training sessions to stay updated with traditional practices and modern service delivery methods.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="animate-slide-up">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h4 className="text-xl font-semibold text-gray-900 mb-6 text-center">Priest Qualifications</h4>
                <div className="space-y-4">
                  {[
                    { qualification: 'Vedic Studies Certification', priests: '50+' },
                    { qualification: 'Sanskrit Proficiency', priests: '45+' },
                    { qualification: 'Regional Tradition Experts', priests: '40+' },
                    { qualification: 'Astrology Certification', priests: '15+' },
                    { qualification: 'Temple Authority Recognition', priests: '35+' },
                    { qualification: 'NRI Service Training', priests: '30+' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                      <span className="text-gray-800 font-medium">{item.qualification}</span>
                      <span className="text-saffron-600 font-bold">{item.priests}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Crematorium Partners */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Crematorium & Facility Partners
            </h2>
            <p className="text-xl text-gray-600">
              Strategic partnerships ensuring availability and quality across Chennai
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Chennai Corporation Crematoriums',
                locations: ['Besant Nagar', 'Kannammapet', 'Madhavaram'],
                features: ['Electric Cremation', 'Traditional Pyre', '24/7 Availability', 'Parking Facilities'],
                type: 'Government'
              },
              {
                name: 'Private Crematorium Network',
                locations: ['T. Nagar', 'Adyar', 'Velachery'],
                features: ['Premium Facilities', 'Family Rooms', 'Catering Services', 'Photography Allowed'],
                type: 'Private'
              },
              {
                name: 'Temple-affiliated Centers',
                locations: ['Mylapore', 'Triplicane', 'Royapettah'],
                features: ['Traditional Setup', 'Priest Coordination', 'Ritual Materials', 'Sacred Environment'],
                type: 'Temple'
              },
              {
                name: 'Suburban Facilities',
                locations: ['Tambaram', 'Chrompet', 'Pallavaram'],
                features: ['Spacious Grounds', 'Ample Parking', 'Garden Setting', 'Memorial Options'],
                type: 'Suburban'
              },
              {
                name: 'Eco-friendly Options',
                locations: ['OMR Corridor', 'ECR Route'],
                features: ['Green Cremation', 'Biodegradable Materials', 'Tree Planting', 'Sustainable Practices'],
                type: 'Eco'
              },
              {
                name: 'Specialized Services',
                locations: ['Various Locations'],
                features: ['VIP Services', 'Celebrity Handling', 'Media Management', 'Security Arrangements'],
                type: 'Premium'
              },
            ].map((partner, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-orange-50 rounded-xl shadow-lg p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">{partner.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    partner.type === 'Government' ? 'bg-blue-100 text-blue-700' :
                    partner.type === 'Private' ? 'bg-purple-100 text-purple-700' :
                    partner.type === 'Temple' ? 'bg-saffron-100 text-saffron-700' :
                    partner.type === 'Suburban' ? 'bg-green-100 text-green-700' :
                    partner.type === 'Eco' ? 'bg-emerald-100 text-emerald-700' :
                    'bg-gold-100 text-gold-700'
                  }`}>
                    {partner.type}
                  </span>
                </div>
                
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">Locations:</p>
                  <div className="flex flex-wrap gap-1">
                    {partner.locations.map((location, idx) => (
                      <span key={idx} className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        {location}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-2">
                  {partner.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-saffron-400 rounded-full mr-2 flex-shrink-0"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Partners */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Comprehensive Service Network
            </h2>
            <p className="text-xl text-gray-600">
              End-to-end support through our trusted partner ecosystem
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                category: 'Florists & Decorators',
                partners: '25+',
                services: ['Fresh Flower Garlands', 'Ritual Decorations', 'Memorial Arrangements', 'Seasonal Flowers'],
                icon: '🌸'
              },
              {
                category: 'Catering Services',
                partners: '20+',
                services: ['Traditional Meals', 'Brahmin Catering', 'Bulk Orders', 'Special Dietary Needs'],
                icon: '🍽️'
              },
              {
                category: 'Transportation',
                partners: '15+',
                services: ['Hearse Vehicles', 'Family Transport', 'Logistics Coordination', 'Emergency Services'],
                icon: '🚗'
              },
              {
                category: 'Photography',
                partners: '12+',
                services: ['Ceremony Documentation', 'Family Portraits', 'Live Streaming', 'Memorial Videos'],
                icon: '📸'
              },
              {
                category: 'Venue Partners',
                partners: '30+',
                services: ['Community Halls', 'Temple Spaces', 'Garden Venues', 'Private Locations'],
                icon: '🏛️'
              },
              {
                category: 'Material Suppliers',
                partners: '40+',
                services: ['Ritual Items', 'Sacred Materials', 'Puja Accessories', 'International Shipping'],
                icon: '🕯️'
              },
              {
                category: 'Technology Partners',
                partners: '8+',
                services: ['Live Streaming', 'Virtual Platforms', 'Digital Certificates', 'Online Payments'],
                icon: '💻'
              },
              {
                category: 'Legal & Documentation',
                partners: '10+',
                services: ['Death Certificates', 'Legal Formalities', 'Insurance Claims', 'Government Liaison'],
                icon: '📋'
              },
            ].map((category, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{category.category}</h3>
                <div className="text-2xl font-bold text-saffron-600 mb-4">{category.partners}</div>
                <div className="space-y-2">
                  {category.services.map((service, idx) => (
                    <div key={idx} className="text-sm text-gray-600">
                      {service}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Temple Partnerships */}
      {/* <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Sacred Temple Partnerships
            </h2>
            <p className="text-xl text-gray-600">
              Blessed collaborations with renowned temples for authentic spiritual services
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Kapaleeshwarar Temple',
                location: 'Mylapore',
                speciality: 'Shiva Worship & Final Rites',
                services: ['Rudrabhishekam', 'Pitru Paksha Rituals', 'Moksha Prayers'],
                significance: 'Ancient Shiva temple, highly auspicious for final rites'
              },
              {
                name: 'Parthasarathy Temple',
                location: 'Triplicane',
                speciality: 'Vishnu Worship & Shraddha',
                services: ['Vishnu Sahasranamam', 'Shraddha Ceremonies', 'Moksha Mantras'],
                significance: 'Historic Vishnu temple, blessed for ancestral worship'
              },
              {
                name: 'Vadapalani Murugan Temple',
                location: 'Vadapalani',
                speciality: 'Murugan Worship & Blessings',
                services: ['Kavadi Ceremonies', 'Special Prayers', 'Family Blessings'],
                significance: 'Popular Murugan temple, powerful for family protection'
              },
              {
                name: 'Marundeeswarar Temple',
                location: 'Thiruvanmiyur',
                speciality: 'Healing & Spiritual Cleansing',
                services: ['Healing Prayers', 'Dosha Nivaran', 'Spiritual Cleansing'],
                significance: 'Known for healing powers and spiritual purification'
              },
              {
                name: 'Ashtalakshmi Temple',
                location: 'Besant Nagar',
                speciality: 'Lakshmi Worship & Prosperity',
                services: ['Lakshmi Puja', 'Prosperity Rituals', 'Family Welfare'],
                significance: 'Modern temple dedicated to eight forms of Lakshmi'
              },
              {
                name: 'Mundakakanni Amman Temple',
                location: 'Mylapore',
                speciality: 'Goddess Worship & Protection',
                services: ['Amman Puja', 'Protection Rituals', 'Family Blessings'],
                significance: 'Ancient goddess temple, protective for families'
              },
            ].map((temple, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-orange-50 rounded-xl shadow-lg p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">{temple.name}</h3>
                <div className="flex items-center text-saffron-600 mb-3">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">{temple.location}</span>
                </div>
                <div className="mb-4">
                  <span className="inline-block bg-saffron-100 text-saffron-800 px-3 py-1 rounded-full text-sm font-medium">
                    {temple.speciality}
                  </span>
                </div>
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Services Available:</h4>
                  <div className="space-y-1">
                    {temple.services.map((service, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <div className="w-2 h-2 bg-gold-400 rounded-full mr-2 flex-shrink-0"></div>
                        {service}
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-600 italic">{temple.significance}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Quality Assurance */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Quality Assurance & Standards
            </h2>
            <p className="text-xl text-gray-600">
              Rigorous standards ensuring excellence across our entire network
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Partner Certification',
                description: 'All partners undergo thorough verification and certification process',
                icon: Award,
                metrics: ['Background Verification', 'Skill Assessment', 'Quality Standards', 'Regular Audits']
              },
              {
                title: 'Continuous Training',
                description: 'Regular training programs to maintain service excellence',
                icon: Users,
                metrics: ['Monthly Workshops', 'Skill Updates', 'Customer Service', 'Cultural Sensitivity']
              },
              {
                title: 'Performance Monitoring',
                description: 'Real-time monitoring and feedback systems for quality control',
                icon: CheckCircle,
                metrics: ['Service Ratings', 'Customer Feedback', 'Response Times', 'Quality Metrics']
              },
              {
                title: 'Customer Satisfaction',
                description: 'Commitment to exceeding customer expectations consistently',
                icon: Heart,
                metrics: ['4.9/5 Rating', '98% Satisfaction', '24/7 Support', 'Complaint Resolution']
              },
            ].map((standard, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-saffron-100 to-gold-100 rounded-full mb-6">
                  <standard.icon className="w-8 h-8 text-saffron-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{standard.title}</h3>
                <p className="text-gray-600 mb-6">{standard.description}</p>
                <div className="space-y-2">
                  {standard.metrics.map((metric, idx) => (
                    <div key={idx} className="text-sm text-gray-700 bg-orange-50 px-3 py-1 rounded">
                      {metric}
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
            Experience Our Network Excellence
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Trust in our comprehensive network of certified professionals and sacred partnerships 
            for your most important spiritual needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="inline-flex items-center px-8 py-4 bg-white text-saffron-700 font-semibold rounded-lg hover:bg-orange-50 transition-all duration-200 shadow-lg">
              <Users className="mr-2 w-5 h-5" />
              Meet Our Team
            </button>
            <button className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-saffron-700 transition-all duration-200">
              <MapPin className="mr-2 w-5 h-5" />
              Find Local Partners
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NetworkPage;