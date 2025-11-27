import React, { useState, useEffect } from 'react';
import Header from "./components/layout/Header";
import Container from "./components/layout/Container";
import StatCard from "./components/dashboard/StatCard";
import PieChartCard from "./components/dashboard/PieChartCard";
import BarChartCard from "./components/dashboard/BarChartCard";
import TransactionFilters from "./components/transactions/TransactionFilters";
import TransactionForm from "./components/transactions/TransactionForm";
import TransactionList from "./components/transactions/TransactionList";
import Modal from "./components/ui/Modal";
import { api } from "./services/api";
import { useDarkMode } from "./hooks/useDarkMode";
import { calculateStats, getCategoryData, getBarChartData } from "./utils/formatters";
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [filterType, setFilterType] = useState('all');
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  useEffect(() => {
    fetchTransactions();
  }, []);

  useEffect(() => {
    if (filterType === 'all') {
      setFilteredTransactions(transactions);
    } else {
      setFilteredTransactions(
        transactions.filter(t => t.type === filterType)
      );
    }
  }, [transactions, filterType]);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const data = await api.getAllTransactions();
      setTransactions(data);
    } catch (error) {
      console.error('Failed to fetch transactions:', error);
      alert('Failed to load transactions. Please ensure the backend server is running (npm run dev:all).');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTransaction = async (transactionData) => {
    try {
      await api.createTransaction(transactionData);
      await fetchTransactions();
      setIsModalOpen(false);
      alert('Transaction created successfully!');
    } catch (error) {
      alert('Failed to create transaction');
    }
  };

  const handleUpdateTransaction = async (transactionData) => {
    try {
      await api.updateTransaction(editingTransaction.id, transactionData);
      await fetchTransactions();
      setIsModalOpen(false);
      setEditingTransaction(null);
      alert('Transaction updated successfully!');
    } catch (error) {
      alert('Failed to update transaction');
    }
  };

  const handleDeleteTransaction = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await api.deleteTransaction(id);
        await fetchTransactions();
        alert('Transaction deleted successfully!');
      } catch (error) {
        alert('Failed to delete transaction');
      }
    }
  };

  const handleEditClick = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleAddClick = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  const stats = calculateStats(transactions);
  const categoryData = getCategoryData(transactions);
  const barChartData = getBarChartData(transactions);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-300">Loading transactions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />

      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Balance"
            value={stats.balance}
            icon={<Wallet className="w-8 h-8" />}
            color="blue"
          />
          <StatCard
            title="Income"
            value={stats.income}
            icon={<TrendingUp className="w-8 h-8" />}
            color="green"
          />
          <StatCard
            title="Expense"
            value={stats.expense}
            icon={<TrendingDown className="w-8 h-8" />}
            color="red"
          />
          <StatCard
            title="Savings"
            value={stats.savings}
            icon={<PiggyBank className="w-8 h-8" />}
            color="purple"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <PieChartCard data={categoryData} />
          <BarChartCard data={barChartData} />
        </div>

        <TransactionFilters
          filterType={filterType}
          onFilterChange={setFilterType}
          onAddClick={handleAddClick}
        />

        <TransactionList
          transactions={filteredTransactions}
          onEdit={handleEditClick}
          onDelete={handleDeleteTransaction}
        />
      </Container>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingTransaction ? 'Edit Transaction' : 'Add New Transaction'}
      >
        <TransactionForm
          transaction={editingTransaction}
          onSubmit={editingTransaction ? handleUpdateTransaction : handleCreateTransaction}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  );
}

export default App;