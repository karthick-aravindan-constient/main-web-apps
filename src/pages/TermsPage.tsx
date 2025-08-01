import React from 'react';
import { FileText, Shield, AlertTriangle, CheckCircle, Clock, Users } from 'lucide-react';

const TermsPage = () => {
  return (
    <div className="animate-fade-in pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Terms of Service
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Understanding our service terms, your rights, and our mutual obligations. 
            These terms ensure a respectful and professional relationship between PITRU KARMA and our families.
          </p>
          <div className="flex justify-center">
            <div className="inline-flex items-center px-6 py-3 bg-saffron-100 text-saffron-800 rounded-lg">
              <FileText className="w-5 h-5 mr-2" />
              <span className="font-semibold">Last Updated: January 2025</span>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <div className="mb-12">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Agreement to Terms</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                By using PITRU KARMA's services, you agree to be bound by these Terms of Service. 
                These terms govern our relationship and ensure the highest standards of service delivery 
                while protecting both parties' rights and interests.
              </p>
            </div>

            <div className="space-y-12">
              {/* Service Description */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4 flex items-center">
                  <CheckCircle className="w-6 h-6 mr-3 text-saffron-600" />
                  Service Description
                </h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-4">
                    PITRU KARMA provides comprehensive Hindu funeral and ritual services, including:
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Immediate response and body preparation services</li>
                    <li>• Traditional Vedic rituals and ceremonies</li>
                    <li>• Cremation and memorial services</li>
                    <li>• Post-death ritual management</li>
                    <li>• Virtual participation for NRI families</li>
                    <li>• Astrology consultations and spiritual guidance</li>
                    <li>• Complete logistics and coordination</li>
                  </ul>
                </div>
              </div>

              {/* Service Booking and Payment */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4 flex items-center">
                  <Clock className="w-6 h-6 mr-3 text-saffron-600" />
                  Service Booking and Payment
                </h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Booking Process:</h4>
                  <ul className="space-y-2 text-gray-700 mb-6">
                    <li>• Services can be booked via phone, WhatsApp, or website</li>
                    <li>• Emergency services available 24/7 without prior booking</li>
                    <li>• Advance booking recommended for planned ceremonies</li>
                    <li>• Confirmation provided within 2 hours of booking</li>
                  </ul>
                  
                  <h4 className="font-semibold text-gray-900 mb-3">Payment Terms:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Full payment required before service commencement</li>
                    <li>• Multiple payment options available (UPI, cards, net banking)</li>
                    <li>• No hidden charges or surprise fees</li>
                    <li>• Refund policy applies as per service cancellation terms</li>
                  </ul>
                </div>
              </div>

              {/* User Obligations */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4 flex items-center">
                  <Users className="w-6 h-6 mr-3 text-saffron-600" />
                  User Obligations and Responsibilities
                </h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <ul className="space-y-2 text-gray-700">
                    <li>• Provide accurate and complete information</li>
                    <li>• Cooperate with service providers and staff</li>
                    <li>• Respect cultural and religious sensitivities</li>
                    <li>• Maintain appropriate behavior during ceremonies</li>
                    <li>• Provide necessary documentation when required</li>
                    <li>• Inform us of any special requirements in advance</li>
                    <li>• Follow safety and health guidelines</li>
                  </ul>
                </div>
              </div>

              {/* Service Standards */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4 flex items-center">
                  <Shield className="w-6 h-6 mr-3 text-saffron-600" />
                  Service Standards and Quality Assurance
                </h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Our Commitments:</h4>
                  <ul className="space-y-2 text-gray-700 mb-6">
                    <li>• Certified and experienced priests for all rituals</li>
                    <li>• Authentic materials and traditional procedures</li>
                    <li>• Punctual service delivery and coordination</li>
                    <li>• Professional and compassionate staff</li>
                    <li>• Cultural and religious authenticity</li>
                    <li>• 24/7 emergency response capability</li>
                  </ul>
                  
                  <h4 className="font-semibold text-gray-900 mb-3">Quality Guarantee:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• 100% satisfaction guarantee</li>
                    <li>• Free re-performance if not satisfied</li>
                    <li>• Continuous improvement based on feedback</li>
                    <li>• Regular training for all service providers</li>
                  </ul>
                </div>
              </div>

              {/* Cancellation and Refunds */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">Cancellation and Refund Policy</h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Cancellation Terms:</h4>
                  <ul className="space-y-2 text-gray-700 mb-6">
                    <li>• <strong>24+ hours notice:</strong> Full refund</li>
                    <li>• <strong>12-24 hours notice:</strong> 50% refund</li>
                    <li>• <strong>Less than 12 hours:</strong> No refund</li>
                    <li>• <strong>Emergency situations:</strong> Case-by-case consideration</li>
                  </ul>
                  
                  <h4 className="font-semibold text-gray-900 mb-3">Refund Process:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Refunds processed within 5-7 business days</li>
                    <li>• Same payment method used for refund</li>
                    <li>• Processing fees may apply for certain payment methods</li>
                  </ul>
                </div>
              </div>

              {/* Limitations and Disclaimers */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4 flex items-center">
                  <AlertTriangle className="w-6 h-6 mr-3 text-saffron-600" />
                  Limitations and Disclaimers
                </h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Service Limitations:</h4>
                  <ul className="space-y-2 text-gray-700 mb-6">
                    <li>• Services subject to availability and capacity</li>
                    <li>• Weather and natural disasters may affect scheduling</li>
                    <li>• Government regulations may impact service delivery</li>
                    <li>• Cultural variations may apply based on region</li>
                  </ul>
                  
                  <h4 className="font-semibold text-gray-900 mb-3">Legal Disclaimers:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• We are not responsible for spiritual outcomes</li>
                    <li>• Legal compliance is the family's responsibility</li>
                    <li>• Third-party services are not under our control</li>
                    <li>• Force majeure events may affect service delivery</li>
                  </ul>
                </div>
              </div>

              {/* Privacy and Confidentiality */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">Privacy and Confidentiality</h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <ul className="space-y-2 text-gray-700">
                    <li>• All family information is kept strictly confidential</li>
                    <li>• Service providers sign confidentiality agreements</li>
                    <li>• No information shared without explicit consent</li>
                    <li>• Secure storage and disposal of sensitive data</li>
                    <li>• Compliance with data protection regulations</li>
                  </ul>
                </div>
              </div>

              {/* Intellectual Property */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">Intellectual Property</h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <ul className="space-y-2 text-gray-700">
                    <li>• PITRU KARMA branding and content are protected</li>
                    <li>• Traditional knowledge and procedures are respected</li>
                    <li>• No unauthorized use of our materials</li>
                    <li>• Photography and recording policies apply</li>
                  </ul>
                </div>
              </div>

              {/* Dispute Resolution */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">Dispute Resolution</h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Resolution Process:</h4>
                  <ul className="space-y-2 text-gray-700 mb-6">
                    <li>• Direct communication and mediation preferred</li>
                    <li>• Customer service team available for concerns</li>
                    <li>• Formal complaints handled within 48 hours</li>
                    <li>• Legal action as last resort only</li>
                  </ul>
                  
                  <h4 className="font-semibold text-gray-900 mb-3">Governing Law:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Indian law governs these terms</li>
                    <li>• Chennai courts have jurisdiction</li>
                    <li>• Alternative dispute resolution encouraged</li>
                  </ul>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">Contact Information</h3>
                <div className="bg-gradient-to-r from-saffron-50 to-orange-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-4">
                    For questions about these Terms of Service, please contact us:
                  </p>
                  <div className="space-y-2 text-gray-700">
                    <p><strong>Email:</strong> legal@pitrukarma.com</p>
                    <p><strong>Phone:</strong> +91 6381 928 351</p>
                    <p><strong>Address:</strong> T. Nagar, Chennai, Tamil Nadu, India</p>
                    <p><strong>Business Hours:</strong> 24/7 Emergency Services Available</p>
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

export default TermsPage; 