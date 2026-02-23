import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export interface ProjectionDataPoint {
  month: number;
  year: number;
  value: number;
}

export const useWealthProjection = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const getParam = (key: string, def: number) => {
      const val = searchParams.get(key);
      return val !== null ? parseFloat(val) : def;
  };

  // Local state initialized from URL
  const [initialCapital, setInitialCapitalState] = useState(getParam('capital', 10000));
  const [monthlyContribution, setMonthlyContributionState] = useState(getParam('monthly', 500));
  const [annualYield, setAnnualYieldState] = useState(getParam('yield', 7));
  const [years, setYearsState] = useState(getParam('years', 10));

  // Listen for external URL changes (e.g. back button)
  useEffect(() => {
    setInitialCapitalState(getParam('capital', 10000));
    setMonthlyContributionState(getParam('monthly', 500));
    setAnnualYieldState(getParam('yield', 7));
    setYearsState(getParam('years', 10));
  }, [searchParams]);

  // Helper to update URL without adding to history stack (replace: true)
  const updateParam = (key: string, value: number) => {
      setSearchParams(prev => {
          const newParams = new URLSearchParams(prev);
          newParams.set(key, value.toString());
          return newParams;
      }, { replace: true });
  };

  const setInitialCapital = (val: number) => {
      setInitialCapitalState(val);
      updateParam('capital', val);
  };
  
  const setMonthlyContribution = (val: number) => {
      setMonthlyContributionState(val);
      updateParam('monthly', val);
  };

  const setAnnualYield = (val: number) => {
      setAnnualYieldState(val);
      updateParam('yield', val);
  };

  const setYears = (val: number) => {
      setYearsState(val);
      updateParam('years', val);
  };

  // Calculate projection
  const projection = useMemo<ProjectionDataPoint[]>(() => {
    const data: ProjectionDataPoint[] = [];
    const monthlyRate = annualYield / 100 / 12;
    let currentValue = initialCapital;
    
    // Calculate for 50 years max
    const maxYears = 50;
    const totalMonths = maxYears * 12;

    data.push({ month: 0, year: 0, value: initialCapital });

    for (let i = 1; i <= totalMonths; i++) {
      currentValue = currentValue * (1 + monthlyRate) + monthlyContribution;
      data.push({ month: i, year: i / 12, value: currentValue });
    }
    return data;
  }, [initialCapital, monthlyContribution, annualYield]);

  // Get current projected value based on scrubber position
  const currentProjectedValue = useMemo(() => {
    // Linear interpolation for smoother value
    const targetMonth = years * 12;
    const lowerIndex = Math.floor(targetMonth);
    const upperIndex = Math.ceil(targetMonth);
    
    const lower = projection[lowerIndex] || projection[projection.length - 1];
    const upper = projection[upperIndex] || projection[projection.length - 1];
    
    if (lowerIndex === upperIndex) return lower.value;
    
    const fraction = targetMonth - lowerIndex;
    return lower.value + (upper.value - lower.value) * fraction;
  }, [projection, years]);

  return {
    initialCapital, setInitialCapital,
    monthlyContribution, setMonthlyContribution,
    annualYield, setAnnualYield,
    years, setYears,
    projection,
    currentProjectedValue
  };
};
