import React, { useMemo } from 'react';
import type { ProjectionDataPoint } from '../../hooks/useWealthProjection';

interface LineGraphProps {
  data: ProjectionDataPoint[];
  years: number; // current scrubber position (0-50)
}

const LineGraph: React.FC<LineGraphProps> = ({ data, years }) => {
  const width = 1000;
  const height = 500;
  const padding = 40;

  const maxVal = useMemo(() => {
      const max = Math.max(...data.map(d => d.value));
      return max > 0 ? max : 10000; // avoid div by zero
  }, [data]);
  const maxYear = 50;

  // Coordinate transform
  const getX = (year: number) => (year / maxYear) * (width - 2 * padding) + padding;
  const getY = (val: number) => height - padding - (val / maxVal) * (height - 2 * padding);

  // SVG Path construction
  const pathData = useMemo(() => {
    return data.map((d, i) => {
        // Optimization: Reduce points for performance if needed, but 600 points is fine for SVG
        // Actually, let's just render all.
        return `${i === 0 ? 'M' : 'L'} ${getX(d.year)} ${getY(d.value)}`;
    }).join(' ');
  }, [data, maxVal]);

  // Interpolate current point position
  const currentX = getX(years);
  
  const targetMonth = years * 12;
  const lowerIndex = Math.min(data.length - 1, Math.floor(targetMonth));
  const upperIndex = Math.min(data.length - 1, Math.ceil(targetMonth));
  const lower = data[lowerIndex];
  const upper = data[upperIndex];
  
  // Interpolation
  const fraction = targetMonth - lowerIndex;
  const currentVal = lower.value + (upper.value - lower.value) * fraction;
  const currentY = getY(currentVal);

  return (
    <div className="w-full aspect-[2/1] bg-white rounded-xl shadow-inner border border-gray-100/50 p-4">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
         {/* Area Gradient Definition */}
         <defs>
           <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
             <stop offset="0%" stopColor="#1A365D" stopOpacity="0.1" />
             <stop offset="100%" stopColor="#1A365D" stopOpacity="0" />
           </linearGradient>
           <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
           </filter>
         </defs>
         
         {/* Filled Area under the curve */}
         <path 
           d={`${pathData} L ${getX(maxYear)} ${height - padding} L ${padding} ${height - padding} Z`} 
           fill="url(#areaGradient)" 
           className="transition-all duration-300 ease-out"
         />

         {/* The main Line */}
         <path 
           d={pathData} 
           fill="none" 
           stroke="#1A365D" 
           strokeWidth="3" 
           strokeLinecap="round"
           strokeLinejoin="round"
           className="transition-all duration-300 ease-out" 
         />

         {/* Vertical Scrubber Line Indicator on Graph */}
         <line 
           x1={currentX} y1={padding} 
           x2={currentX} y2={height - padding} 
           stroke="#1A365D" 
           strokeWidth="1" 
           strokeDasharray="4 4"
           opacity="0.3"
         />

         {/* Current Value Point */}
         <circle 
           cx={currentX} 
           cy={currentY} 
           r="6" 
           fill="#1A365D" 
           stroke="white" 
           strokeWidth="2" 
           className="transition-all duration-75 ease-linear shadow-lg" 
           style={{ filter: 'url(#glow)' }}
         />
      </svg>
    </div>
  );
};

export default LineGraph;
