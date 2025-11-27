import React from 'react';

const Badge = ({ children, variant = 'default' }) => {
  const variants = {
    income: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    expense: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    savings: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    default: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${variants[variant]}`}>
      {children}
    </span>
  );
};

export default Badge;