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
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 w-full font-sans">
      {/* Card 1: Total Invested */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-center gap-3 mb-2">
           <div className="p-2 bg-[#EBF4FF] rounded-lg">
               <svg className="w-5 h-5 text-[#1A365D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
               </svg>
           </div>
           <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider font-inter">Total Invested</span>
        </div>
        <div className="text-3xl font-bold text-[#1A365D] font-serif tracking-tight">
             <RollingNumber value={totalInvested} format={formatCurrency} />
        </div>
        <div className="mt-2 text-xs font-medium text-gray-400 font-inter">
            Base capital + contributions
        </div>
      </div>

      {/* Card 2: Total Interest */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-center gap-3 mb-2">
           <div className="p-2 bg-[#EBF4FF] rounded-lg">
               <svg className="w-5 h-5 text-[#1A365D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
               </svg>
           </div>
           <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider font-inter">Interest Earned</span>
        </div>
        <div className="text-3xl font-bold text-[#1A365D] font-serif tracking-tight">
            <RollingNumber value={totalInterest} format={formatCurrency} />
        </div>
        <div className="mt-2 flex items-center gap-1 font-inter">
             <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
                 +{((totalInterest / (totalInvested || 1)) * 100).toFixed(1)}%
             </span>
             <span className="text-xs text-gray-400 ml-1">growth</span>
        </div>
      </div>

      {/* Card 3: Projected Wealth */}
      <div className="bg-[#1A365D] p-6 rounded-xl border border-[#1A365D] shadow-lg text-white hover:shadow-xl transition-all relative overflow-hidden group">
         <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-10 -mt-10 pointer-events-none group-hover:scale-110 transition-transform duration-700"></div>
         
         <div className="flex items-center gap-3 mb-2 relative z-10">
           <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
               <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
           </div>
           <span className="text-sm font-semibold text-gray-300 uppercase tracking-wider font-inter">Projected Wealth</span>
        </div>
        <div className="text-4xl font-bold text-white font-serif tracking-tight relative z-10">
            <RollingNumber value={currentProjectedValue} format={formatCurrency} />
        </div>
        <div className="mt-2 flex items-center gap-2 relative z-10 font-inter">
             <span className="text-xs font-bold text-[#1A365D] bg-white px-2 py-0.5 rounded-full shadow-sm">
                 On Track
             </span>
             <span className="text-xs text-gray-300">to meet goal</span>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
