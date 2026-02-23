import React, { useMemo } from 'react';
import RollingNumber from './RollingNumber';

interface SummaryCardsProps {
  initialCapital: number;
  monthlyContribution: number;
  years: number;
  currentProjectedValue: number;
}

const SummaryCards: React.FC<SummaryCardsProps> = ({
  initialCapital,
  monthlyContribution,
  years,
  currentProjectedValue,
}) => {
  const totalInvested = useMemo(() => {
    return initialCapital + (monthlyContribution * 12 * years);
  }, [initialCapital, monthlyContribution, years]);

  const totalInterest = useMemo(() => {
    return currentProjectedValue - totalInvested;
  }, [currentProjectedValue, totalInvested]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="flex gap-12 mb-8 w-full font-sans border-b border-gray-200 pb-8">
      {/* Total Invested */}
      <div>
        <div className="flex items-center gap-2 mb-1">
           <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider font-inter">Total Invested</span>
        </div>
        <div className="text-2xl font-bold text-[#1A365D] font-serif tracking-tight">
             <RollingNumber value={totalInvested} format={formatCurrency} />
        </div>
        <div className="mt-1 text-xs font-medium text-gray-400 font-inter">
            Base capital + contributions
        </div>
      </div>

      {/* Total Interest */}
      <div>
        <div className="flex items-center gap-2 mb-1">
           <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider font-inter">Interest Earned</span>
        </div>
        <div className="text-2xl font-bold text-[#1A365D] font-serif tracking-tight">
            <RollingNumber value={totalInterest} format={formatCurrency} />
        </div>
        <div className="mt-1 flex items-center gap-1 font-inter">
             <span className="text-xs font-bold text-green-600">
                 +{((totalInterest / (totalInvested || 1)) * 100).toFixed(1)}%
             </span>
             <span className="text-xs text-gray-400 ml-1">growth</span>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
