import React from 'react';
import TopNav from './TopNav';
import SummaryCards from './SummaryCards';
import LineGraph from './LineGraph';
import TimelineScrubber from './TimelineScrubber';
import RollingNumber from './RollingNumber';
import type { ProjectionDataPoint } from '../../hooks/useWealthProjection';

interface MainContentProps {
  initialCapital: number;
  monthlyContribution: number;
  years: number;
  setYears: (val: number) => void;
  projection: ProjectionDataPoint[];
  currentProjectedValue: number;
}

const MainContent: React.FC<MainContentProps> = ({
  initialCapital,
  monthlyContribution,
  years,
  setYears,
  projection,
  currentProjectedValue,
}) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="flex-1 ml-80 bg-gray-50 min-h-screen font-sans">
        <TopNav />
        
        <div className="p-12 max-w-6xl mx-auto">
            {/* Hero Section */}
            <div className="mb-12">
                <span className="text-lg font-semibold text-gray-500 font-inter mb-2 block">Projected Wealth</span>
                <div className="text-7xl font-bold text-[#1A365D] font-serif tracking-tight">
                    <RollingNumber value={currentProjectedValue} format={formatCurrency} />
                </div>
            </div>

            <SummaryCards 
                initialCapital={initialCapital}
                monthlyContribution={monthlyContribution}
                years={years}
                currentProjectedValue={currentProjectedValue}
            />

            <div className="mb-6 flex justify-between items-end">
                <div>
                    <h3 className="text-lg font-bold text-[#1A365D] font-inter">Growth Projection</h3>
                    <p className="text-sm text-gray-400 font-inter">Visualize returns over time</p>
                </div>
                 <div className="text-right">
                    <span className="text-sm font-semibold text-gray-400 font-inter uppercase tracking-wider">Timeline</span>
                    <div className="text-2xl font-bold text-[#1A365D] font-serif">{years.toFixed(1)} <span className="text-sm text-gray-400 font-medium">Years</span></div>
                </div>
            </div>

            <div className="mb-8">
                <LineGraph data={projection} years={years} />
            </div>

            <div className="">
                <TimelineScrubber years={years} onChange={setYears} maxYears={50} />
            </div>
        </div>
    </div>
  );
};

export default MainContent;
