import React from 'react';
import Card from '../ui/Card';
import TransactionCard from './TransactionCard';

const TransactionList = ({ transactions, onEdit, onDelete }) => {
  if (transactions.length === 0) {
    return (
      <Card className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          No transactions found. Add your first transaction!
        </p>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {transactions.map(transaction => (
        <TransactionCard
          key={transaction.id}
          transaction={transaction}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TransactionList;