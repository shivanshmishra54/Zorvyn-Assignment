import React, { useState } from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Badge } from '../ui/Badge';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Search, Edit, Trash2, ArrowUpDown, Download } from 'lucide-react';
import { Button } from '../ui/Button';

export function TransactionList({ limit, disableSorting = false, disableFilters = false }) {
  const { role, getFilteredTransactions, deleteTransaction, typeFilter, setTypeFilter } = useFinanceStore();
  const [sortField, setSortField] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  let transactions = getFilteredTransactions();

  if (!disableSorting) {
    transactions = transactions.sort((a, b) => {
      let comparison = 0;
      if (sortField === 'date') {
        comparison = new Date(a.date) - new Date(b.date);
      } else if (sortField === 'amount') {
        comparison = a.amount - b.amount;
      }
      return sortOrder === 'desc' ? -comparison : comparison;
    });
  }

  if (limit) transactions = transactions.slice(0, limit);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const handleExportCSV = () => {
    const csvRows = [];
    const headers = ['ID', 'Date', 'Amount', 'Category', 'Type', 'Note'];
    csvRows.push(headers.join(','));
    
    transactions.forEach(tx => {
      csvRows.push([
        tx.id, 
        tx.date, 
        tx.amount, 
        tx.category, 
        tx.type, 
        `"${tx.note || ''}"`
      ].join(','));
    });

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <CardTitle>Recent Transactions</CardTitle>
        {!disableFilters && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
              <button 
                onClick={() => setTypeFilter('all')}
                className={`px-3 py-1 text-xs font-medium rounded-md ${typeFilter === 'all' ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
              >All</button>
              <button 
                onClick={() => setTypeFilter('income')}
                className={`px-3 py-1 text-xs font-medium rounded-md ${typeFilter === 'income' ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
              >Income</button>
              <button 
                onClick={() => setTypeFilter('expense')}
                className={`px-3 py-1 text-xs font-medium rounded-md ${typeFilter === 'expense' ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
              >Expense</button>
            </div>
            
            <Button variant="secondary" size="sm" onClick={handleExportCSV} className="gap-2">
              <Download className="w-4 h-4" /> Export CSV
            </Button>
          </div>
        )}
      </CardHeader>
      
      {transactions.length === 0 ? (
        <CardContent className="flex flex-col items-center justify-center flex-1 py-12 text-center space-y-3">
          <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
            <Search className="w-8 h-8 text-slate-400" />
          </div>
          <div>
            <p className="text-slate-900 dark:text-slate-100 font-medium">No matching results found</p>
            <p className="text-slate-500 text-sm">Try adjusting your search or filters.</p>
          </div>
        </CardContent>
      ) : (
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border-y border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-6 py-3 font-medium">Transaction</th>
                <th className="px-6 py-3 font-medium">Category</th>
                <th className="px-6 py-3 font-medium cursor-pointer hover:text-slate-700 dark:hover:text-slate-200" onClick={() => handleSort('date')}>
                  <div className="flex items-center gap-1">Date <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="px-6 py-3 font-medium cursor-pointer text-right hover:text-slate-700 dark:hover:text-slate-200" onClick={() => handleSort('amount')}>
                  <div className="flex items-center justify-end gap-1"><ArrowUpDown className="w-3 h-3" /> Amount</div>
                </th>
                {role === 'admin' && <th className="px-6 py-3 font-medium text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-900 dark:text-slate-100">{tx.note || tx.category}</p>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="default">{tx.category}</Badge>
                  </td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {formatDate(tx.date)}
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <span className={`font-semibold ${tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-500' : 'text-slate-900 dark:text-slate-100'}`}>
                      {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </span>
                  </td>
                  {role === 'admin' && (
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="flex justify-end gap-2 text-slate-400">
                        <button className="hover:text-indigo-600 transition-colors p-1"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => deleteTransaction(tx.id)} className="hover:text-rose-600 transition-colors p-1"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
