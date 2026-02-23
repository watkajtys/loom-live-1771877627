import React from 'react';

interface TimelineScrubberProps {
  years: number;
  maxYears?: number;
  onChange: (years: number) => void;
}

const TimelineScrubber: React.FC<TimelineScrubberProps> = ({
  years,
  maxYears = 50,
  onChange,
}) => {
  const percentage = (years / maxYears) * 100;

  return (
    <div className="w-full pt-8 pb-4 relative select-none">
       <div className="relative w-full h-12 flex items-center">
           {/* Timeline Axis Line */}
           <div className="absolute w-full h-1 bg-gray-200 rounded-full" />
           
           {/* Active Track */}
           <div 
             className="absolute left-0 h-1 bg-[#1A365D] rounded-full" 
             style={{ width: `${percentage}%` }} 
           />

           {/* Ticks */}
           <div className="absolute w-full h-full pointer-events-none">
              {[0, 10, 20, 30, 40, 50].map(y => {
                  const left = (y / maxYears) * 100;
                  return (
                      <div 
                        key={y} 
                        className="absolute top-1/2 transform -translate-y-1/2 flex flex-col items-center"
                        style={{ left: `${left}%` }}
                      >
                          <div className="w-0.5 h-3 bg-gray-300 mt-1" />
                          <span className="text-xs text-gray-400 font-inter mt-2 absolute top-4 transform -translate-x-1/2">{y}y</span>
                      </div>
                  );
              })}
           </div>

           {/* Interaction Layer */}
           <input 
             type="range" 
             min="0" 
             max={maxYears} 
             step="0.1" 
             value={years} 
             onChange={(e) => onChange(parseFloat(e.target.value))}
             className="absolute w-full h-full opacity-0 cursor-ew-resize z-20"
           />

           {/* Visual Handle */}
           <div 
             className="absolute h-5 w-5 bg-[#1A365D] border-2 border-white rounded-full shadow-lg z-10 pointer-events-none transform -translate-x-1/2 transition-transform duration-75"
             style={{ left: `${percentage}%` }}
           >
             {/* Tooltip */}
             <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-[#1A365D] text-white text-xs font-bold px-2 py-1 rounded shadow-sm whitespace-nowrap font-inter">
                Year {Math.floor(years)}
             </div>
           </div>
       </div>
    </div>
  );
};

export default TimelineScrubber;
