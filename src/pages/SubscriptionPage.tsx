import React from 'react';
import { Calendar, Star, Check, Clock, Gift, Users, Bell, Heart } from 'lucide-react';

const SubscriptionPage = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Subscription Plans
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Never miss important rituals again. Our subscription plans ensure your family's spiritual 
            obligations are handled with care, devotion, and perfect timing.
          </p>
        </div>
      </section>

      {/* Benefits Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Why Choose Subscription Plans?
            </h2>
            <p className="text-xl text-gray-600">
              Peace of mind through automated spiritual care
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Bell,
                title: 'Never Forget',
                description: 'Automated reminders for all important dates and rituals',
                color: 'bg-blue-100 text-blue-600'
              },
              {
                icon: Calendar,
                title: 'Perfect Timing',
                description: 'Rituals scheduled according to auspicious muhurthams',
                color: 'bg-green-100 text-green-600'
              },
              {
                icon: Users,
                title: 'Family Support',
                description: 'Comprehensive support for entire family including NRI members',
                color: 'bg-purple-100 text-purple-600'
              },
              {
                icon: Heart,
                title: 'Peace of Mind',
                description: 'Focus on remembrance while we handle all arrangements',
                color: 'bg-red-100 text-red-600'
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 ${benefit.color} rounded-full mb-6`}>
                  <benefit.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Plans */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-gray-600">
              Flexible options designed for modern families
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Essential Plan */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden animate-slide-up">
              <div className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Essential Plan</h3>
                  <p className="text-gray-600 mb-4">Perfect for individuals and small families</p>
                  <div className="text-4xl font-bold text-saffron-600 mb-2">₹12,000</div>
                  <div className="text-gray-500">per year</div>
                </div>
                
                <div className="space-y-4 mb-8">
                  {[
                    'Annual Shraddha reminders',
                    'Basic ritual materials included',
                    'Single family member coverage',
                    'Email & SMS notifications',
                    'Standard priest booking',
                    'Digital certificates',
                    'Customer support (business hours)'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className="w-full bg-saffron-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-saffron-700 transition-colors duration-200">
                  Choose Essential
                </button>
              </div>
            </div>

            {/* Premium Plan */}
            <div className="bg-gradient-to-br from-gold-50 to-saffron-50 rounded-xl shadow-xl overflow-hidden border-2 border-gold-200 animate-slide-up relative" style={{ animationDelay: '0.1s' }}>
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <span className="bg-gradient-to-r from-gold-500 to-saffron-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </span>
              </div>
              <div className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Premium Plan</h3>
                  <p className="text-gray-600 mb-4">Comprehensive care for extended families</p>
                  <div className="text-4xl font-bold text-gold-600 mb-2">₹25,000</div>
                  <div className="text-gray-500">per year</div>
                </div>
                
                <div className="space-y-4 mb-8">
                  {[
                    'All Essential features included',
                    'Up to 5 family members',
                    'Premium ritual materials',
                    'Priority priest booking',
                    'Live streaming services',
                    'Astrology consultations (2 sessions)',
                    'WhatsApp support group',
                    '24/7 emergency support',
                    'Personalized ritual calendar',
                    'NRI virtual participation'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className="w-full bg-gradient-to-r from-gold-600 to-saffron-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-gold-700 hover:to-saffron-700 transition-all duration-200 shadow-lg">
                  Choose Premium
                </button>
              </div>
            </div>

            {/* Elite Plan */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Elite Plan</h3>
                  <p className="text-gray-600 mb-4">Complete spiritual care for large families</p>
                  <div className="text-4xl font-bold text-purple-600 mb-2">₹50,000</div>
                  <div className="text-gray-500">per year</div>
                </div>
                
                <div className="space-y-4 mb-8">
                  {[
                    'All Premium features included',
                    'Unlimited family members',
                    'Luxury ritual arrangements',
                    'Dedicated relationship manager',
                    'Multi-location services',
                    'Unlimited astrology consultations',
                    'Priority emergency response',
                    'Custom ritual planning',
                    'Annual family puja',
                    'Dosha nivaran services',
                    'Memorial services included',
                    'International coordination'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-purple-700 transition-colors duration-200">
                  Choose Elite
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shraddha Calendar Tracking */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                Intelligent Shraddha Calendar
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our advanced calendar system tracks all important dates based on lunar calendars, 
                regional variations, and family traditions. Never miss a Tithi or important ritual again.
              </p>
              
              <div className="space-y-4">
                {[
                  {
                    title: 'Automated Tracking',
                    description: 'System automatically calculates all Tithi dates based on lunar calendar'
                  },
                  {
                    title: 'Multi-Regional Support',
                    description: 'Supports Tamil, Telugu, Kannada, and other regional calendar systems'
                  },
                  {
                    title: 'Smart Reminders',
                    description: 'Multiple reminder alerts via SMS, email, and WhatsApp'
                  },
                  {
                    title: 'Family Coordination',
                    description: 'Coordinates with all family members including NRIs across time zones'
                  }
                ].map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="inline-flex items-center justify-center w-8 h-8 bg-saffron-100 text-saffron-600 rounded-full flex-shrink-0 mt-1">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="animate-slide-up">
              <div className="bg-gradient-to-br from-saffron-50 to-orange-50 p-8 rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Sample Calendar View</h3>
                <div className="space-y-4">
                  {[
                    { date: 'March 15, 2025', event: 'Annual Shraddha - Pitru Paksha', status: 'upcoming' },
                    { date: 'April 2, 2025', event: 'Monthly Amavasya Puja', status: 'scheduled' },
                    { date: 'May 18, 2025', event: 'Vaishak Purnima Ritual', status: 'reminder' },
                    { date: 'June 22, 2025', event: 'Summer Solstice Ceremony', status: 'optional' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
                      <div>
                        <div className="font-medium text-gray-900">{item.date}</div>
                        <div className="text-sm text-gray-600">{item.event}</div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        item.status === 'upcoming' ? 'bg-red-100 text-red-700' :
                        item.status === 'scheduled' ? 'bg-green-100 text-green-700' :
                        item.status === 'reminder' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {item.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prepaid Benefits */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Prepaid Benefits & Savings
            </h2>
            <p className="text-xl text-gray-600">
              Lock in today's prices and enjoy significant savings on all services
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Cost Savings',
                icon: Gift,
                savings: '20-30%',
                description: 'Save significantly compared to individual service bookings',
                features: [
                  'Fixed pricing for entire year',
                  'No surge pricing during festivals',
                  'Bulk booking discounts',
                  'Family plan savings'
                ]
              },
              {
                title: 'Priority Access',
                icon: Star,
                savings: 'VIP',
                description: 'Premium treatment and guaranteed availability',
                features: [
                  'Priority priest booking',
                  'Premium ritual materials',
                  'Skip waiting lists',
                  'Dedicated support team'
                ]
              },
              {
                title: 'Convenience',
                icon: Clock,
                savings: '100%',
                description: 'Complete peace of mind with automated management',
                features: [
                  'Automated scheduling',
                  'Material procurement',
                  'Family coordination',
                  'Documentation handling'
                ]
              }
            ].map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-saffron-100 to-gold-100 rounded-full mb-6">
                  <benefit.icon className="w-8 h-8 text-saffron-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <div className="text-3xl font-bold text-saffron-600 mb-4">
                  {benefit.savings}
                  {benefit.savings !== 'VIP' && benefit.savings !== '100%' && ' OFF'}
                </div>
                <p className="text-gray-600 mb-6">{benefit.description}</p>
                <div className="space-y-2">
                  {benefit.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-700">
                      <Check className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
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
            Ready to Secure Your Family's Spiritual Future?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Join thousands of families who trust us with their most sacred responsibilities. 
            Start your subscription today and never worry about missing important rituals again.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="inline-flex items-center px-8 py-4 bg-white text-saffron-700 font-semibold rounded-lg hover:bg-orange-50 transition-all duration-200 shadow-lg">
              <Calendar className="mr-2 w-5 h-5" />
              Start Free Trial
            </button>
            <button className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-saffron-700 transition-all duration-200">
              <Users className="mr-2 w-5 h-5" />
              Speak with Expert
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SubscriptionPage;