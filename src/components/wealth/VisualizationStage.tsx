import React from 'react';
import LineGraph from './LineGraph';
import TimelineScrubber from './TimelineScrubber';
import RollingNumber from './RollingNumber';
import type { ProjectionDataPoint } from '../../hooks/useWealthProjection';

interface VisualizationStageProps {
  data: ProjectionDataPoint[];
  years: number;
  currentValue: number;
  setYears: (val: number) => void;
}

const VisualizationStage: React.FC<VisualizationStageProps> = ({
  data,
  years,
  currentValue,
  setYears,
}) => {
  // Format currency for display
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl p-8 lg:p-12 shadow-2xl border border-gray-100/50 relative overflow-hidden transition-all duration-500">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#EBF4FF] rounded-full filter blur-[100px] opacity-40 -mr-20 -mt-20 pointer-events-none animate-pulse" />
      
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end relative z-10 gap-6">
        <div>
           <h3 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-3 font-inter">Projected Wealth</h3>
           <div className="text-5xl lg:text-7xl font-bold text-[#1A365D] font-serif tracking-tight leading-none drop-shadow-sm">
             <RollingNumber value={currentValue} format={formatCurrency} duration={800} />
           </div>
        </div>
        <div className="text-right">
           <div className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-2 font-inter">Timeline</div>
           <div className="text-3xl font-bold text-[#1A365D] font-serif">{years.toFixed(1)} <span className="text-lg font-medium text-gray-400">Years</span></div>
        </div>
      </div>

      <div className="flex-grow w-full relative z-10 min-h-[300px]">
        <LineGraph data={data} years={years} />
      </div>

      <div className="mt-10 relative z-10">
        <TimelineScrubber years={years} onChange={setYears} maxYears={50} />
      </div>
    </div>
  );
};

export default VisualizationStage;
