import React from 'react';
import { Shield, Lock, Eye, Users, Database } from 'lucide-react';

const PrivacyPage = () => {
  return (
    <div className="animate-fade-in pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Your privacy and trust are sacred to us. Learn how we protect your personal information 
            and maintain the confidentiality of your family's spiritual journey.
          </p>
          <div className="flex justify-center">
            <div className="inline-flex items-center px-6 py-3 bg-saffron-100 text-saffron-800 rounded-lg">
              <Shield className="w-5 h-5 mr-2" />
              <span className="font-semibold">Last Updated: January 2025</span>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <div className="mb-12">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Our Commitment to Privacy</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                At PITRU KARMA, we understand the deeply personal and sacred nature of our services. 
                Your privacy is not just a legal obligation—it's a moral and spiritual commitment. 
                We treat your family's information with the same reverence and care we would offer our own loved ones.
              </p>
            </div>

            <div className="space-y-12">
              {/* Information We Collect */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4 flex items-center">
                  <Database className="w-6 h-6 mr-3 text-saffron-600" />
                  Information We Collect
                </h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Personal Information:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Name and contact details of family members</li>
                    <li>• Address and location information for service delivery</li>
                    <li>• Religious and cultural preferences</li>
                    <li>• Service requirements and special requests</li>
                    <li>• Payment and billing information</li>
                  </ul>
                  
                  <h4 className="font-semibold text-gray-900 mb-3 mt-6">Service-Related Information:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Ritual preferences and family traditions</li>
                    <li>• Priest and service provider requirements</li>
                    <li>• Scheduling and timing preferences</li>
                    <li>• Cultural and regional specifications</li>
                  </ul>
                </div>
              </div>

              {/* How We Use Information */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4 flex items-center">
                  <Eye className="w-6 h-6 mr-3 text-saffron-600" />
                  How We Use Your Information
                </h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <ul className="space-y-2 text-gray-700">
                    <li>• To provide personalized ritual and funeral services</li>
                    <li>• To coordinate with priests and service providers</li>
                    <li>• To ensure cultural and religious authenticity</li>
                    <li>• To maintain service quality and standards</li>
                    <li>• To process payments and maintain records</li>
                    <li>• To provide customer support and assistance</li>
                    <li>• To send service reminders and updates (with consent)</li>
                  </ul>
                </div>
              </div>

              {/* Information Sharing */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4 flex items-center">
                  <Users className="w-6 h-6 mr-3 text-saffron-600" />
                  Information Sharing and Disclosure
                </h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-4">
                    We treat your information with the utmost confidentiality. We do not sell, trade, or rent your personal information to third parties.
                  </p>
                  <h4 className="font-semibold text-gray-900 mb-3">Limited Sharing Only With:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Certified priests and service providers (only necessary details)</li>
                    <li>• Legal authorities (when required by law)</li>
                    <li>• Emergency services (in urgent situations)</li>
                    <li>• Your explicit consent for specific purposes</li>
                  </ul>
                </div>
              </div>

              {/* Data Security */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4 flex items-center">
                  <Lock className="w-6 h-6 mr-3 text-saffron-600" />
                  Data Security and Protection
                </h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <ul className="space-y-2 text-gray-700">
                    <li>• Encrypted data transmission and storage</li>
                    <li>• Secure payment processing</li>
                    <li>• Limited access to personal information</li>
                    <li>• Regular security audits and updates</li>
                    <li>• Confidentiality agreements with all staff</li>
                    <li>• Secure disposal of sensitive documents</li>
                  </ul>
                </div>
              </div>

              {/* Your Rights */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">Your Privacy Rights</h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <ul className="space-y-2 text-gray-700">
                    <li>• <strong>Access:</strong> Request a copy of your personal information</li>
                    <li>• <strong>Correction:</strong> Update or correct your information</li>
                    <li>• <strong>Deletion:</strong> Request deletion of your data (with limitations)</li>
                    <li>• <strong>Portability:</strong> Receive your data in a portable format</li>
                    <li>• <strong>Objection:</strong> Object to certain processing activities</li>
                    <li>• <strong>Withdrawal:</strong> Withdraw consent for marketing communications</li>
                  </ul>
                </div>
              </div>

              {/* Cookies and Tracking */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">Cookies and Website Tracking</h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-4">
                    Our website uses essential cookies to provide you with the best experience. We do not use tracking cookies for advertising purposes.
                  </p>
                  <h4 className="font-semibold text-gray-900 mb-3">Types of Cookies We Use:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• <strong>Essential Cookies:</strong> Required for website functionality</li>
                    <li>• <strong>Analytics Cookies:</strong> To improve our services (anonymized)</li>
                    <li>• <strong>Preference Cookies:</strong> To remember your settings</li>
                  </ul>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">Contact Us</h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-4">
                    If you have any questions about this Privacy Policy or our data practices, please contact us:
                  </p>
                  <div className="space-y-2 text-gray-700">
                    <p><strong>Email:</strong> privacy@pitrukarma.com</p>
                    <p><strong>Phone:</strong> +91 6381 928 351</p>
                    <p><strong>Address:</strong> T. Nagar, Chennai, Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPage; 