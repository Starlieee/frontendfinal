import React from 'react';
import { Pencil, Trash2, Calendar, Tag } from 'lucide-react';
import Button from '../ui/Button';

const TransactionCard = ({ transaction, onEdit, onDelete }) => {
  const isIncome = transaction.type === 'income';
  
  const handleDelete = () => {
    onDelete(transaction.id);
  };

  const handleEdit = () => {
    onEdit(transaction);
  };

  return (
    <div className={`
      bg-white dark:bg-gray-800 
      rounded-lg shadow-md p-6 
      border-l-4 
      hover:shadow-xl 
      transition-all duration-300
      ${isIncome ? 'border-green-500' : 'border-red-500'}
    `}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`
              px-3 py-1 rounded-full text-sm font-semibold
              ${isIncome ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}
            `}>
              {isIncome ? 'Income' : 'Expense'}
            </span>
          </div>
          
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
            {transaction.description}
          </h3>
          
          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-1">
              <Tag className="w-4 h-4" />
              <span>{transaction.category}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{new Date(transaction.date).toLocaleDateString('id-ID')}</span>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <p className={`
            text-2xl font-bold
            ${isIncome ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}
          `}>
            {isIncome ? '+' : '-'} Rp {parseFloat(transaction.amount).toLocaleString('id-ID')}
          </p>
        </div>
      </div>
      
      <div className="flex gap-2 mt-4 pt-4 border-t dark:border-gray-700">
        <Button 
          variant="primary" 
          onClick={handleEdit}
          icon={<Pencil className="w-4 h-4" />}
          size="sm"
          className="flex-1"
        >
          Edit
        </Button>
        <Button 
          variant="danger" 
          onClick={handleDelete}
          icon={<Trash2 className="w-4 h-4" />}
          size="sm"
          className="flex-1"
        >
          Delete
        </Button>
      </div>
    </div>
  );
};

export default TransactionCard;