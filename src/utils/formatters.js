// Format currency to IDR
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
};

// Format date
export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Calculate statistics
export const calculateStats = (transactions) => {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);
  
  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);
  
  const savings = transactions
    .filter(t => t.category === 'Emergency Fund' || t.category === 'Retirement')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);
  
  const balance = income - expense;

  return { income, expense, savings, balance };
};

// Get data for pie chart (by category)
export const getCategoryData = (transactions) => {
  const categoryTotals = {};
  
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      if (!categoryTotals[t.category]) {
        categoryTotals[t.category] = 0;
      }
      categoryTotals[t.category] += parseFloat(t.amount);
    });

  return Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value
  }));
};

// Get data for bar chart (income vs expense by month)
export const getBarChartData = (transactions) => {
  const monthlyData = {};

  transactions.forEach(t => {
    const date = new Date(t.date);
    const monthYear = `${date.toLocaleString('id-ID', { month: 'short' })} ${date.getFullYear()}`;
    
    if (!monthlyData[monthYear]) {
      monthlyData[monthYear] = { month: monthYear, income: 0, expense: 0 };
    }

    if (t.type === 'income') {
      monthlyData[monthYear].income += parseFloat(t.amount);
    } else {
      monthlyData[monthYear].expense += parseFloat(t.amount);
    }
  });

  return Object.values(monthlyData).slice(-6); // Last 6 months
};