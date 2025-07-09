import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft, Clock, Eye, Share2, BookOpen, Tag } from 'lucide-react';

const BlogPostPage = () => {
  const { slug } = useParams();

  // Mock blog post data - in a real app, this would be fetched based on the slug
  const blogPost = {
    title: 'Complete Guide to Hindu After-Death Rituals: From Antyesti to Shraddha',
    slug: 'complete-guide-hindu-after-death-rituals',
    content: `
      <p>Hindu after-death rituals, known as Antyesti, represent one of the most sacred and comprehensive ceremonial traditions in the world. These ancient practices, rooted in Vedic wisdom, guide the soul's journey from the physical realm to the spiritual plane while providing comfort and closure to the grieving family.</p>

      <h2>Understanding Antyesti: The Final Sacrament</h2>
      <p>Antyesti, literally meaning "last sacrifice," is the 16th and final samskara (sacrament) in Hindu tradition. This elaborate ceremony encompasses not just the funeral rites but a series of rituals that continue for days, months, and even years after death.</p>

      <h3>Immediate Care After Death</h3>
      <p>The moment death occurs, specific procedures must be followed:</p>
      <ul>
        <li>The body is placed on the ground with the head facing south</li>
        <li>A lamp is lit near the head to guide the departing soul</li>
        <li>Family members chant sacred mantras, particularly the Mahamrityunjaya mantra</li>
        <li>The eldest son or closest male relative takes charge of the proceedings</li>
      </ul>

      <h3>Body Preparation Rituals</h3>
      <p>The preparation of the body is a sacred act performed with utmost reverence:</p>
      <ul>
        <li>The body is bathed with holy water, milk, honey, and ghee</li>
        <li>New clothes are worn, typically white for men and colored for women</li>
        <li>Sacred marks (tilaka) are applied to the forehead</li>
        <li>Flowers, particularly marigolds and jasmine, are placed around the body</li>
      </ul>

      <h2>The Cremation Ceremony</h2>
      <p>Cremation is the preferred method of body disposal in Hinduism, symbolizing the release of the soul from its physical bonds. The ceremony involves:</p>

      <h3>Procession to the Cremation Ground</h3>
      <p>The body is carried on a bamboo stretcher, accompanied by chanting and the sound of drums. Family members and friends join the procession, creating a community of support for the grieving family.</p>

      <h3>The Sacred Fire</h3>
      <p>The cremation fire is lit using specific procedures:</p>
      <ul>
        <li>Wood is arranged in a specific pattern</li>
        <li>Ghee and sacred herbs are added to purify the fire</li>
        <li>The eldest son lights the pyre, typically at the head for men and feet for women</li>
        <li>Mantras from the Rig Veda are chanted throughout the process</li>
      </ul>

      <h2>Post-Cremation Rituals</h2>
      <p>The ceremonies following cremation are equally important for the soul's journey:</p>

      <h3>Asthi Sanchayana (Bone Collection)</h3>
      <p>On the third day after cremation, the family returns to collect the bones and ashes. These are typically immersed in a sacred river, preferably the Ganges.</p>

      <h3>The 13-Day Period (Sutaka)</h3>
      <p>The family observes a 13-day mourning period with specific restrictions:</p>
      <ul>
        <li>Simple vegetarian meals are consumed</li>
        <li>No celebrations or auspicious activities are undertaken</li>
        <li>Daily offerings of food and water are made to the departed soul</li>
        <li>Prayers and scripture readings provide spiritual comfort</li>
      </ul>

      <h2>Shraddha: The Ancestral Worship</h2>
      <p>Shraddha ceremonies ensure the soul's peaceful transition to the ancestral realm:</p>

      <h3>Types of Shraddha</h3>
      <ul>
        <li><strong>Ekodishta Shraddha:</strong> Performed for the recently departed</li>
        <li><strong>Parvana Shraddha:</strong> Monthly remembrance ceremonies</li>
        <li><strong>Mahalaya Shraddha:</strong> Annual ceremonies during Pitru Paksha</li>
        <li><strong>Nitya Shraddha:</strong> Daily offerings to ancestors</li>
      </ul>

      <h3>The Pinda Offering</h3>
      <p>Central to Shraddha is the offering of Pinda - rice balls mixed with sesame seeds, milk, and honey. These offerings nourish the soul in its journey and demonstrate the family's continued love and respect.</p>

      <h2>Regional Variations and Modern Adaptations</h2>
      <p>While the core principles remain constant, Hindu after-death rituals vary across regions:</p>

      <h3>South Indian Traditions</h3>
      <ul>
        <li>Extended family involvement in ceremonies</li>
        <li>Specific mantras in regional languages</li>
        <li>Unique offerings based on local customs</li>
      </ul>

      <h3>North Indian Practices</h3>
      <ul>
        <li>Emphasis on Vedic Sanskrit mantras</li>
        <li>Specific timing based on lunar calendar</li>
        <li>Community participation in rituals</li>
      </ul>

      <h3>Modern Considerations</h3>
      <p>Contemporary Hindu families often adapt traditional practices to modern circumstances:</p>
      <ul>
        <li>Urban crematoriums replace traditional pyres</li>
        <li>Time constraints may shorten some ceremonies</li>
        <li>Technology helps connect distant family members</li>
        <li>Environmental considerations influence ritual choices</li>
      </ul>

      <h2>The Spiritual Significance</h2>
      <p>Beyond the ritualistic aspects, Hindu after-death ceremonies serve profound spiritual purposes:</p>

      <h3>For the Departed Soul</h3>
      <ul>
        <li>Guidance through the transition from physical to spiritual existence</li>
        <li>Purification of karmic debts</li>
        <li>Peaceful integration with ancestral spirits</li>
        <li>Progress toward ultimate liberation (moksha)</li>
      </ul>

      <h3>For the Living Family</h3>
      <ul>
        <li>Structured grieving process that promotes healing</li>
        <li>Community support during difficult times</li>
        <li>Spiritual comfort through sacred practices</li>
        <li>Continuation of family traditions and values</li>
      </ul>

      <h2>Conclusion</h2>
      <p>Hindu after-death rituals represent a comprehensive system of spiritual care that addresses both the needs of the departed soul and the grieving family. These ancient practices, refined over millennia, offer a path through grief toward acceptance and spiritual growth.</p>

      <p>Understanding and participating in these rituals connects us to our ancestors, our community, and the eternal cycle of life and death. Whether performed in their traditional form or adapted to modern circumstances, these ceremonies continue to provide meaning, comfort, and spiritual guidance to millions of Hindu families worldwide.</p>

      <p>For those seeking to honor their departed loved ones according to Hindu tradition, consulting with knowledgeable priests and understanding the deeper significance of each ritual ensures that these sacred ceremonies fulfill their intended spiritual purpose.</p>
    `,
    author: 'Pandit Raghavan Sharma',
    date: 'January 15, 2025',
    readTime: '15 min read',
    views: '12.5K',
    category: 'Complete Guides',
    image: 'https://images.pexels.com/photos/3881104/pexels-photo-3881104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop',
    tags: ['Antyesti', 'Shraddha', 'Hindu Rituals', 'After-Death', 'Vedic Traditions', 'Spiritual Guidance'],
    excerpt: 'A comprehensive journey through the sacred Hindu funeral rites, from the moment of death to annual remembrance ceremonies. Understanding the spiritual significance of each ritual, the role of family members, and the path to moksha.'
  };

  const relatedPosts = [
    {
      title: 'Shraddha Ceremony: Honoring Ancestors with Sacred Offerings',
      slug: 'shraddha-ceremony-honoring-ancestors',
      image: 'https://images.pexels.com/photos/1191377/pexels-photo-1191377.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      readTime: '12 min read'
    },
    {
      title: 'Pitru Paksha: Sacred Fortnight for Ancestral Worship',
      slug: 'pitru-paksha-ancestral-worship',
      image: 'https://images.pexels.com/photos/4040567/pexels-photo-4040567.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      readTime: '10 min read'
    },
    {
      title: 'Trayodashi: The 13th Day Ceremony Explained',
      slug: 'trayodashi-13th-day-ceremony',
      image: 'https://images.pexels.com/photos/289586/pexels-photo-289586.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      readTime: '8 min read'
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Navigation Breadcrumb */}
      <section className="py-8 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
            <Link to="/" className="hover:text-saffron-600 transition-colors duration-200">Home</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-saffron-600 transition-colors duration-200">Blog</Link>
            <span>/</span>
            <span className="text-gray-900">{blogPost.category}</span>
          </div>
          <Link 
            to="/blog" 
            className="inline-flex items-center text-saffron-600 hover:text-saffron-700 transition-colors duration-200 font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
        </div>
      </section>

      {/* Article Header */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <span className="bg-saffron-100 text-saffron-800 px-4 py-2 rounded-full text-sm font-medium">
                {blogPost.category}
              </span>
              <div className="flex items-center text-sm text-gray-500 space-x-4">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {blogPost.readTime}
                </div>
                <div className="flex items-center">
                  <Eye className="w-4 h-4 mr-1" />
                  {blogPost.views}
                </div>
              </div>
            </div>
            
            <h1 className="text-3xl lg:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              {blogPost.title}
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {blogPost.excerpt}
            </p>
            
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-500 mb-8">
              <div className="flex items-center">
                <User className="w-4 h-4 mr-2" />
                <span className="font-medium text-gray-700">{blogPost.author}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {blogPost.date}
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-4">
              <button className="inline-flex items-center px-4 py-2 bg-saffron-50 text-saffron-700 rounded-lg hover:bg-saffron-100 transition-colors duration-200">
                <Share2 className="w-4 h-4 mr-2" />
                Share Article
              </button>
              <button className="inline-flex items-center px-4 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                <BookOpen className="w-4 h-4 mr-2" />
                Save for Later
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src={blogPost.image}
              alt={blogPost.title}
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <div 
              className="text-gray-800 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: blogPost.content }}
            />
          </div>
          
          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-center mb-4">
              <Tag className="w-5 h-5 mr-2 text-gray-600" />
              <span className="font-semibold text-gray-900">Tags:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {blogPost.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm hover:bg-orange-200 cursor-pointer transition-colors duration-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Author Bio */}
      <section className="py-12 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-start space-x-6">
              <div className="w-20 h-20 bg-saffron-100 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-10 h-10 text-saffron-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">{blogPost.author}</h3>
                <p className="text-gray-600 mb-4">
                  Senior Vedic Scholar and Ritual Expert with over 25 years of experience in Hindu ceremonies and spiritual guidance. 
                  Pandit Raghavan has conducted thousands of after-death rituals and is recognized for his deep knowledge of 
                  Sanskrit texts and traditional practices.
                </p>
                <div className="flex space-x-4">
                  <button className="text-saffron-600 hover:text-saffron-700 font-medium transition-colors duration-200">
                    View All Articles
                  </button>
                  <button className="text-saffron-600 hover:text-saffron-700 font-medium transition-colors duration-200">
                    Book Consultation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
              Related Articles
            </h2>
            <p className="text-xl text-gray-600">
              Continue your spiritual learning journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((post, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-orange-50 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-serif font-bold text-gray-900 mb-3">{post.title}</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </div>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-saffron-600 hover:text-saffron-700 font-medium transition-colors duration-200"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-gradient-to-r from-saffron-600 to-gold-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-bold text-white mb-4">
            Stay Updated with Spiritual Wisdom
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Subscribe to receive weekly insights on Hindu rituals, spiritual practices, and sacred traditions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg focus:ring-2 focus:ring-white focus:outline-none"
            />
            <button className="bg-white text-saffron-700 px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors duration-200">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPostPage;