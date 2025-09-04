import React, { useState } from 'react';
import { Calendar, User, ArrowRight, BookOpen, Star, Heart, Clock, Eye } from 'lucide-react';

type BlogArticle = {
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  views: string;
  category: string;
  image: string;
  featured: boolean;
  content: string;
};

const BlogPage: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  return (
    <>
      <div className="animate-fade-in">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-saffron-50 to-orange-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
              Hindu Rituals & Spiritual Wisdom
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Comprehensive guides to Hindu after-death rituals, traditional ceremonies, and spiritual practices. 
              Learn the significance, procedures, and cultural importance of sacred traditions.
            </p>
          </div>
        </section>

        {/* Featured Articles */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
                Featured Articles
              </h2>
              <p className="text-xl text-gray-600">
                Essential reading for understanding Hindu after-death rituals and traditions
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              {[
                {
                  title: 'Complete Guide to Hindu After-Death Rituals: From Antyesti to Shraddha',
                  excerpt: 'A comprehensive journey through the sacred Hindu funeral rites, from the moment of death to annual remembrance ceremonies. Understanding the spiritual significance of each ritual, the role of family members, and the path to moksha.',
                  author: 'Pandit Raghavan Sharma',
                  date: 'January 15, 2025',
                  readTime: '15 min read',
                  views: '12.5K',
                  category: 'Complete Guides',
                  image: '/Virtual Pooja.png',
                  featured: true,
                  content: 'Detailed exploration of the 16 samskaras, focusing on Antyesti (final rites). Covers immediate care, body preparation, cremation procedures, and post-death ceremonies including 9th, 13th, 41st day rituals.'
                },
                {
                  title: 'Shraddha Ceremony: Honoring Ancestors with Sacred Offerings',
                  excerpt: 'Deep dive into the ancient practice of Shraddha - its origins in Vedic texts, different types of Shraddha ceremonies, proper procedures, and the spiritual benefits for both the departed soul and the living family.',
                  author: 'Dr. Meera Krishnan',
                  date: 'January 12, 2025',
                  readTime: '12 min read',
                  views: '8.7K',
                  category: 'Ritual Guides',
                  image: '/9th Day.png',
                  featured: true,
                  content: 'Comprehensive guide covering Nitya Shraddha, Naimittika Shraddha, Vriddhi Shraddha, and Parvana Shraddha. Includes mantras, offerings, and regional variations.'
                },
              ].map((article, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-white to-orange-50 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-slide-up cursor-pointer"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => setSelectedArticle(article)}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open article: ${article.title}`}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedArticle(article);
                  }}
                >
                  <div className="h-64 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center mb-4">
                      <span className="bg-saffron-100 text-saffron-800 px-3 py-1 rounded-full text-sm font-medium">
                        {article.category}
                      </span>
                      {article.featured && (
                        <span className="ml-2 bg-gold-100 text-gold-800 px-3 py-1 rounded-full text-sm font-medium">
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">{article.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{article.excerpt}</p>
                    <p className="text-sm text-gray-700 mb-6 italic">{article.content}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-1" />
                          {article.author}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {article.date}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {article.readTime}
                        </div>
                        <div className="flex items-center">
                          <Eye className="w-4 h-4 mr-1" />
                          {article.views}
                        </div>
                      </div>
                      <button
                        className="inline-flex items-center px-4 py-2 bg-saffron-600 text-white font-semibold rounded-lg hover:bg-saffron-700 transition-all duration-200"
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          setSelectedArticle(article);
                        }}
                      >
                        Read More
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Ritual Articles */}
        <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
                Detailed Ritual Guides
              </h2>
              <p className="text-xl text-gray-600">
                Step-by-step guides for specific Hindu ceremonies and rituals
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: 'Antyesti: The Final Journey',
                  excerpt: 'Complete guide to Hindu funeral rites from death to cremation',
                  author: 'Pandit Suresh Kumar',
                  date: 'January 10, 2025',
                  readTime: '18 min read',
                  views: '15.2K',
                  category: 'Funeral Rites',
                  image: '/Creamtion Services.png',
                  content: 'Detailed procedures for body preparation, last rites, cremation ceremonies, and immediate post-death rituals. Includes regional variations and modern adaptations.',
                  tags: ['Antyesti', 'Cremation', 'Last Rites', 'Vedic Rituals']
                },
                {
                  title: 'Pitru Paksha: Honoring the Ancestors',
                  excerpt: 'Sacred fortnight dedicated to ancestral worship and offerings',
                  author: 'Dr. Lakshmi Narayan',
                  date: 'January 8, 2025',
                  readTime: '14 min read',
                  views: '11.8K',
                  category: 'Ancestral Worship',
                  image: '/Astrolgy support.png',
                  content: 'Comprehensive guide to the 16-day Pitru Paksha period, daily rituals, offerings, and the significance of each day. Includes Mahalaya Amavasya procedures.',
                  tags: ['Pitru Paksha', 'Ancestors', 'Mahalaya', 'Tarpan']
                },
                {
                  title: 'Trayodashi: The 13th Day Ceremony',
                  excerpt: 'Significance and procedures of the crucial 13th day ritual',
                  author: 'Smt. Kamala Devi',
                  date: 'January 6, 2025',
                  readTime: '10 min read',
                  views: '9.3K',
                  category: 'Post-Death Rituals',
                  image: '/9th Day- 1.png',
                  content: 'Detailed explanation of the 13th day ceremony marking the end of the mourning period. Includes puja procedures, feast arrangements, and spiritual significance.',
                  tags: ['Trayodashi', '13th Day', 'Mourning Period', 'Puja']
                },
                {
                  title: 'Sapindikarana: Joining the Ancestors',
                  excerpt: 'The sacred ritual of uniting the departed with ancestral spirits',
                  author: 'Pandit Venkatesh Iyer',
                  date: 'January 4, 2025',
                  readTime: '12 min read',
                  views: '7.9K',
                  category: 'Advanced Rituals',
                  image: '/9th Day- 2.png',
                  content: 'Complex ritual performed on the 12th day to unite the departed soul with the ancestral lineage. Includes mantras, offerings, and ceremonial procedures.',
                  tags: ['Sapindikarana', 'Ancestral Union', 'Complex Rituals', 'Lineage']
                },
                {
                  title: 'Pinda Pradana: Sacred Food Offerings',
                  excerpt: 'Understanding the significance of rice ball offerings to ancestors',
                  author: 'Dr. Radhika Sharma',
                  date: 'January 2, 2025',
                  readTime: '8 min read',
                  views: '6.5K',
                  category: 'Offerings',
                  image: '/Virtual Pooja kit.png',
                  content: 'Detailed guide to preparing and offering Pinda (rice balls) to ancestors. Includes ingredients, preparation methods, and spiritual significance.',
                  tags: ['Pinda', 'Food Offerings', 'Rice Balls', 'Ancestors']
                },
                {
                  title: 'Gaya Shraddha: The Ultimate Pilgrimage',
                  excerpt: 'Performing Shraddha at the sacred city of Gaya for moksha',
                  author: 'Swami Dharmananda',
                  date: 'December 30, 2024',
                  readTime: '16 min read',
                  views: '13.7K',
                  category: 'Pilgrimage',
                  image: '/Andavan Asram thiruman.png',
                  content: 'Complete guide to performing Shraddha at Gaya, considered the most auspicious place for ancestral rituals. Includes travel tips and ritual procedures.',
                  tags: ['Gaya', 'Pilgrimage', 'Moksha', 'Sacred Places']
                },
                {
                  title: 'Ekodishta Shraddha: Individual Soul Worship',
                  excerpt: 'Special ceremony for souls who have not yet joined the ancestral realm',
                  author: 'Pandit Rajesh Kumar',
                  date: 'December 28, 2024',
                  readTime: '11 min read',
                  views: '8.1K',
                  category: 'Specialized Rituals',
                  image: '/Day-1 Iyer.png',
                  content: 'Detailed procedures for Ekodishta Shraddha performed for souls who have not yet joined the ancestral realm. Includes timing and special considerations.',
                  tags: ['Ekodishta', 'Individual Soul', 'Recent Departed', 'Transition']
                },
                {
                  title: 'Narayan Bali: Removing Pitru Dosha',
                  excerpt: 'Powerful ritual to eliminate ancestral curses and doshas',
                  author: 'Dr. Anjali Desai',
                  date: 'December 26, 2024',
                  readTime: '13 min read',
                  views: '10.4K',
                  category: 'Remedial Rituals',
                  image: '/Day 1-Iyengar.png',
                  content: 'Comprehensive guide to Narayan Bali ritual for removing Pitru Dosha. Includes astrological considerations, ritual procedures, and expected outcomes.',
                  tags: ['Narayan Bali', 'Pitru Dosha', 'Remedial', 'Curses']
                },
                {
                  title: 'Tripindi Shraddha: Three Generations',
                  excerpt: 'Honoring father, grandfather, and great-grandfather simultaneously',
                  author: 'Smt. Lakshmi Iyer',
                  date: 'December 24, 2024',
                  readTime: '9 min read',
                  views: '9.6K',
                  category: 'Complex Ceremonies',
                  image: '/Departed news-1.png',
                  content: 'Elaborate ritual honoring father, grandfather, and great-grandfather simultaneously. Includes complex procedures and multiple offerings.',
                  tags: ['Tripindi', 'Three Generations', 'Complex Ritual', 'Multiple Ancestors']
                }
              ].map((article, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="bg-saffron-100 text-saffron-800 px-3 py-1 rounded-full text-xs font-medium">
                        {article.category}
                      </span>
                      <div className="flex items-center text-xs text-gray-500">
                        <Eye className="w-3 h-3 mr-1" />
                        {article.views}
                      </div>
                    </div>
                    <h3 className="text-lg font-serif font-bold text-gray-900 mb-3">{article.title}</h3>
                    <p className="text-gray-600 mb-3 text-sm leading-relaxed">{article.excerpt}</p>
                    <p className="text-xs text-gray-700 mb-4 italic">{article.content}</p>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {Array.isArray(article.tags) && article.tags.map((tag, idx) => (
                        <span key={idx} className="bg-orange-100 text-orange-700 px-2 py-1 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center">
                          <User className="w-3 h-3 mr-1" />
                          {article.author}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {article.date}
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {article.readTime}
                      </div>
                    </div>
                    
                    <button
                      className="w-full bg-saffron-50 text-saffron-700 py-2 px-4 rounded-lg hover:bg-saffron-100 transition-colors duration-200 font-medium text-sm"
                      type="button"
                      onClick={() => setSelectedArticle({
                        ...article,
                        featured: false // fallback, not used in modal
                      })}
                    >
                      Read Full Article
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ritual Calendar & Timing */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
                Ritual Calendar & Auspicious Timings
              </h2>
              <p className="text-xl text-gray-600">
                Understanding the importance of timing in Hindu rituals
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="animate-slide-up">
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Important Ritual Days</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: 'Amavasya (New Moon)',
                      description: 'Most auspicious day for Shraddha and ancestral worship',
                      frequency: 'Monthly',
                      significance: 'Ancestors are closest to earth plane'
                    },
                    {
                      title: 'Pitru Paksha',
                      description: 'Sacred fortnight dedicated to ancestral rituals',
                      frequency: 'Annual (September)',
                      significance: 'Most powerful time for ancestral healing'
                    },
                    {
                      title: 'Mahalaya Amavasya',
                      description: 'Most important day of Pitru Paksha',
                      frequency: 'Annual',
                      significance: 'Universal ancestral worship day'
                    },
                    {
                      title: 'Ganga Dussehra',
                      description: 'Auspicious for river immersion of ashes',
                      frequency: 'Annual (May/June)',
                      significance: 'River Ganga descended to earth'
                    }
                  ].map((day, index) => (
                    <div key={index} className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-lg">
                      <h4 className="font-bold text-gray-900 mb-2">{day.title}</h4>
                      <p className="text-gray-700 mb-2">{day.description}</p>
                      <div className="flex justify-between text-sm">
                        <span className="text-saffron-600 font-medium">Frequency: {day.frequency}</span>
                        <span className="text-gray-600 italic">{day.significance}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="animate-slide-up">
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Muhurtham Guidelines</h3>
                <div className="bg-gradient-to-br from-saffron-50 to-orange-50 p-8 rounded-xl">
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Best Times for Rituals</h4>
                      <ul className="space-y-2 text-gray-700">
                        <li>• <strong>Brahma Muhurta:</strong> 4:00 AM - 6:00 AM (Most auspicious)</li>
                        <li>• <strong>Morning:</strong> 6:00 AM - 12:00 PM (Good for most rituals)</li>
                        <li>• <strong>Afternoon:</strong> 12:00 PM - 6:00 PM (Moderate auspiciousness)</li>
                        <li>• <strong>Evening:</strong> 6:00 PM - 8:00 PM (Suitable for some rituals)</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Times to Avoid</h4>
                      <ul className="space-y-2 text-gray-700">
                        <li>• <strong>Rahu Kaal:</strong> Inauspicious period daily</li>
                        <li>• <strong>Yamagandam:</strong> Death-related inauspicious time</li>
                        <li>• <strong>Gulika Kaal:</strong> Period ruled by Saturn</li>
                        <li>• <strong>Solar/Lunar Eclipse:</strong> No rituals during eclipse</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Regional Variations</h4>
                      <p className="text-gray-700 text-sm">
                        Timing calculations vary by geographical location and regional traditions. 
                        Always consult local priests for precise muhurtham calculations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Article Categories */}
        <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
                Browse by Category
              </h2>
              <p className="text-xl text-gray-600">
                Find articles organized by topics that matter to you
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  category: 'Funeral Rites (Antyesti)',
                  icon: '🕉️',
                  count: '15 Articles',
                  description: 'Complete guides for Hindu funeral ceremonies and last rites',
                  articles: [
                    'Body Preparation Procedures',
                    'Cremation vs Burial Guidelines',
                    'Regional Funeral Variations',
                    'Modern Adaptations of Ancient Rites'
                  ]
                },
                {
                  category: 'Post-Death Rituals',
                  icon: '📿',
                  count: '22 Articles',
                  description: 'Ceremonies from 9th day to annual remembrance',
                  articles: [
                    'Navami to Trayodashi Procedures',
                    '41st and 90th Day Ceremonies',
                    'Annual Shraddha Guidelines',
                    'Sapindikarana Complex Ritual'
                  ]
                },
                {
                  category: 'Ancestral Worship',
                  icon: '🙏',
                  count: '18 Articles',
                  description: 'Pitru Paksha and ongoing ancestral care',
                  articles: [
                    'Daily Tarpan Procedures',
                    'Pitru Paksha Complete Guide',
                    'Mahalaya Amavasya Rituals',
                    'Ancestral Blessing Ceremonies'
                  ]
                },
                {
                  category: 'Remedial Rituals',
                  icon: '⭐',
                  count: '12 Articles',
                  description: 'Dosha nivaran and karmic cleansing ceremonies',
                  articles: [
                    'Pitru Dosha Identification',
                    'Narayan Bali Procedures',
                    'Tripindi Shraddha Guide',
                    'Karmic Healing Rituals'
                  ]
                },
                {
                  category: 'Sacred Texts & Mantras',
                  icon: '📜',
                  count: '25 Articles',
                  description: 'Vedic references and mantra explanations',
                  articles: [
                    'Garuda Purana Teachings',
                    'Essential Mantras for Rituals',
                    'Sanskrit Pronunciation Guide',
                    'Vedic Funeral Hymns'
                  ]
                },
                {
                  category: 'Regional Traditions',
                  icon: '🏛️',
                  count: '20 Articles',
                  description: 'State-wise and community-specific practices',
                  articles: [
                    'Tamil Brahmin Traditions',
                    'Telugu Funeral Customs',
                    'Kannada Regional Practices',
                    'North vs South Indian Variations'
                  ]
                },
              ].map((category, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-3">{category.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{category.category}</h3>
                    <div className="text-saffron-600 font-medium text-sm">{category.count}</div>
                  </div>
                  <p className="text-gray-600 mb-6 text-center">{category.description}</p>
                  <div className="space-y-2">
                    {category.articles.map((article, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700 hover:text-saffron-600 cursor-pointer transition-colors duration-200">
                        <div className="w-2 h-2 bg-saffron-400 rounded-full mr-3 flex-shrink-0"></div>
                        {article}
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-6 bg-saffron-50 text-saffron-700 py-2 px-4 rounded-lg hover:bg-saffron-100 transition-colors duration-200 font-medium" type="button">
                    View All Articles
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-saffron-50 to-orange-50 rounded-xl shadow-lg p-8 lg:p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
                  Stay Connected with Spiritual Wisdom
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Subscribe to our newsletter for weekly spiritual insights, ritual reminders, 
                  and exclusive content from our expert team of priests and scholars.
                </p>
              </div>
              
              <div className="max-w-md mx-auto">
                <div className="flex space-x-4">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors duration-200"
                  />
                  <button className="bg-gradient-to-r from-saffron-600 to-gold-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-saffron-700 hover:to-gold-700 transition-all duration-200 shadow-lg" type="button">
                    Subscribe
                  </button>
                </div>
                <p className="text-sm text-gray-500 mt-3 text-center">
                  No spam, unsubscribe anytime. We respect your privacy.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                {[
                  {
                    icon: BookOpen,
                    title: 'Weekly Articles',
                    description: 'New spiritual insights and practical guides every week'
                  },
                  {
                    icon: Star,
                    title: 'Ritual Reminders',
                    description: 'Important dates and ceremony notifications'
                  },
                  {
                    icon: Heart,
                    title: 'Exclusive Content',
                    description: 'Subscriber-only resources and expert consultations'
                  },
                ].map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-saffron-100 text-saffron-600 rounded-full mb-4">
                      {React.createElement(benefit.icon, { className: "w-6 h-6" })}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-saffron-600 to-gold-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-6">
              Need Personal Guidance?
            </h2>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
              Our expert team of priests and scholars is available for personal consultations on 
              ritual procedures, spiritual matters, and family guidance.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button className="inline-flex items-center px-8 py-4 bg-white text-saffron-700 font-semibold rounded-lg hover:bg-orange-50 transition-all duration-200 shadow-lg" type="button">
                <User className="mr-2 w-5 h-5" />
                Book Consultation
              </button>
              <button className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-saffron-700 transition-all duration-200" type="button">
                <BookOpen className="mr-2 w-5 h-5" />
                Browse All Articles
              </button>
            </div>
          </div>
        </section>
      </div>
      {/* Modal Popup for Blog Articles */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 relative animate-fade-in">
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-saffron-700 text-2xl font-bold"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close"
              type="button"
            >
              &times;
            </button>
            <div className="flex flex-col items-center">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full max-w-xs h-auto object-contain rounded-lg mb-4"
              />
              <h3 className="text-2xl font-bold text-saffron-700 mb-2">{selectedArticle.title}</h3>
              <p className="text-gray-700 mb-2 text-center">{selectedArticle.excerpt}</p>
              <p className="text-gray-600 mb-4 text-center italic">{selectedArticle.content}</p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500 mb-2">
                <span><User className="inline w-4 h-4 mr-1" />{selectedArticle.author}</span>
                <span><Calendar className="inline w-4 h-4 mr-1" />{selectedArticle.date}</span>
                <span><Clock className="inline w-4 h-4 mr-1" />{selectedArticle.readTime}</span>
                <span><Eye className="inline w-4 h-4 mr-1" />{selectedArticle.views}</span>
              </div>
              <span className="bg-saffron-100 text-saffron-800 px-3 py-1 rounded-full text-xs font-medium mt-2">{selectedArticle.category}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BlogPage;