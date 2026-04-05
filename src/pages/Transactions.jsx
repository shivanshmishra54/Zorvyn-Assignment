import React, { useState } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { TransactionList } from '../components/transactions/TransactionList';
import { TransactionForm } from '../components/transactions/TransactionForm';
import { Button } from '../components/ui/Button';
import { Plus } from 'lucide-react';

export function Transactions() {
  const { role } = useFinanceStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6 h-full flex flex-col pt-2 pb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Transactions Management</h1>
          <p className="text-slate-500 dark:text-slate-400">View and manage your transaction history.</p>
        </div>
        
        {role === 'admin' && (
          <Button onClick={() => setIsModalOpen(true)} className="gap-2">
            <Plus className="w-5 h-5" /> Add Transaction
          </Button>
        )}
      </div>

      <div className="flex-1 min-h-[500px]">
        <TransactionList />
      </div>

      {isModalOpen && <TransactionForm onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}
