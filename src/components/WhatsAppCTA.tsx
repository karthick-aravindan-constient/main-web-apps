import React from 'react';
import { MessageCircle, X } from 'lucide-react';

interface WhatsAppCTAProps {
  message?: string;
  className?: string;
  children?: React.ReactNode;
}

const WhatsAppCTA: React.FC<WhatsAppCTAProps> = ({ 
  message = "Hello PITRU KARMA, I need assistance with funeral/ritual services.",
  className = "",
  children
}) => {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || "919876543210";
  
  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className={`inline-flex items-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all duration-200 shadow-lg hover:shadow-xl ${className}`}
    >
      {children || (
        <>
          <MessageCircle className="mr-2 w-5 h-5" />
          WhatsApp Support
        </>
      )}
    </button>
  );
};

// Floating WhatsApp Button
export const FloatingWhatsApp: React.FC = () => {
  const [isVisible, setIsVisible] = React.useState(true);
  const [isExpanded, setIsExpanded] = React.useState(false);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isExpanded && (
        <div className="mb-4 bg-white rounded-lg shadow-xl p-4 max-w-sm animate-slide-up">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-gray-900">Need Immediate Help?</h4>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Our compassionate team is available 24/7 for emergency funeral and ritual services.
          </p>
          <div className="space-y-2">
            <WhatsAppCTA 
              message="🚨 EMERGENCY: I need immediate funeral service assistance."
              className="w-full justify-center text-sm py-2"
            />
            <WhatsAppCTA 
              message="I would like to inquire about ritual services and pricing."
              className="w-full justify-center text-sm py-2 bg-saffron-600 hover:bg-saffron-700"
            />
          </div>
        </div>
      )}
      
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-14 h-14 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition-all duration-200 flex items-center justify-center animate-pulse"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
};

export default WhatsAppCTA;