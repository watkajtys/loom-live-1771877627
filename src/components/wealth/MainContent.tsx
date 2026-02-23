import React from 'react';
import TopNav from './TopNav';
import SummaryCards from './SummaryCards';
import LineGraph from './LineGraph';
import TimelineScrubber from './TimelineScrubber';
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
  return (
    <div className="flex-1 ml-80 bg-gray-50 min-h-screen font-sans">
        <TopNav />
        
        <div className="p-8 max-w-7xl mx-auto">
            <SummaryCards 
                initialCapital={initialCapital}
                monthlyContribution={monthlyContribution}
                years={years}
                currentProjectedValue={currentProjectedValue}
            />

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <div className="mb-6 flex justify-between items-end">
                    <div>
                        <h3 className="text-lg font-bold text-[#1A365D] font-serif">Wealth Growth Projection</h3>
                        <p className="text-sm text-gray-400 font-inter">Visualize your potential returns over time.</p>
                    </div>
                     <div className="text-right">
                        <span className="text-sm font-semibold text-gray-400 font-inter uppercase tracking-wider">Timeline</span>
                        <div className="text-2xl font-bold text-[#1A365D] font-serif">{years.toFixed(1)} <span className="text-sm text-gray-400 font-medium">Years</span></div>
                    </div>
                </div>

                <div className="mb-8">
                    <LineGraph data={projection} years={years} />
                </div>

                <div className="px-4">
                    <TimelineScrubber years={years} onChange={setYears} maxYears={50} />
                </div>
            </div>
        </div>
    </div>
  );
};

export default MainContent;
