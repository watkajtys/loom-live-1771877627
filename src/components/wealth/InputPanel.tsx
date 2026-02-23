import React from 'react';
import RangeSlider from './RangeSlider';

interface InputPanelProps {
  initialCapital: number;
  setInitialCapital: (val: number) => void;
  monthlyContribution: number;
  setMonthlyContribution: (val: number) => void;
  annualYield: number;
  setAnnualYield: (val: number) => void;
}

const InputPanel: React.FC<InputPanelProps> = ({
  initialCapital,
  setInitialCapital,
  monthlyContribution,
  setMonthlyContribution,
  annualYield,
  setAnnualYield,
}) => {
  return (
    <div className="flex flex-col gap-10 p-8 bg-white rounded-2xl shadow-xl border border-gray-100/50">
      <div className="border-b border-gray-100 pb-4 mb-2">
        <h2 className="text-2xl font-bold text-[#1A365D] font-serif tracking-tight">Financial Inputs</h2>
        <p className="text-sm text-gray-400 mt-1 font-inter">Adjust variables to forecast growth</p>
      </div>
      
      <div className="space-y-8">
        <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100/50 hover:bg-white hover:shadow-md transition-all duration-300">
          <RangeSlider
            label="Initial Capital"
            value={initialCapital}
            min={0}
            max={100000}
            step={1000}
            prefix="$"
            onChange={setInitialCapital}
          />
        </div>

        <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100/50 hover:bg-white hover:shadow-md transition-all duration-300">
          <RangeSlider
            label="Monthly Contribution"
            value={monthlyContribution}
            min={0}
            max={5000}
            step={50}
            prefix="$"
            onChange={setMonthlyContribution}
          />
        </div>

        <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100/50 hover:bg-white hover:shadow-md transition-all duration-300">
          <RangeSlider
            label="Expected Annual Yield"
            value={annualYield}
            min={0}
            max={15}
            step={0.1}
            suffix="%"
            onChange={setAnnualYield}
          />
        </div>
      </div>
    </div>
  );
};

export default InputPanel;
