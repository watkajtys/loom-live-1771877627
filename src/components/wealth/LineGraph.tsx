import React, { useMemo, useState } from 'react';
import type { ProjectionDataPoint } from '../../hooks/useWealthProjection';

interface LineGraphProps {
  data: ProjectionDataPoint[];
  years: number; // current scrubber position (0-50)
}

const LineGraph: React.FC<LineGraphProps> = ({ data, years }) => {
  const width = 1000;
  const height = 500;
  const padding = 60; // Increased padding for labels

  const [hoverX, setHoverX] = useState<number | null>(null);

  const maxVal = useMemo(() => {
      const max = Math.max(...data.map(d => d.value));
      return max > 0 ? max : 10000;
  }, [data]);
  const maxYear = 50;

  const getX = (year: number) => (year / maxYear) * (width - 2 * padding) + padding;
  const getY = (val: number) => height - padding - (val / maxVal) * (height - 2 * padding);

  const pathData = useMemo(() => {
    return data.map((d, i) => {
        return `${i === 0 ? 'M' : 'L'} ${getX(d.year)} ${getY(d.value)}`;
    }).join(' ');
  }, [data, maxVal]);

  const currentX = getX(years);
  
  const targetMonth = years * 12;
  const lowerIndex = Math.min(data.length - 1, Math.floor(targetMonth));
  const upperIndex = Math.min(data.length - 1, Math.ceil(targetMonth));
  const lower = data[lowerIndex];
  const upper = data[upperIndex];
  
  const fraction = targetMonth - lowerIndex;
  const currentVal = lower.value + (upper.value - lower.value) * fraction;
  const currentY = getY(currentVal);

  // Grid Lines
  const gridLines = [0, 0.25, 0.5, 0.75, 1].map(ratio => {
      const val = maxVal * ratio;
      const y = getY(val);
      return (
          <g key={ratio}>
              <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#e5e7eb" strokeWidth="1" />
              <text x={padding - 10} y={y + 5} textAnchor="end" className="text-xs fill-gray-400 font-inter">
                  ${(val / 1000).toFixed(0)}k
              </text>
          </g>
      );
  });
  
  // Tooltip Logic
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      // Convert x back to year
      // x = (year / maxYear) * (width - 2*padding) + padding
      // x - padding = (year / maxYear) * (width - 2*padding)
      // (x - padding) / (width - 2*padding) = year / maxYear
      let year = ((x - padding) / (width - 2 * padding)) * maxYear;
      year = Math.max(0, Math.min(maxYear, year));
      setHoverX(year);
  };

  const handleMouseLeave = () => {
      setHoverX(null);
  };

  // Hover Point
  let hoverPoint = null;
  if (hoverX !== null) {
      const hoverMonth = hoverX * 12;
      const hLowerIndex = Math.min(data.length - 1, Math.floor(hoverMonth));
      const hUpperIndex = Math.min(data.length - 1, Math.ceil(hoverMonth));
      const hLower = data[hLowerIndex];
      const hUpper = data[hUpperIndex];
      const hFraction = hoverMonth - hLowerIndex;
      const hVal = hLower.value + (hUpper.value - hLower.value) * hFraction;
      
      const hX = getX(hoverX);
      const hY = getY(hVal);
      
      // Keep tooltip inside bounds
      const tooltipWidth = 120;
      let tooltipX = hX;
      if (hX < padding + tooltipWidth/2) tooltipX = padding + tooltipWidth/2;
      if (hX > width - padding - tooltipWidth/2) tooltipX = width - padding - tooltipWidth/2;

      hoverPoint = (
          <g>
              <line x1={hX} y1={padding} x2={hX} y2={height - padding} stroke="#1A365D" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" pointerEvents="none" />
              <circle cx={hX} cy={hY} r="5" fill="#1A365D" stroke="white" strokeWidth="2" pointerEvents="none" />
              <rect x={tooltipX - 60} y={hY - 60} width="120" height="45" rx="4" fill="#1A365D" pointerEvents="none" />
              <text x={tooltipX} y={hY - 40} textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" pointerEvents="none" style={{ fontFamily: 'Playfair Display, serif' }}>
                  ${hVal.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </text>
              <text x={tooltipX} y={hY - 25} textAnchor="middle" fill="#EBF4FF" fontSize="10" pointerEvents="none" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Year {hoverX.toFixed(1)}
              </text>
          </g>
      );
  }

  return (
    <div className="w-full aspect-[2/1] bg-white rounded-xl shadow-inner border border-gray-100/50 p-4 relative font-sans">
      <svg 
        viewBox={`0 0 ${width} ${height}`} 
        className="w-full h-full overflow-visible cursor-crosshair"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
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

         {/* Grid Lines */}
         {gridLines}
         
         {/* Filled Area */}
         <path 
           d={`${pathData} L ${getX(maxYear)} ${height - padding} L ${padding} ${height - padding} Z`} 
           fill="url(#areaGradient)" 
           className="transition-all duration-300 ease-out pointer-events-none"
         />

         {/* Main Line */}
         <path 
           d={pathData} 
           fill="none" 
           stroke="#1A365D" 
           strokeWidth="3" 
           strokeLinecap="round"
           strokeLinejoin="round"
           className="transition-all duration-300 ease-out pointer-events-none" 
         />

         {/* Scrubber Indicator (Current Year) */}
         <line 
           x1={currentX} y1={padding} 
           x2={currentX} y2={height - padding} 
           stroke="#1A365D" 
           strokeWidth="2" 
           opacity="0.8"
           pointerEvents="none"
         />

         {/* Current Value Point */}
         <circle 
           cx={currentX} 
           cy={currentY} 
           r="6" 
           fill="#1A365D" 
           stroke="white" 
           strokeWidth="2" 
           className="transition-all duration-75 ease-linear shadow-lg pointer-events-none" 
           style={{ filter: 'url(#glow)' }}
         />

         {/* Hover Tooltip */}
         {hoverPoint}

      </svg>
      
      {/* Axis Labels */}
      <div className="absolute bottom-2 w-full flex justify-between px-12 text-xs text-gray-400 font-inter pointer-events-none">
          <span>Year 0</span>
          <span>Year 50</span>
      </div>
    </div>
  );
};

export default LineGraph;
