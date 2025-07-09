import React from 'react';
import { Star, Quote, MapPin, Calendar, Heart, Users } from 'lucide-react';

const TestimonialsPage = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Stories of Trust & Compassion
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Real experiences from families who trusted us during their most difficult moments. 
            Their words reflect our commitment to serving with empathy, tradition, and excellence.
          </p>
          <div className="flex justify-center items-center space-x-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-saffron-600">4.9/5</div>
              <div className="flex justify-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold-400 fill-current" />
                ))}
              </div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-saffron-600">2000+</div>
              <div className="text-gray-600">Reviews</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-saffron-600">98%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Featured Stories
            </h2>
            <p className="text-xl text-gray-600">
              Heartfelt testimonials from families across Chennai and worldwide
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                name: 'Srinivasan Family',
                location: 'T. Nagar, Chennai',
                service: 'Complete Care Package',
                rating: 5,
                date: 'December 2024',
                testimonial: 'During the most difficult time of our lives, PITRU KARMA was our guiding light. When my father passed away suddenly, we were completely lost. Their team arrived within 30 minutes of our call and handled everything with such compassion and professionalism. The priest they arranged was knowledgeable and conducted the rituals exactly as per our family traditions. The 13-day ceremony was managed flawlessly, allowing us to focus on our grief and healing. We cannot thank them enough for their support.',
                image: 'https://images.pexels.com/photos/1191377/pexels-photo-1191377.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
              },
              {
                name: 'Rajesh & Priya Sharma',
                location: 'California, USA (Originally from Chennai)',
                service: 'NRI Virtual Participation',
                rating: 5,
                date: 'November 2024',
                testimonial: 'Being 8,000 miles away when my mother-in-law passed was heartbreaking. PITRU KARMA made it possible for us to participate in all the rituals virtually. The live streaming was crystal clear, and the priest guided us through every step. They even shipped the ritual materials to our home in California. Despite the distance, we felt completely connected to the ceremony. This service is a blessing for NRI families like us.',
                image: 'https://images.pexels.com/photos/4195342/pexels-photo-4195342.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-orange-50 rounded-xl shadow-lg p-8 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-6">
                  <Quote className="w-8 h-8 text-saffron-400 mr-4" />
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-gold-400 fill-current" />
                    ))}
                  </div>
                </div>
                
                <p className="text-gray-700 leading-relaxed mb-6 italic">
                  "{testimonial.testimonial}"
                </p>
                
                <div className="border-t pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                      <div className="flex items-center text-gray-600 mt-1">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span className="text-sm">{testimonial.location}</span>
                      </div>
                      <div className="flex items-center text-saffron-600 mt-1">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span className="text-sm font-medium">{testimonial.service}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">{testimonial.date}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service-wise Testimonials */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Service Experiences
            </h2>
            <p className="text-xl text-gray-600">
              Testimonials organized by service categories
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                category: 'Immediate Response',
                icon: '🚨',
                testimonials: [
                  {
                    name: 'Venkatesh R.',
                    location: 'Adyar',
                    quote: 'They arrived in 20 minutes at 2 AM. Professional, compassionate, and handled everything perfectly.',
                    rating: 5
                  },
                  {
                    name: 'Lakshmi S.',
                    location: 'Anna Nagar',
                    quote: 'Emergency response was exceptional. They guided us through every step with patience and care.',
                    rating: 5
                  }
                ]
              },
              {
                category: 'Traditional Rituals',
                icon: '🕉️',
                testimonials: [
                  {
                    name: 'Krishnamurthy Family',
                    location: 'Mylapore',
                    quote: 'The priest was incredibly knowledgeable. Every ritual was performed with authentic precision.',
                    rating: 5
                  },
                  {
                    name: 'Padma V.',
                    location: 'Triplicane',
                    quote: 'Maintained all our family traditions perfectly. Felt like our own family priest was conducting.',
                    rating: 5
                  }
                ]
              },
              {
                category: 'NRI Services',
                icon: '🌍',
                testimonials: [
                  {
                    name: 'Arun K.',
                    location: 'London, UK',
                    quote: 'Virtual participation was seamless. Felt connected despite being thousands of miles away.',
                    rating: 5
                  },
                  {
                    name: 'Meera P.',
                    location: 'Sydney, Australia',
                    quote: 'Kit delivery was perfect. Instructions were clear and priest guidance was excellent.',
                    rating: 5
                  }
                ]
              },
              {
                category: 'Subscription Plans',
                icon: '📅',
                testimonials: [
                  {
                    name: 'Ramesh Family',
                    location: 'Velachery',
                    quote: 'Never miss any important dates now. Automated reminders and seamless service.',
                    rating: 5
                  },
                  {
                    name: 'Divya S.',
                    location: 'OMR',
                    quote: 'Best investment for peace of mind. Everything is taken care of automatically.',
                    rating: 5
                  }
                ]
              },
              {
                category: 'Astrology Services',
                icon: '⭐',
                testimonials: [
                  {
                    name: 'Suresh B.',
                    location: 'Tambaram',
                    quote: 'Astrologer was very knowledgeable. Pitru dosha remedies were effective and well-explained.',
                    rating: 5
                  },
                  {
                    name: 'Geetha R.',
                    location: 'Chrompet',
                    quote: 'Detailed analysis and practical solutions. Family harmony improved significantly.',
                    rating: 5
                  }
                ]
              },
              {
                category: 'Customer Support',
                icon: '💬',
                testimonials: [
                  {
                    name: 'Anand M.',
                    location: 'Porur',
                    quote: '24/7 support is genuine. They answered all our questions with patience and clarity.',
                    rating: 5
                  },
                  {
                    name: 'Kavitha L.',
                    location: 'Besant Nagar',
                    quote: 'Support team is like family. Always available when we need guidance or help.',
                    rating: 5
                  }
                ]
              },
            ].map((category, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-center mb-6">
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900">{category.category}</h3>
                </div>
                
                <div className="space-y-4">
                  {category.testimonials.map((testimonial, idx) => (
                    <div key={idx} className="border-l-4 border-saffron-200 pl-4">
                      <div className="flex mb-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-gold-400 fill-current" />
                        ))}
                      </div>
                      <p className="text-gray-700 text-sm italic mb-2">"{testimonial.quote}"</p>
                      <div className="text-xs text-gray-600">
                        <span className="font-medium">{testimonial.name}</span> • {testimonial.location}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Video Testimonials
            </h2>
            <p className="text-xl text-gray-600">
              Hear directly from families about their experiences
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Dr. Ravi & Mrs. Shanti',
                location: 'Doctors, T. Nagar',
                service: 'Complete Care Package',
                thumbnail: 'https://images.pexels.com/photos/3881104/pexels-photo-3881104.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
                duration: '3:45'
              },
              {
                name: 'Pradeep Family',
                location: 'Business Family, Adyar',
                service: 'Premium Care with Live Streaming',
                thumbnail: 'https://images.pexels.com/photos/1191377/pexels-photo-1191377.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
                duration: '4:20'
              },
              {
                name: 'Sundar & Kamala',
                location: 'NRI Family, USA',
                service: 'Virtual Participation',
                thumbnail: 'https://images.pexels.com/photos/4195342/pexels-photo-4195342.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
                duration: '5:15'
              },
            ].map((video, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-orange-50 rounded-xl shadow-lg overflow-hidden animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative">
                  <img
                    src={video.thumbnail}
                    alt={video.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                    <button className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all duration-200">
                      <div className="w-0 h-0 border-l-6 border-l-saffron-600 border-t-4 border-t-transparent border-b-4 border-b-transparent ml-1"></div>
                    </button>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                    {video.duration}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{video.name}</h3>
                  <div className="flex items-center text-gray-600 mb-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="text-sm">{video.location}</span>
                  </div>
                  <div className="text-sm text-saffron-600 font-medium">{video.service}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
              Trust by Numbers
            </h2>
            <p className="text-xl text-gray-600">
              Our commitment to excellence reflected in customer satisfaction
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                number: '5000+',
                label: 'Families Served',
                description: 'Trusted by thousands across Chennai and worldwide',
                color: 'bg-red-100 text-red-600'
              },
              {
                icon: Star,
                number: '4.9/5',
                label: 'Average Rating',
                description: 'Consistently high ratings across all services',
                color: 'bg-yellow-100 text-yellow-600'
              },
              {
                icon: Users,
                number: '98%',
                label: 'Satisfaction Rate',
                description: 'Nearly all families would recommend our services',
                color: 'bg-green-100 text-green-600'
              },
              {
                icon: Calendar,
                number: '15+',
                label: 'Years Experience',
                description: 'Serving families with dedication since inception',
                color: 'bg-blue-100 text-blue-600'
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 ${stat.color} rounded-full mb-6`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-lg font-semibold text-gray-900 mb-3">{stat.label}</div>
                <p className="text-gray-600 text-sm">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Write a Review CTA */}
      <section className="py-16 bg-gradient-to-r from-saffron-600 to-gold-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-6">
            Share Your Experience
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Your feedback helps us serve families better and guides others in their time of need. 
            We value every review and testimonial.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="inline-flex items-center px-8 py-4 bg-white text-saffron-700 font-semibold rounded-lg hover:bg-orange-50 transition-all duration-200 shadow-lg">
              <Star className="mr-2 w-5 h-5" />
              Write a Review
            </button>
            <button className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-saffron-700 transition-all duration-200">
              <Heart className="mr-2 w-5 h-5" />
              Share Your Story
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;