import { Phone, Calendar, CreditCard } from 'lucide-react';

const PricingPage = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Honest, upfront pricing for all our services. No hidden costs, no surprises. 
            Choose the package that best fits your family's needs and budget.
          </p>
        </div>
      </section>

      {/* Day-One & Day Two-Dhaganam Packages */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Day-One & Day Two-Dhaganam
            </h2>
            <p className="text-xl text-gray-600">
              Choose the right package for your family's immediate needs and rituals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Essential Care',
                price: '₹18,000',
                description: 'Covers all essential rituals and arrangements for the first two days',
                features: [
                  'Body preparation & preservation',
                  'All essential Vaideega Samangal',
                  'Transportation to crematorium',
                  'Basic cremation arrangements',
                  'Death certificate assistance',
                  'Family coordination & support'
                ],
                popular: false
              },
              {
                title: 'Complete Care',
                price: '₹25,000',
                description: 'Comprehensive service with traditional rituals and catering',
                features: [
                  'All Essential Care services',
                  'Certified Vedic priest (Vadiyar)',
                  'Food arrangement for up to 20 people (on request)',
                  'Assistance in immersion of Asthi'
                ],
                popular: true
              },
              {
                title: 'Premium Care',
                price: '₹60,000',
                description: 'Luxury service with premium arrangements and VIP support',
                features: [
                  'All Complete Care services',
                  'Premium slot booking in crematorium',
                  'Luxury transportation',
                  'Professional photography',
                  'Live streaming service',
                  'Catering for 30 people',
                  'VIP family support',
                  'Flower arrangements'
                ],
                popular: false
              },
            ].map((pkg, index) => (
              <div
                key={index}
                className={`rounded-xl shadow-lg overflow-hidden animate-slide-up ${
                  pkg.popular 
                    ? 'bg-gradient-to-br from-gold-50 to-saffron-50 border-2 border-gold-200 transform scale-105' 
                    : 'bg-white'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {pkg.popular && (
                  <div className="bg-gradient-to-r from-gold-500 to-saffron-500 text-white text-center py-2 font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.title}</h3>
                  <div className="text-4xl font-bold text-saffron-600 mb-4">{pkg.price}</div>
                  <p className="text-gray-600 mb-6">{pkg.description}</p>
                  <div className="space-y-3 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-3 flex-shrink-0"></div>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <a
                    href="https://rzp.io/rzp/83Ssa4VN"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 inline-flex items-center justify-center ${
                      pkg.popular
                        ? 'bg-gradient-to-r from-gold-600 to-saffron-600 text-white hover:from-gold-700 hover:to-saffron-700'
                        : 'bg-saffron-600 text-white hover:bg-saffron-700'
                    }`}
                  >
                    <CreditCard className="mr-2 w-4 h-4" />
                    Choose Plan
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Post-Death Ritual Pricing */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Post-Death Ritual Pricing
            </h2>
            <p className="text-xl text-gray-600">
              Individual pricing for specific ceremonies
            </p>
            <a
              href="https://wa.me/916381928351?text=I%20would%20like%20to%20speak%20with%20a%20specialist%20for%20post-death%20ritual%20pricing."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow hover:bg-green-700 transition-colors duration-200"
            >
              Speak with a Specialist for Pricing
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                ritual: '9th to 12th Day Ceremony',
                price: '₹8,000',
                duration: '2-3 hours',
                includes: ['Priest services', 'Brahmnatham', 'Materials', 'Food for  peoples']
              },
              {
                ritual: '13th Day Subaswegaram',
                price: '₹12,000',
                duration: '3 hours',
                includes: ['Materials', 'Dry fruits', 'Vadiyar materials', 'Four Veda Paryana Goshti', 'Catering for 30 People', 'Masiyams']
              },
              {
                ritual: 'Masiyams',
                price: '₹6,000',
                duration: '2-3 Hours',
                includes: ['Catering', 'Vadiyar support', '2 Brahmnathams']
              },
              {
                ritual: 'Varshabdeegam',
                price: '₹10,000',
                duration: '9th to 12th day Kariyams',
                includes: ['All of Subham', 'Catering for 30', 'Gaya shradham Package',  'Flights from Major Metros', 'Gaya Shradam for two', 'Etc']
              },
              // New 5th Tab
              {
                ritual: 'Online Shradha Services (Basic)',
                price: '',
                duration: '',
                includes: [
                  'HD Live Streaming',
                  'Real-time Interaction with Vadiyar (Priest)',
                  'Time zone adjustment',
                  'Basic Support'
                ]
              },
              // New 6th Tab
              {
                ritual: 'Online Shradha Services (Premium)',
                price: '',
                duration: '',
                includes: [
                  'All of basic',
                  'Sacred Materials Kit',
                  'International Shipping',
                  'Step-by-step Guide',
                  'Video Instructions',
                  'Premium Support',
                  'Dedicated Coordinator',
                  'Multiple Family Members',
                  '24/7 Support',
                  'Annual Calendar Setup'
                ]
              },
            ].map((ritual, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">{ritual.ritual}</h3>
                {/* <div className="text-2xl font-bold text-saffron-600 mb-2">{ritual.price}</div> */}
                <div className="text-sm text-gray-600 mb-4">Duration: {ritual.duration}</div>
                <div className="space-y-2">
                  {ritual.includes.map((item, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-2 flex-shrink-0"></div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subsidized Last Rites Plan */}
      <section className="py-16 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
          <img
            src="/Dignity_farwell.jpeg"
            alt="Dignity in Farewell: Subsidized Last Rites for the Underprivileged"
            className="w-full max-w-md h-auto rounded-xl shadow-lg border border-saffron-200 animate-slide-up"
          />
        </div>
      </section>

      {/* Add-on Services */}
      {/*
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Add-on Services & Customizations
            </h2>
            <p className="text-xl text-gray-600">
              Enhance your service with additional options
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                category: 'Photography & Documentation',
                services: [
                  { name: 'Professional Photography', price: '₹3,000' },
                  { name: 'Videography Service', price: '₹5,000' },
                  { name: 'Live Streaming Setup', price: '₹4,000' },
                  { name: 'Memorial Video Creation', price: '₹2,500' },
                ]
              },
              {
                category: 'Catering & Hospitality',
                services: [
                  { name: 'Additional 25 people', price: '₹2,500' },
                  { name: 'Premium vegetarian menu', price: '₹150/person' },
                  { name: 'Special dietary requirements', price: '₹200/person' },
                  { name: 'Brahmin cook service', price: '₹1,500' },
                ]
              },
              {
                category: 'Transportation & Logistics',
                services: [
                  { name: 'Premium hearse vehicle', price: '₹3,000' },
                  { name: 'Family transportation (AC)', price: '₹2,000' },
                  { name: 'Outstation services', price: '₹15/km' },
                  { name: 'Airport pickup/drop', price: '₹2,500' },
                ]
              },
              {
                category: 'Spiritual Services',
                services: [
                  { name: 'Additional priest', price: '₹2,000' },
                  { name: 'Sanskrit scholar', price: '₹3,000' },
                  { name: 'Astrology consultation', price: '₹2,500' },
                  { name: 'Special mantras/prayers', price: '₹1,500' },
                ]
              },
              {
                category: 'Memorial & Keepsakes',
                services: [
                  { name: 'Framed memorial photo', price: '₹1,500' },
                  { name: 'Memorial plaque', price: '₹3,000' },
                  { name: 'Digital memorial website', price: '₹5,000' },
                  { name: 'Memorial garden setup', price: '₹10,000' },
                ]
              },
              {
                category: 'International Services',
                services: [
                  { name: 'Virtual participation setup', price: '$49' },
                  { name: 'International kit shipping', price: '$99' },
                  { name: 'Multi-timezone coordination', price: '$25' },
                  { name: 'Digital certificate delivery', price: '$15' },
                ]
              },
            ].map((category, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-orange-50 rounded-xl shadow-lg p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-6">{category.category}</h3>
                <div className="space-y-3">
                  {category.services.map((service, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
                      <span className="text-gray-800 text-sm">{service.name}</span>
                      <span className="text-saffron-600 font-semibold">{service.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* Payment & Policies */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="animate-slide-up">
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Payment Options</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-orange-50 rounded-lg">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-bold">UPI</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">UPI Payments</h4>
                    <p className="text-gray-600 text-sm">Google Pay, PhonePe, Paytm, BHIM</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-orange-50 rounded-lg">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold">💳</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Credit/Debit Cards</h4>
                    <p className="text-gray-600 text-sm">Visa, MasterCard, RuPay, Amex</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-orange-50 rounded-lg">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 font-bold">🏦</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Net Banking</h4>
                    <p className="text-gray-600 text-sm">All major banks supported</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-orange-50 rounded-lg">
                  <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                    <span className="text-indigo-600 font-bold">🌍</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">International Payments</h4>
                    <p className="text-gray-600 text-sm">PayPal, Stripe, Wire Transfer</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="animate-slide-up">
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Policies & Guarantees</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Transparent Pricing</h4>
                  <p className="text-gray-600 text-sm">All prices include taxes. No hidden charges or surprise fees.</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Service Guarantee</h4>
                  <p className="text-gray-600 text-sm">100% satisfaction guarantee. If not satisfied, we'll redo the service at no additional cost.</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Emergency Pricing</h4>
                  <p className="text-gray-600 text-sm">No surge pricing during emergencies. Same rates apply 24/7, 365 days a year.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-saffron-600 to-gold-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-6">
            Need a Custom Quote?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Every family's needs are unique. Contact us for personalized pricing and 
            custom service packages tailored to your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="inline-flex items-center px-8 py-4 bg-white text-saffron-700 font-semibold rounded-lg hover:bg-orange-50 transition-all duration-200 shadow-lg">
              <Phone className="mr-2 w-5 h-5" />
              +91 6381 928 351
            </button>
            <button className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-saffron-700 transition-all duration-200">
              <Calendar className="mr-2 w-5 h-5" />
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;