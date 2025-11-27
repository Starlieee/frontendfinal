import React from 'react';

const Card = ({ children, className = '' }) => {
  return (
    <div className={`
      bg-white dark:bg-gray-800 
      rounded-lg shadow-md 
      p-6 
      hover:shadow-xl 
      transition-shadow duration-300
      ${className}
    `}>
      {children}
    </div>
  );
};

export default Card;