import React from 'react';
import Button from '../ui/Button';
import { Plus, Filter } from 'lucide-react';

const TransactionFilters = ({ filterType, onFilterChange, onAddClick }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <span className="font-semibold text-gray-700 dark:text-gray-300">Filter:</span>
          <div className="flex gap-2">
            <button
              onClick={() => onFilterChange('all')}
              className={`
                px-4 py-2 rounded-md font-medium transition-colors
                ${filterType === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }
              `}
            >
              All
            </button>
            <button
              onClick={() => onFilterChange('income')}
              className={`
                px-4 py-2 rounded-md font-medium transition-colors
                ${filterType === 'income'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }
              `}
            >
              Income
            </button>
            <button
              onClick={() => onFilterChange('expense')}
              className={`
                px-4 py-2 rounded-md font-medium transition-colors
                ${filterType === 'expense'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }
              `}
            >
              Expense
            </button>
          </div>
        </div>
        
        <Button
          variant="success"
          onClick={onAddClick}
          icon={<Plus className="w-5 h-5" />}
        >
          Add Transaction
        </Button>
      </div>
    </div>
  );
};

export default TransactionFilters;