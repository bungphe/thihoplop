import React, { useMemo } from 'react';

// Generates a stable list of image URLs
const usePhotos = (count: number) => {
  return useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      // Using picsum with specific seeds to keep images consistent between renders but random-looking
      src: `https://picsum.photos/300/200?random=${i + 100}`,
      rotation: Math.random() * 10 - 5 // Random rotation between -5 and 5 deg
    }));
  }, [count]);
};

const PhotoBackground: React.FC = () => {
  const photos = usePhotos(24);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-stone-100 pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-100/50 to-blue-100/50 mix-blend-multiply z-10" />
      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 p-4 opacity-60">
        {photos.map((photo) => (
          <div 
            key={photo.id} 
            className="rounded-lg shadow-md overflow-hidden transform transition-transform duration-1000"
            style={{ transform: `rotate(${photo.rotation}deg)` }}
          >
            <img 
              src={photo.src} 
              alt="Class memory" 
              className="w-full h-32 object-cover grayscale hover:grayscale-0 transition-all duration-700" 
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PhotoBackground;