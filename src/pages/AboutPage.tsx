import React from 'react';
import { Heart, Users, Award, Globe, Clock, Shield } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
              Our Sacred Promise
            </h1>
            <p className="text-2xl text-saffron-700 font-medium mb-4">
              "To carry your loved ones on their final journey with faith, tradition, and spiritual precision."
            </p>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto italic">
              The Journey Beyond Journey
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Our Founding Story</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Pitru Karma was founded by Srikanth Rengarajan- With 29+ Years of Business 
                  Leadership and corporate experience across India, Middle East & Asia-Pacific, 
                  he is passionate about leveraging technology to drive this new venture with 
                  compassion. He has strong capability in understanding customer pain points and 
                  crafting tailored, high-impact solutions.
                </p>
                <p>
                  He founded PITRU KARMA from a deeply personal experience - 
                  the realization that in our most vulnerable moments, 
                  families need more than just service; they need compassion, 
                  cultural understanding, and spiritual guidance.
                </p>
                <p>
                  Founded in Chennai with the vision of bridging traditional 
                  Hindu rituals with modern convenience, we have become the
                  trusted partner for thousands of families across India and
                   the global Hindu diaspora.
                </p>
                <p>
                  Our name, PITRU KARMA, reflects our core belief - that serving
                   the departed and their families is not just a profession, 
                   but a sacred duty that connects us to the eternal cycle of
                    life, death, and spiritual liberation.
                </p>
                <p>
                  Today, we stand as Chennai's most trusted after-death care
                  service, serving families with the same devotion we would offer our own loved ones.
                </p>
              </div>
            </div>
            <div className="animate-slide-up">
              <div className="relative">
                <img
                  src="/Vishnu Padam.jpg"
                  alt="Traditional Hindu ritual"
                  className="w-full h-full object-cover rounded-xl shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-saffron-900/20 to-transparent rounded-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Soul's Final Journey Story - New Full Width Section */}
      
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
            <h3 className="text-2xl font-serif font-semibold text-saffron-800 mb-4">A Soul’s Final Journey – A Compassionate Story</h3>
              <div className="space-y-4 text-gray-700 leading-relaxed">
              <p className="mb-4 text-gray-700 leading-relaxed">
              Lakshmi Narayanaswami, an ardent devotee of Saranpani Perumal Kumbakonam, dedicated his life to the service of the Lord and the temple, even constructing the temple's magnificent Rajagopuram. Despite his devotion, he was childless and worried about who would perform his last rites. According to Hindu scriptures, a person without an heir to perform their final rites faces a difficult afterlife. However, Lord Sarangapani, out of his immense mercy for his devotee, intervened.
            </p>
            <p className="mb-8 text-gray-700 leading-relaxed">
              The story goes that when Lakshmi Narayanaswami passed away on a Deepavali (Diwali) day, the Lord himself appeared as an unknown Brahmin and performed the necessary rituals. The next day, temple priests observed the Lord in wet clothes and with his sacred thread shifted to the right shoulder, the traditional manner for performing death rituals, confirming the miraculous event.
            </p>
              </div>
            </div>
            <div className="animate-slide-up">
              <div className="relative">
                <img
                  src="/Sarangapani_Perumal_last_rites.png"
                  alt="Traditional Hindu ritual"
                  className="w-full h-full object-cover rounded-xl shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-saffron-900/20 to-transparent rounded-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* Our Values */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide every service we provide
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: 'Compassionate Care',
                description: 'Every family receives our undivided attention and emotional support during their most difficult moments.',
                color: 'bg-red-100 text-red-600'
              },
              {
                icon: Shield,
                title: 'Spiritual Integrity',
                description: 'Authentic Vedic rituals performed by certified priests, maintaining the sanctity of ancient traditions.',
                color: 'bg-blue-100 text-blue-600'
              },
              {
                icon: Users,
                title: 'Cultural Sensitivity',
                description: 'Deep understanding of regional customs, languages, and specific family traditions across South India.',
                color: 'bg-green-100 text-green-600'
              },
              {
                icon: Clock,
                title: 'Reliable Service',
                description: '24/7 availability with prompt response times, ensuring families are never alone in their time of need.',
                color: 'bg-purple-100 text-purple-600'
              },
              {
                icon: Globe,
                title: 'Global Reach',
                description: 'Serving NRI families worldwide with virtual participation and international coordination capabilities.',
                color: 'bg-indigo-100 text-indigo-600'
              },
              {
                icon: Award,
                title: 'Excellence Standards',
                description: 'Continuous training, quality assurance, and commitment to exceeding expectations in every service.',
                color: 'bg-yellow-100 text-yellow-600'
              },
            ].map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 ${value.color} rounded-full mb-6`}>
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="animate-slide-up">
              <div className="bg-gradient-to-br from-saffron-50 to-orange-50 p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-serif font-bold text-saffron-800 mb-6">Our Mission</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  To provide comprehensive, culturally-authentic after-death care services that honor 
                  Hindu traditions while embracing modern convenience and technology.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We exist to ensure that every soul's final journey is conducted with the dignity, 
                  respect, and spiritual significance it deserves, while supporting families through 
                  their grief with compassion and expertise.
                </p>
              </div>
            </div>
            <div className="animate-slide-up">
              <div className="bg-gradient-to-br from-gold-50 to-amber-50 p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-serif font-bold text-gold-800 mb-6">Our Vision</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  To become the global leader in Hindu after-death care services, seamlessly connecting 
                  ancient wisdom with modern convenience for families worldwide.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We envision a world where no Hindu family, regardless of their location or circumstances, 
                  has to compromise on the spiritual integrity of their loved one's final journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team & Expertise */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Our Expertise & Network
            </h2>
            <p className="text-xl text-gray-600">
              A comprehensive network of spiritual and logistical experts
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { number: '50+', label: 'Certified Vedic Priests', sublabel: 'Multi-lingual expertise' },
              { number: '25+', label: 'Partner Crematoriums', sublabel: 'Across Chennai & TN' },
              { number: '15+', label: 'Expert Astrologers', sublabel: 'Pitru Dosha specialists' },
              { number: '100+', label: 'Service Partners', sublabel: 'Florists, caterers, venues' },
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

      
    </div>
  );
};

export default AboutPage;