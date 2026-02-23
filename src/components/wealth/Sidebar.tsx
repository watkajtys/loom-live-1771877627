import React from 'react';
import RangeSlider from './RangeSlider';

interface SidebarProps {
  initialCapital: number;
  setInitialCapital: (val: number) => void;
  monthlyContribution: number;
  setMonthlyContribution: (val: number) => void;
  annualYield: number;
  setAnnualYield: (val: number) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  initialCapital,
  setInitialCapital,
  monthlyContribution,
  setMonthlyContribution,
  annualYield,
  setAnnualYield,
}) => {
  return (
    <div className="flex flex-col h-full bg-[#F8F9FA] border-r border-gray-100 p-6 shadow-sm w-80 fixed left-0 top-0 z-30 font-sans">
      <div className="mb-8 mt-4">
        <h2 className="text-xl font-bold text-[#1A365D] font-inter tracking-tight">Parameters</h2>
        <p className="text-xs text-gray-400 mt-1 font-inter">Adjust to simulate growth</p>
      </div>
      
      <div className="space-y-8 flex-grow overflow-y-auto">
        {/* Initial Capital */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 space-y-2">
            <div className="flex items-center gap-2 mb-1">
                <svg className="w-5 h-5 text-[#1A365D]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-semibold text-gray-600 font-inter">Starting Amount</span>
            </div>
            <RangeSlider
                label=""
                value={initialCapital}
                min={0}
                max={100000}
                step={1000}
                prefix="$"
                onChange={setInitialCapital}
            />
        </div>

        {/* Monthly Contribution */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 space-y-2">
            <div className="flex items-center gap-2 mb-1">
                <svg className="w-5 h-5 text-[#1A365D]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                 <span className="text-sm font-semibold text-gray-600 font-inter">Monthly Add</span>
            </div>
            <RangeSlider
                label=""
                value={monthlyContribution}
                min={0}
                max={5000}
                step={50}
                prefix="$"
                onChange={setMonthlyContribution}
            />
        </div>

        {/* Annual Yield */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 space-y-2">
            <div className="flex items-center gap-2 mb-1">
                <svg className="w-5 h-5 text-[#1A365D]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <span className="text-sm font-semibold text-gray-600 font-inter">Annual Yield</span>
            </div>
            <RangeSlider
                label=""
                value={annualYield}
                min={0}
                max={15}
                step={0.1}
                suffix="%"
                onChange={setAnnualYield}
            />
        </div>
      </div>

      <div className="pt-6 border-t border-gray-100 flex gap-3">
          <button 
            className="flex-1 py-2 px-4 bg-gray-100 text-gray-600 font-medium rounded-lg hover:bg-gray-200 transition-colors font-inter text-sm"
            onClick={() => {
                setInitialCapital(10000);
                setMonthlyContribution(500);
                setAnnualYield(7);
            }}
          >
              Reset
          </button>
          <button 
            className="flex-1 py-2 px-4 bg-[#1A365D] text-white font-medium rounded-lg hover:bg-[#152C4E] transition-colors font-inter text-sm shadow-md"
            onClick={() => alert("Settings Saved!")}
          >
              Save
          </button>
      </div>
    </div>
  );
};

export default Sidebar;
