import React from 'react';

const ChartCard = ({ title, children, className }) => {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 ${className || ''}`}>
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {title}
        </h3>
      )}
      <div className="chart-container">
        {children}
      </div>
    </div>
  );
};

export default ChartCard; // ⚠️ MAKE SURE THIS LINE EXISTS