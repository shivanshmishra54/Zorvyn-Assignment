export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
  }).format(date);
};

export const calculateInsights = (transactions) => {
  let income = 0;
  let expenses = 0;
  const categories = {};

  transactions.forEach(tx => {
    if (tx.type === 'income') {
      income += tx.amount;
    } else {
      expenses += tx.amount;
      categories[tx.category] = (categories[tx.category] || 0) + tx.amount;
    }
  });

  const savings = income - expenses;
  const savingsPercent = income > 0 ? (savings / income) * 100 : 0;

  let highestCategory = null;
  let maxSpend = 0;
  for (const [cat, amt] of Object.entries(categories)) {
    if (amt > maxSpend) {
      highestCategory = cat;
      maxSpend = amt;
    }
  }

  return {
    totalIncome: income,
    totalExpenses: expenses,
    netBalance: income - expenses,
    netSavings: savings,
    savingsPercent: savingsPercent.toFixed(1),
    highestCategory: highestCategory ? { name: highestCategory, amount: maxSpend } : null,
    categoriesData: Object.entries(categories)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  };
};
