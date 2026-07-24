import React from 'react';
import { Star } from 'lucide-react';

export default function RatingStars({ rating = 5, maxStars = 5, size = "w-4 h-4" }) {
  return (
    <div className="flex items-center space-x-1">
      {Array.from({ length: maxStars }).map((_, index) => {
        const filled = index < Math.floor(rating);
        return (
          <Star
            key={index}
            className={`${size} ${filled ? 'text-amber-400 fill-amber-400' : 'text-gray-300 fill-gray-200'}`}
          />
        );
      })}
    </div>
  );
}
