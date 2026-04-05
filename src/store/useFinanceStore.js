import { create } from 'zustand';
import { mockTransactions } from '../data/mockTransactions';

export const useFinanceStore = create((set, get) => ({
  transactions: mockTransactions,
  role: 'admin', // viewer | admin
  searchQuery: '',
  typeFilter: 'all', // all | income | expense

  addTransaction: (transaction) => set((state) => ({
    transactions: [transaction, ...state.transactions]
  })),

  editTransaction: (id, updatedTx) => set((state) => ({
    transactions: state.transactions.map(tx => tx.id === id ? { ...tx, ...updatedTx } : tx)
  })),

  deleteTransaction: (id) => set((state) => ({
    transactions: state.transactions.filter(tx => tx.id !== id)
  })),

  setRole: (role) => set({ role }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setTypeFilter: (filter) => set({ typeFilter: filter }),

  getFilteredTransactions: () => {
    const { transactions, searchQuery, typeFilter } = get();
    return transactions.filter(tx => {
      const matchesType = typeFilter === 'all' || tx.type === typeFilter;
      const matchesSearch = tx.category.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            (tx.note && tx.note.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesType && matchesSearch;
    }).sort((a, b) => new Date(b.date) - new Date(a.date));
  }
}));
