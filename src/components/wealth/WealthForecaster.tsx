import React from 'react';
import InputPanel from './InputPanel';
import VisualizationStage from './VisualizationStage';
import { useWealthProjection } from '../../hooks/useWealthProjection';

const WealthForecaster: React.FC = () => {
  const {
    initialCapital, setInitialCapital,
    monthlyContribution, setMonthlyContribution,
    annualYield, setAnnualYield,
    years, setYears,
    projection,
    currentProjectedValue
  } = useWealthProjection();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 lg:p-12 font-sans">
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Header / Title */}
        <div className="col-span-1 lg:col-span-12 mb-4 text-center lg:text-left">
          <h1 className="text-4xl lg:text-5xl font-bold text-[#1A365D] font-serif tracking-tight mb-2">WealthForecaster</h1>
          <p className="text-gray-500 font-inter text-lg max-w-2xl">
            Interactive financial planning dashboard. Adjust your parameters to visualize future growth.
          </p>
        </div>

        {/* Input Panel (Left) */}
        <div className="col-span-1 lg:col-span-4 h-full">
          <InputPanel
            initialCapital={initialCapital}
            setInitialCapital={setInitialCapital}
            monthlyContribution={monthlyContribution}
            setMonthlyContribution={setMonthlyContribution}
            annualYield={annualYield}
            setAnnualYield={setAnnualYield}
          />
        </div>

        {/* Visualization Stage (Right/Main) */}
        <div className="col-span-1 lg:col-span-8 h-full min-h-[600px]">
          <VisualizationStage
            data={projection}
            years={years}
            currentValue={currentProjectedValue}
            setYears={setYears}
          />
        </div>
      </div>
    </div>
  );
};

export default WealthForecaster;
