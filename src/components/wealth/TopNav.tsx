import React from 'react';

const TopNav: React.FC = () => {
  return (
    <div className="w-full bg-white border-b border-gray-100 flex items-center justify-between px-8 py-4 sticky top-0 z-20 font-sans">
        <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-[#1A365D] font-inter tracking-tight">WealthForecaster</h1>
        </div>
        <div className="flex items-center gap-6">
            <div className="w-8 h-8 bg-[#EBF4FF] rounded-full flex items-center justify-center text-[#1A365D] font-bold text-xs ml-4">
                WF
            </div>
        </div>
    </div>
  );
};

export default TopNav;
