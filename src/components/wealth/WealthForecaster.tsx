import React from 'react';
import Sidebar from './Sidebar';
import MainContent from './MainContent';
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
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar
        initialCapital={initialCapital}
        setInitialCapital={setInitialCapital}
        monthlyContribution={monthlyContribution}
        setMonthlyContribution={setMonthlyContribution}
        annualYield={annualYield}
        setAnnualYield={setAnnualYield}
      />
      
      <MainContent
        initialCapital={initialCapital}
        monthlyContribution={monthlyContribution}
        years={years}
        setYears={setYears}
        projection={projection}
        currentProjectedValue={currentProjectedValue}
      />
    </div>
  );
};

export default WealthForecaster;
