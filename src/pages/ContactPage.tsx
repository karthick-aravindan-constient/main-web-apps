import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, Calendar, Users } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    urgency: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            We're Here for You
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            24/7 compassionate support when you need it most. Our dedicated team is ready to guide 
            you through every step of this sacred journey.
          </p>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-12 bg-gradient-to-r from-red-600 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-2xl lg:text-3xl font-bold mb-4">Emergency? Call Immediately</h2>
            <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8">
              <a
                href="tel:+919876543210"
                className="inline-flex items-center px-8 py-4 bg-white text-red-600 font-bold rounded-lg hover:bg-red-50 transition-all duration-200 shadow-lg text-lg"
              >
                <Phone className="mr-3 w-6 h-6" />
                +91 98765 43210
              </a>
              <a
                href="#whatsapp"
                className="inline-flex items-center px-8 py-4 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-all duration-200 shadow-lg text-lg"
              >
                <MessageCircle className="mr-3 w-6 h-6" />
                WhatsApp Now
              </a>
            </div>
            <p className="mt-4 text-red-100">Available 24/7 - We respond within 15 minutes</p>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="animate-slide-up">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8">Get in Touch</h2>
              
              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 text-green-600 rounded-full flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">24/7 Emergency Helpline</h3>
                    <p className="text-gray-600 mb-2">Immediate response for urgent situations</p>
                    <div className="space-y-1">
                      <p className="font-semibold text-green-600">+91 98765 43210</p>
                      <p className="text-gray-500 text-sm">Tamil, English, Telugu, Kannada</p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start space-x-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 text-green-600 rounded-full flex-shrink-0">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">WhatsApp Support</h3>
                    <p className="text-gray-600 mb-2">Quick queries and booking assistance</p>
                    <p className="font-semibold text-green-600">+91 98765 43210</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Email Support</h3>
                    <p className="text-gray-600 mb-2">Detailed inquiries and documentation</p>
                    <div className="space-y-1">
                      <p className="font-semibold text-blue-600">care@pitrukarma.com</p>
                      <p className="text-gray-500 text-sm">Response within 2 hours</p>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start space-x-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-red-100 text-red-600 rounded-full flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Chennai Headquarters</h3>
                    <p className="text-gray-600 mb-2">Visit us for in-person consultation</p>
                    <div className="space-y-1">
                      <p className="font-semibold text-gray-800">PITRU KARMA Office</p>
                      <p className="text-gray-600">123, Usman Road, T. Nagar</p>
                      <p className="text-gray-600">Chennai - 600017, Tamil Nadu</p>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex-shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Service Hours</h3>
                    <div className="space-y-1 text-gray-600">
                      <p><span className="font-semibold">Emergency Services:</span> 24/7 Available</p>
                      <p><span className="font-semibold">Office Hours:</span> 6:00 AM - 10:00 PM</p>
                      <p><span className="font-semibold">Ritual Timing:</span> As per Muhurtham</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-slide-up">
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Request Callback</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors duration-200"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors duration-200"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors duration-200"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Service Required *</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors duration-200"
                      >
                        <option value="">Select Service</option>
                        <option value="immediate">Immediate Response</option>
                        <option value="cremation">Cremation Services</option>
                        <option value="rituals">Post-Death Rituals</option>
                        <option value="nri">NRI Virtual Services</option>
                        <option value="astrology">Astrology Consultation</option>
                        <option value="subscription">Subscription Plans</option>
                        <option value="other">Other Services</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Urgency Level *</label>
                      <select
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors duration-200"
                      >
                        <option value="">Select Urgency</option>
                        <option value="emergency">Emergency (Immediate)</option>
                        <option value="urgent">Urgent (Within 24 hours)</option>
                        <option value="normal">Normal (Within 48 hours)</option>
                        <option value="consultation">Consultation Only</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors duration-200"
                      placeholder="Please provide details about your requirements, preferred timing, or any specific needs..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-saffron-600 to-gold-600 text-white font-semibold rounded-lg hover:from-saffron-700 hover:to-gold-700 transition-all duration-200 shadow-lg"
                  >
                    <Send className="mr-2 w-5 h-5" />
                    Send Request
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Service Areas</h2>
            <p className="text-xl text-gray-600">We serve across Chennai and surrounding areas</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'T. Nagar & Central Chennai',
              'Adyar & OMR Corridor',
              'Anna Nagar & Kilpauk',
              'Velachery & Tambaram',
              'Mylapore & Triplicane',
              'Porur & Western Suburbs',
              'Chrompet & Pallavaram',
              'All Chennai Districts'
            ].map((area, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-lg shadow-md text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <MapPin className="w-6 h-6 text-saffron-600 mx-auto mb-2" />
                <p className="font-medium text-gray-800">{area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Support */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center animate-slide-up">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                <Calendar className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Schedule Consultation</h3>
              <p className="text-gray-600 mb-4">
                Book a detailed consultation to discuss your specific needs and plan ahead.
              </p>
              <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200">
                Book Appointment
              </button>
            </div>
            
            <div className="text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Family Support</h3>
              <p className="text-gray-600 mb-4">
                Grief counseling and family coordination services to help you through difficult times.
              </p>
              <button className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors duration-200">
                Support Services
              </button>
            </div>
            
            <div className="text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 text-purple-600 rounded-full mb-4">
                <MessageCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Live Chat</h3>
              <p className="text-gray-600 mb-4">
                Instant messaging support for quick questions and immediate assistance.
              </p>
              <button className="inline-flex items-center px-6 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors duration-200">
                Start Chat
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;