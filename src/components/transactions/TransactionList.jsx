import React, { useState, useMemo } from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Badge } from '../ui/Badge';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Search, Edit, Trash2, ArrowUpDown, Download, CheckCircle2, Clock, AlertCircle, MoreVertical } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

const STATUS_CONFIG = {
  completed: {
    icon: CheckCircle2,
    color: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-50 dark:bg-emerald-500/10',
    label: 'Completed'
  },
  pending: {
    icon: Clock,
    color: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-50 dark:bg-amber-500/10',
    label: 'Pending'
  },
  failed: {
    icon: AlertCircle,
    color: 'text-rose-600 dark:text-rose-400',
    bg: 'bg-rose-50 dark:bg-rose-500/10',
    label: 'Failed'
  },
  flagged: {
    icon: AlertCircle,
    color: 'text-rose-600 dark:text-rose-400',
    bg: 'bg-rose-50 dark:bg-rose-500/10',
    label: 'Flagged'
  }
};

const getAvatarColor = (name) => {
  const colors = [
    'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-400',
    'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400',
    'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400',
    'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400',
    'bg-slate-100 text-slate-700 dark:bg-slate-500/20 dark:text-slate-400',
    'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400',
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

export function TransactionList({ limit, disableSorting = false, disableFilters = false }) {
  const { role, getFilteredTransactions, deleteTransaction, typeFilter, setTypeFilter } = useFinanceStore();
  const [sortField, setSortField] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  const transactions = useMemo(() => {
    let list = getFilteredTransactions();
    if (!disableSorting) {
      list = [...list].sort((a, b) => {
        let comparison = 0;
        if (sortField === 'date') {
          comparison = new Date(a.date) - new Date(b.date);
        } else if (sortField === 'amount') {
          comparison = a.amount - b.amount;
        }
        return sortOrder === 'desc' ? -comparison : comparison;
      });
    }
    return limit ? list.slice(0, limit) : list;
  }, [getFilteredTransactions, sortField, sortOrder, limit, disableSorting]);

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
    const headers = ['ID', 'Date', 'Recipient', 'Amount', 'Category', 'Type', 'Note', 'Status'];
    csvRows.push(headers.join(','));
    
    transactions.forEach(tx => {
      csvRows.push([
        tx.id, 
        tx.date, 
        tx.recipient || tx.category,
        tx.amount, 
        tx.category, 
        tx.type, 
        `"${tx.note || ''}"`,
        tx.status || 'completed'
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
    <Card className="h-full flex flex-col border-none shadow-sm dark:bg-slate-900/50 backdrop-blur-sm overflow-hidden">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6">
        <div>
          <CardTitle className="text-xl font-bold">Transaction History</CardTitle>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Monitoring {transactions.length} records in this view
          </p>
        </div>
        {!disableFilters && (
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex bg-slate-100 dark:bg-slate-800/50 p-1 rounded-xl border border-slate-200/50 dark:border-slate-800">
              <button 
                onClick={() => setTypeFilter('all')}
                className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${typeFilter === 'all' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'}`}
              >All</button>
              <button 
                onClick={() => setTypeFilter('income')}
                className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${typeFilter === 'income' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'}`}
              >Income</button>
              <button 
                onClick={() => setTypeFilter('expense')}
                className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${typeFilter === 'expense' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'}`}
              >Expense</button>
            </div>
            
            <Button variant="secondary" size="sm" onClick={handleExportCSV} className="gap-2 rounded-xl h-9">
              <Download className="w-4 h-4" /> Export
            </Button>
          </div>
        )}
      </CardHeader>
      
      {transactions.length === 0 ? (
        <CardContent className="flex flex-col items-center justify-center flex-1 py-20 text-center space-y-4">
          <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800/50 rounded-full flex items-center justify-center border border-slate-200 dark:border-slate-800">
            <Search className="w-10 h-10 text-slate-300 dark:text-slate-600" />
          </div>
          <div>
            <p className="text-slate-900 dark:text-slate-100 text-lg font-bold">No transactions found</p>
            <p className="text-slate-500 text-sm max-w-[250px] mx-auto">Try adjusting your filters or search keywords to find what you're looking for.</p>
          </div>
        </CardContent>
      ) : (
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-slate-50/50 dark:bg-slate-800/30 text-slate-500 dark:text-slate-500 border-y border-slate-100 dark:border-slate-800/50">
              <tr>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-[10px]">Merchant / Recipient</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-[10px]">Category</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-[10px] cursor-pointer group" onClick={() => handleSort('date')}>
                  <div className="flex items-center gap-1.5 group-hover:text-slate-900 dark:group-hover:text-slate-300 transition-colors">
                    Date <ArrowUpDown className="w-3 h-3 opacity-50" />
                  </div>
                </th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-[10px]">Status</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-[10px] text-right cursor-pointer group" onClick={() => handleSort('amount')}>
                  <div className="flex items-center justify-end gap-1.5 group-hover:text-slate-900 dark:group-hover:text-slate-300 transition-colors">
                    <ArrowUpDown className="w-3 h-3 opacity-50" /> Amount
                  </div>
                </th>
                {role === 'admin' && <th className="px-6 py-4 font-bold uppercase tracking-wider text-[10px] text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {transactions.map((tx) => {
                const name = tx.recipient || tx.category;
                const status = tx.status || 'completed';
                const config = STATUS_CONFIG[status];
                const StatusIcon = config.icon;

                return (
                  <tr key={tx.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all cursor-pointer group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 shadow-sm",
                          getAvatarColor(name)
                        )}>
                          {name.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-slate-100 leading-tight">{name}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 max-w-[200px] truncate">{tx.note || 'No description provided'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="secondary" className="font-semibold px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                        {tx.category}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400 whitespace-nowrap font-medium">
                      {formatDate(tx.date)}
                    </td>
                    <td className="px-6 py-4">
                      <div className={cn(
                        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold",
                        config.bg,
                        config.color
                      )}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        {config.label}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <span className={cn(
                        "font-bold text-base tracking-tight",
                        tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-slate-100'
                      )}>
                        {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                      </span>
                    </td>
                    {role === 'admin' && (
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-lg transition-colors">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteTransaction(tx.id);
                            }} 
                            className="p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

