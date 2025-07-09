import React, { useState } from 'react';
import { Upload, CheckCircle, AlertCircle, FileText, Phone, Mail, MapPin } from 'lucide-react';
import { supabase } from '../lib/supabase';

const VendorRegistrationPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    service_type: '',
    city_zone: '',
    phone_number: '',
    email_address: '',
    experience: '',
    live_availability: false
  });

  const [files, setFiles] = useState({
    aadhaar: null as File | null,
    gst_certificate: null as File | null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const serviceTypes = [
    'Priest',
    'Florist',
    'Ambulance Service',
    'Caterer',
    'Crematorium',
    'Transportation',
    'Photography',
    'Astrologer',
    'Others'
  ];

  const cityZones = [
    'T. Nagar',
    'Adyar',
    'Anna Nagar',
    'Velachery',
    'Mylapore',
    'Triplicane',
    'Tambaram',
    'Chrompet',
    'Porur',
    'OMR Corridor',
    'ECR Route',
    'Other Chennai Areas'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fileType: 'aadhaar' | 'gst_certificate') => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB');
        return;
      }
      
      // Validate file type
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      if (!allowedTypes.includes(file.type)) {
        alert('Please upload PDF, JPEG, or PNG files only');
        return;
      }

      setFiles(prev => ({
        ...prev,
        [fileType]: file
      }));
    }
  };

  const uploadFile = async (file: File, path: string): Promise<string | null> => {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `${path}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('vendor-documents')
        .upload(filePath, file);

      if (uploadError) {
        console.error('Upload error:', uploadError);
        return null;
      }

      const { data } = supabase.storage
        .from('vendor-documents')
        .getPublicUrl(filePath);

      return data.publicUrl;
    } catch (error) {
      console.error('File upload error:', error);
      return null;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      // Validate required fields
      if (!formData.name || !formData.service_type || !formData.city_zone || 
          !formData.phone_number || !formData.email_address || !files.aadhaar) {
        throw new Error('Please fill all required fields and upload Aadhaar document');
      }

      // Upload Aadhaar document
      const aadhaarUrl = await uploadFile(files.aadhaar, 'aadhaar');
      if (!aadhaarUrl) {
        throw new Error('Failed to upload Aadhaar document');
      }

      // Upload GST certificate if provided
      let gstUrl = null;
      if (files.gst_certificate) {
        gstUrl = await uploadFile(files.gst_certificate, 'gst');
      }

      // Submit to database
      const { error } = await supabase
        .from('vendor_applications')
        .insert([
          {
            ...formData,
            aadhaar_url: aadhaarUrl,
            gst_certificate_url: gstUrl,
            status: 'pending'
          }
        ]);

      if (error) {
        throw new Error(error.message);
      }

      setSubmitStatus('success');
      
      // Reset form
      setFormData({
        name: '',
        service_type: '',
        city_zone: '',
        phone_number: '',
        email_address: '',
        experience: '',
        live_availability: false
      });
      setFiles({ aadhaar: null, gst_certificate: null });

    } catch (error) {
      console.error('Submission error:', error);
      setErrorMessage(error instanceof Error ? error.message : 'An error occurred');
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-saffron-50 to-orange-50 py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-6">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Registration Successful!</h2>
            <p className="text-gray-600 mb-6">
              Thank you for registering with PITRU KARMA. We'll review your details and get back to you shortly.
            </p>
            <p className="text-sm text-gray-500 mb-8">
              Our team typically reviews applications within 24-48 hours. You'll receive a confirmation via WhatsApp and email.
            </p>
            <button
              onClick={() => setSubmitStatus('idle')}
              className="inline-flex items-center px-6 py-3 bg-saffron-600 text-white font-semibold rounded-lg hover:bg-saffron-700 transition-colors duration-200"
            >
              Register Another Vendor
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-saffron-50 to-orange-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">
            Vendor Registration
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join our trusted network of service providers and help families during their most important moments.
          </p>
        </div>

        {/* Registration Form */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-saffron-600 to-gold-600 px-8 py-6">
            <h2 className="text-2xl font-bold text-white">Vendor Application Form</h2>
            <p className="text-orange-100 mt-2">Please fill all required fields marked with *</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {submitStatus === 'error' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center">
                <AlertCircle className="w-5 h-5 text-red-600 mr-3" />
                <span className="text-red-700">{errorMessage}</span>
              </div>
            )}

            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors duration-200"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service Type *
                </label>
                <select
                  name="service_type"
                  value={formData.service_type}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors duration-200"
                >
                  <option value="">Select Service Type</option>
                  {serviceTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City / Zone *
                </label>
                <select
                  name="city_zone"
                  value={formData.city_zone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors duration-200"
                >
                  <option value="">Select City/Zone</option>
                  {cityZones.map(zone => (
                    <option key={zone} value={zone}>{zone}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="tel"
                    name="phone_number"
                    value={formData.phone_number}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors duration-200"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    name="email_address"
                    value={formData.email_address}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors duration-200"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    name="live_availability"
                    checked={formData.live_availability}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-saffron-600 border-gray-300 rounded focus:ring-saffron-500"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Available for Live Rituals
                  </span>
                </label>
                <p className="text-xs text-gray-500 mt-1">
                  Check if you're available for immediate/emergency services
                </p>
              </div>
            </div>

            {/* Experience */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Experience & Qualifications
              </label>
              <textarea
                name="experience"
                value={formData.experience}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors duration-200"
                placeholder="Describe your experience, qualifications, certifications, and any special skills..."
              />
            </div>

            {/* Document Uploads */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Aadhaar Card * (PDF/Image, Max 5MB)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-saffron-400 transition-colors duration-200">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileChange(e, 'aadhaar')}
                    className="hidden"
                    id="aadhaar-upload"
                    required
                  />
                  <label htmlFor="aadhaar-upload" className="cursor-pointer">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">
                      {files.aadhaar ? files.aadhaar.name : 'Click to upload Aadhaar'}
                    </p>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GST Certificate (Optional, PDF/Image, Max 5MB)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-saffron-400 transition-colors duration-200">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileChange(e, 'gst_certificate')}
                    className="hidden"
                    id="gst-upload"
                  />
                  <label htmlFor="gst-upload" className="cursor-pointer">
                    <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">
                      {files.gst_certificate ? files.gst_certificate.name : 'Click to upload GST Certificate'}
                    </p>
                  </label>
                </div>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="bg-orange-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Terms & Conditions</h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• All information provided must be accurate and verifiable</li>
                <li>• Background verification will be conducted for all vendors</li>
                <li>• Service quality standards must be maintained at all times</li>
                <li>• Vendors must be available as per agreed schedules</li>
                <li>• PITRU KARMA reserves the right to terminate partnerships for quality issues</li>
              </ul>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-saffron-600 to-gold-600 text-white font-semibold rounded-lg hover:from-saffron-700 hover:to-gold-700 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Upload className="mr-2 w-5 h-5" />
                    Submit Application
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VendorRegistrationPage;