import React from 'react';
import { formatCurrency } from '../../utils/formatters';

const StatCard = ({ title, value, icon, color }) => {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    red: 'from-red-500 to-red-600',
    purple: 'from-purple-500 to-purple-600'
  };

  return (
    <div className={`bg-gradient-to-br ${colorClasses[color]} rounded-lg shadow-lg p-6 text-white`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-white/80">{title}</span>
        {icon}
      </div>
      <p className="text-3xl font-bold">
        {formatCurrency(value)}
      </p>
    </div>
  );
};

export default StatCard;