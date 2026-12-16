import React, { useState, useEffect } from 'react';
import { CultureItem } from '@/types';

export interface CultureCarouselProps {
  items: CultureItem[];
  autoplay?: boolean;
  interval?: number;
  onItemClick?: (item: CultureItem) => void;
  className?: string;
}

export const CultureCarousel: React.FC<CultureCarouselProps> = ({
  items,
  autoplay = true,
  interval = 5000,
  onItemClick,
  className = '',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoplay || items.length === 0) return;
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, interval);
    
    return () => clearInterval(timer);
  }, [autoplay, interval, items.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (items.length === 0) {
    return <div className="text-center text-gray-500 py-12">暂无内容</div>;
  }

  const currentItem = items[currentIndex];

  return (
    <div className={`culture-carousel ${className}`}>
      <div className="relative w-full h-[400px] rounded-xl overflow-hidden shadow-lg">
        <img
          src={currentItem.image}
          alt={currentItem.title}
          className="w-full h-full object-cover"
        />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
          <h3 className="text-white mb-2">{currentItem.title}</h3>
          <p className="text-white/90 text-sm mb-3">
            {currentItem.description}
          </p>
          {currentItem.tags && (
            <div className="flex gap-2 flex-wrap">
              {currentItem.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-white/20 rounded text-xs backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
        
        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors text-gray-800 text-xl"
        >
          ‹
        </button>
        
        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors text-gray-800 text-xl"
        >
          ›
        </button>
        
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex ? 'bg-white w-6' : 'bg-white/50 w-2'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
