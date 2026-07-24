import React, { useState, useRef } from 'react';
import { Sparkles, SlidersHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  title = "Hair Botox Transformation",
  description = "Eliminates frizzy curls and restores glossy mirror shine."
}) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-luxury border border-beige-200 p-4">
      <div className="mb-3 flex justify-between items-center">
        <div>
          <h3 className="font-heading font-bold text-lg text-luxury-dark">{title}</h3>
          <p className="text-xs text-gray-500">{description}</p>
        </div>
        <span className="text-xs font-semibold text-gold-700 bg-gold-50 px-2.5 py-1 rounded-full border border-gold-200 flex items-center space-x-1">
          <Sparkles className="w-3 h-3" />
          <span>Interactive Drag</span>
        </span>
      </div>

      <div
        ref={containerRef}
        className="relative h-72 md:h-96 w-full rounded-xl overflow-hidden select-none cursor-ew-resize"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* After Image (Background) */}
        <img
          src={afterImage}
          alt="After Transformation"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-luxury-dark/80 text-gold-300 text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm uppercase tracking-wider">
          AFTER
        </div>

        {/* Before Image (Clipped Overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={beforeImage}
            alt="Before Transformation"
            className="absolute inset-0 w-full h-full object-cover max-w-none"
            style={{ width: containerRef.current ? containerRef.current.offsetWidth : '100%' }}
          />
          <div className="absolute top-3 left-3 bg-luxury-brown/80 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm uppercase tracking-wider">
            BEFORE
          </div>
        </div>

        {/* Divider Bar & Handle */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-10 cursor-ew-resize"
          style={{ left: `calc(${sliderPosition}% - 2px)` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-gold-700 border-2 border-gold-500 flex items-center justify-center shadow-lg">
            <SlidersHorizontal className="w-4 h-4 rotate-90" />
          </div>
        </div>
      </div>
    </div>
  );
}
