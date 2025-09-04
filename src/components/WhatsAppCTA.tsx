import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppCTAProps {
  message?: string;
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}

const WhatsAppCTA: React.FC<WhatsAppCTAProps> = ({ 
  message = "Hello PITRU KARMA, I need assistance with funeral/ritual services.",
  className = "",
  children,
  onClick
}) => {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || "916381928351";
  
  const handleWhatsAppClick = () => {
    if (onClick) {
      onClick();
    }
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
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || "916381928351";
  
  const handleWhatsAppClick = () => {
    const message = "Hello PITRU KARMA, I need assistance with funeral/ritual services.";
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={handleWhatsAppClick}
        className="w-14 h-14 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition-all duration-200 flex items-center justify-center animate-pulse hover:scale-110"
        title="Contact us on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
};

export default WhatsAppCTA;