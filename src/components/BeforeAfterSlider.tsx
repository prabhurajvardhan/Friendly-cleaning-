import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BeforeAfterSliderProps {
  image: string;
}

export default function BeforeAfterSlider({ image }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSliderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(event.target.value));
  };

  return (
    <div 
      className="relative w-full aspect-[4/3] md:aspect-video overflow-hidden rounded-xl select-none group bg-gray-100" 
      ref={containerRef}
    >
      {/* Before Image (Background with filter to look dirty) */}
      <img 
        src={image} 
        alt="Before Cleaning" 
        className="absolute inset-0 w-full h-full object-cover" 
        style={{ filter: 'contrast(0.7) brightness(0.7) sepia(0.3) blur(0.5px)' }}
        draggable={false}
      />

      {/* After Image (Clipped, clean) */}
      <img
        src={image}
        alt="After Cleaning"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
        draggable={false}
      />

      {/* Slider Handle Line */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 pointer-events-none transition-transform duration-75"
        style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
      >
        {/* Slider Button */}
        <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 md:w-10 md:h-10 bg-white rounded-full shadow-[0_0_10px_rgba(0,0,0,0.3)] flex items-center justify-center pointer-events-auto transition-transform group-hover:scale-110">
          <ChevronLeft size={20} className="text-gray-500 -mr-1" />
          <ChevronRight size={20} className="text-gray-500 -ml-1" />
        </div>
      </div>

      {/* Invisible Range Input for Interaction */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={handleSliderChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 m-0 p-0"
        aria-label="Compare before and after"
      />

      {/* Labels */}
      <div className="absolute top-4 left-4 bg-black/50 text-white px-2 py-1 rounded text-xs font-medium pointer-events-none z-10 backdrop-blur-sm tracking-wider uppercase">Before</div>
      <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-xs font-medium pointer-events-none z-10 backdrop-blur-sm tracking-wider uppercase">After</div>
    </div>
  );
}
