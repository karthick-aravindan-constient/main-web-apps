import React from 'react';

interface StandardImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  fit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
}

const StandardImage: React.FC<StandardImageProps> = ({
  src,
  alt,
  className = '',
  width = 400,
  height = 300,
  fit = 'cover'
}) => {
  return (
    <img
      src={src}
      alt={alt}
      className={`w-full h-48 lg:h-48 object-${fit} object-center ${className}`}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        objectFit: fit,
        objectPosition: 'center'
      }}
    />
  );
};

export default StandardImage; 