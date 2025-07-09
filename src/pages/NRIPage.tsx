import React from 'react';
import { Video, Globe, Clock, Package, Calendar, Users, Wifi, Heart } from 'lucide-react';

const NRIPage = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
              NRI Services
            </h1>
            <p className="text-2xl text-saffron-700 font-medium mb-4">
              Bridging Distance with Devotion
            </p>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Virtual puja participation, international coordination, and authentic Hindu rituals 
              delivered worldwide. No matter where you are, your spiritual obligations remain fulfilled.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: '50+', label: 'Countries Served', sublabel: 'Global reach' },
              { number: '2000+', label: 'NRI Families', sublabel: 'Trust our services' },
              { number: '24/7', label: 'Support', sublabel: 'Across time zones' },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl font-bold text-saffron-600 mb-2">{stat.number}</div>
                <div className="text-lg font-semibold text-gray-900 mb-1">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core NRI Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Comprehensive NRI Solutions
            </h2>
            <p className="text-xl text-gray-600">
              Every service designed for seamless international participation
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                title: 'Virtual Puja Participation',
                description: 'Join live ceremonies from anywhere in the world with HD streaming and real-time interaction',
                icon: Video,
                features: [
                  'HD Live Streaming (1080p)',
                  'Multi-camera Views',
                  'Real-time Chat with Priest',
                  'Interactive Ritual Participation',
                  'Recording for Later Viewing',
                  'Family Room Feature'
                ],
                image: 'https://images.pexels.com/photos/4195342/pexels-photo-4195342.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
              },
              {
                title: 'Priest Kit Delivery',
                description: 'Authentic ritual materials shipped to your international address with detailed instructions',
                icon: Package,
                features: [
                  'Sacred Materials Package',
                  'Step-by-step Instructions',
                  'Video Guidance Links',
                  'International Shipping',
                  'Customs Documentation',
                  'Fresh Flowers (where possible)'
                ],
                image: 'https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
              },
              {
                title: 'Time Zone Coordination',
                description: 'Flexible scheduling accommodating your local time while maintaining auspicious muhurthams',
                icon: Clock,
                features: [
                  'Global Time Zone Support',
                  'Muhurtham Calculations',
                  'Flexible Scheduling',
                  'Weekend Preferences',
                  'Holiday Considerations',
                  'Family Availability Sync'
                ],
                image: 'https://images.pexels.com/photos/1191377/pexels-photo-1191377.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
              },
              {
                title: 'Digital Documentation',
                description: 'Complete digital certificates, reports, and documentation delivered electronically',
                icon: Globe,
                features: [
                  'Digital Certificates',
                  'Ritual Completion Reports',
                  'Photo Documentation',
                  'Video Highlights',
                  'Astrological Reports',
                  'Cloud Storage Access'
                ],
                image: 'https://images.pexels.com/photos/3881104/pexels-photo-3881104.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-orange-50 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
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
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              How NRI Virtual Participation Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple steps to participate in sacred rituals from anywhere in the world
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Book Service',
                description: 'Schedule your ritual online with preferred date and time',
                icon: Calendar
              },
              {
                step: '02',
                title: 'Receive Kit',
                description: 'Get sacred materials delivered to your international address',
                icon: Package
              },
              {
                step: '03',
                title: 'Join Online',
                description: 'Connect via secure video link at scheduled time',
                icon: Wifi
              },
              {
                step: '04',
                title: 'Participate Live',
                description: 'Follow priest guidance and complete your spiritual obligations',
                icon: Heart
              },
            ].map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-saffron-100 to-gold-100 rounded-full mb-6">
                  <step.icon className="w-8 h-8 text-saffron-600" />
                </div>
                <div className="text-2xl font-bold text-saffron-600 mb-2">Step {step.step}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Support */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Global Regional Support
            </h2>
            <p className="text-xl text-gray-600">
              Authentic traditions delivered worldwide with regional expertise
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                region: 'North America',
                countries: ['USA', 'Canada'],
                features: ['Weekend Services', 'EST/PST Support', 'Local Material Sources', 'Customs Handling'],
                timezone: 'EST/PST Compatible'
              },
              {
                region: 'Europe',
                countries: ['UK', 'Germany', 'Netherlands', 'France'],
                features: ['GMT Support', 'European Shipping', 'Multi-language', 'Holiday Scheduling'],
                timezone: 'GMT/CET Compatible'
              },
              {
                region: 'Middle East',
                countries: ['UAE', 'Saudi Arabia', 'Qatar', 'Kuwait'],
                features: ['GST Support', 'Regional Customs', 'Arabic Support', 'Festival Coordination'],
                timezone: 'GST Compatible'
              },
              {
                region: 'Asia Pacific',
                countries: ['Australia', 'Singapore', 'New Zealand'],
                features: ['AEST Support', 'Regional Shipping', 'Local Partnerships', 'Holiday Sync'],
                timezone: 'AEST/SGT Compatible'
              },
              {
                region: 'Southeast Asia',
                countries: ['Malaysia', 'Thailand', 'Indonesia'],
                features: ['Local Customs', 'Regional Materials', 'Buddhist Integration', 'Festival Calendar'],
                timezone: 'ICT/WIB Compatible'
              },
              {
                region: 'Other Regions',
                countries: ['Contact us for other locations'],
                features: ['Custom Solutions', 'Special Arrangements', 'Dedicated Support', 'Flexible Timing'],
                timezone: 'All Timezones'
              },
            ].map((region, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-orange-50 rounded-xl shadow-lg p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">{region.region}</h3>
                <div className="text-sm text-saffron-600 font-medium mb-4">{region.timezone}</div>
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">Countries:</p>
                  <div className="flex flex-wrap gap-1">
                    {region.countries.map((country, idx) => (
                      <span key={idx} className="inline-block bg-saffron-100 text-saffron-800 px-2 py-1 rounded text-xs">
                        {country}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  {region.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-2 flex-shrink-0"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing for NRI Services */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              NRI Service Pricing
            </h2>
            <p className="text-xl text-gray-600">
              Transparent pricing for virtual participation and international coordination
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Virtual Participation Only',
                price: '$49',
                currency: 'USD',
                period: 'per ceremony',
                features: [
                  'HD Live Streaming',
                  'Real-time Interaction',
                  'Ceremony Recording',
                  'Digital Certificate',
                  'Basic Support'
                ]
              },
              {
                title: 'Virtual + Priest Kit',
                price: '$149',
                currency: 'USD',
                period: 'per ceremony',
                popular: true,
                features: [
                  'Everything in Virtual plan',
                  'Sacred Materials Kit',
                  'International Shipping',
                  'Step-by-step Guide',
                  'Video Instructions',
                  'Premium Support'
                ]
              },
              {
                title: 'Complete NRI Package',
                price: '$299',
                currency: 'USD',
                period: 'per ceremony',
                features: [
                  'Everything in Virtual + Kit',
                  'Dedicated Coordinator',
                  'Multiple Family Members',
                  'Post-ceremony Report',
                  'Astrological Consultation',
                  '24/7 Support',
                  'Annual Calendar Setup'
                ]
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`rounded-xl shadow-lg overflow-hidden animate-slide-up ${
                  plan.popular 
                    ? 'bg-gradient-to-br from-gold-50 to-saffron-50 border-2 border-gold-200' 
                    : 'bg-white'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {plan.popular && (
                  <div className="bg-gradient-to-r from-gold-500 to-saffron-500 text-white text-center py-2 font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{plan.title}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-saffron-600">{plan.price}</span>
                    <span className="text-gray-500 ml-1">{plan.currency} {plan.period}</span>
                  </div>
                  <div className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-3 flex-shrink-0"></div>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-gold-600 to-saffron-600 text-white hover:from-gold-700 hover:to-saffron-700'
                      : 'bg-saffron-600 text-white hover:bg-saffron-700'
                  }`}>
                    Choose Plan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Success Stories from NRI Families
            </h2>
            <p className="text-xl text-gray-600">
              Real experiences from families who trusted us with their sacred ceremonies
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Rajesh & Priya Sharma',
                location: 'California, USA',
                service: 'Annual Shraddha via Virtual Participation',
                quote: 'Despite being 8,000 miles away, we felt completely connected to the ceremony. The priest guided us through every step, and having the ritual materials delivered made it feel authentic.',
                rating: 5
              },
              {
                name: 'Venkat Family',
                location: 'London, UK',
                service: 'Multi-generational Pitru Paksha',
                quote: 'Three generations of our family participated from different countries. The coordination was flawless, and we all felt spiritually fulfilled despite the distance.',
                rating: 5
              },
              {
                name: 'Arun & Lakshmi',
                location: 'Sydney, Australia',
                service: 'Monthly Amavasya Pujas',
                quote: 'The subscription service is perfect for our busy life. Automated reminders and seamless virtual participation keep us connected to our roots without stress.',
                rating: 5
              },
            ].map((story, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-orange-50 rounded-xl shadow-lg p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(story.rating)].map((_, i) => (
                    <span key={i} className="text-gold-400 text-lg">★</span>
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4">"{story.quote}"</p>
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">{story.name}</div>
                  <div className="text-sm text-gray-600">{story.location}</div>
                  <div className="text-sm text-saffron-600 font-medium">{story.service}</div>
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
            Ready to Connect with Your Spiritual Roots?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            No matter where life takes you, your spiritual obligations can be fulfilled with 
            authenticity and devotion. Join thousands of NRI families worldwide.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="inline-flex items-center px-8 py-4 bg-white text-saffron-700 font-semibold rounded-lg hover:bg-orange-50 transition-all duration-200 shadow-lg">
              <Video className="mr-2 w-5 h-5" />
              Schedule Virtual Consultation
            </button>
            <button className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-saffron-700 transition-all duration-200">
              <Users className="mr-2 w-5 h-5" />
              Speak with NRI Specialist
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NRIPage;