import React from 'react';

interface RangeSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  onChange: (value: number) => void;
}

const RangeSlider: React.FC<RangeSliderProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  prefix = '',
  suffix = '',
  onChange,
}) => {
  const percentage = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

  return (
    <div className="flex flex-col gap-3 w-full group">
      <div className="flex justify-between items-end font-inter">
        <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{label}</label>
        <div className="text-xl font-bold font-serif text-[#1A365D] bg-white px-2 py-1 rounded shadow-sm border border-gray-100">
           {prefix}{value.toLocaleString()}{suffix}
        </div>
      </div>
      <div className="relative w-full h-8 flex items-center select-none">
        {/* Track Background */}
        <div className="absolute w-full h-2 bg-[#EBF4FF] rounded-full overflow-hidden">
             {/* Filled Track */}
             <div 
               className="h-full bg-[#1A365D] transition-all duration-75 ease-out" 
               style={{ width: `${percentage}%` }}
             />
        </div>
        
        {/* Native Input Range (Invisible but interactive) */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="absolute w-full h-full opacity-0 cursor-ew-resize z-20"
        />

        {/* Custom Thumb */}
        <div 
            className="absolute h-6 w-6 bg-white border-[3px] border-[#1A365D] rounded-full shadow-lg pointer-events-none z-10 transform -translate-x-1/2 transition-transform duration-150 ease-out group-hover:scale-110"
            style={{ left: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default RangeSlider;
