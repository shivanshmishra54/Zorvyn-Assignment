import React from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { calculateInsights, formatCurrency } from '../utils/formatters';
import { Card, CardContent } from '../components/ui/Card';
import { BalanceChart } from '../components/charts/BalanceChart';
import { CategoryChart } from '../components/charts/CategoryChart';
import { TransactionList } from '../components/transactions/TransactionList';
import { ArrowUpRight, ArrowDownRight, DollarSign, Wallet, PiggyBank, Lightbulb } from 'lucide-react';

function SummaryCard({ title, amount, icon: Icon, trend, trendValue, trendLabel = "from previous", isPositive, footerLabel }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{typeof amount === 'number' ? formatCurrency(amount) : amount}</p>
          </div>
          <div className="p-3 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl">
            <Icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          </div>
        </div>
        {trend && (
          <div className="mt-4 flex items-center gap-1.5 text-sm">
            <span className={`inline-flex items-center ${isPositive ? 'text-emerald-600 dark:text-emerald-500' : 'text-rose-600 dark:text-rose-500'}`}>
              {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              {trendValue}
            </span>
            <span className="text-slate-500 dark:text-slate-400 ml-1">{trendLabel}</span>
          </div>
        )}
        {footerLabel && (
          <div className="mt-4 flex items-center text-sm font-medium text-slate-600 dark:text-slate-300">
            {footerLabel}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function Dashboard() {
  const { transactions } = useFinanceStore();
  const insights = calculateInsights(transactions);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <SummaryCard 
          title="Total Balance" 
          amount={insights.netBalance} 
          icon={Wallet} 
          trend={true}
          trendValue="2.4%"
          trendLabel="from yesterday"
          isPositive={true}
        />
        <SummaryCard 
          title="Total Income" 
          amount={insights.totalIncome} 
          icon={DollarSign} 
        />
        <SummaryCard 
          title="Total Expenses" 
          amount={insights.totalExpenses} 
          icon={ArrowDownRight} 
        />
        <SummaryCard 
          title="Net Savings" 
          amount={insights.netSavings} 
          icon={PiggyBank} 
          footerLabel="Goal: ₹5,000 this month"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <BalanceChart transactions={transactions} />
        <CategoryChart data={insights.categoriesData} />
      </div>

      {/* Transactions & Insights Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TransactionList limit={5} />
        </div>
        
        <div className="col-span-1 border-t lg:border-t-0 pt-6 lg:pt-0">
          <Card className="h-full">
            <CardContent className="p-6 flex flex-col justify-center space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">Smart Insights</h3>
              </div>
              
              <div className="p-4 bg-amber-50 dark:bg-amber-500/10 rounded-xl border border-amber-100 dark:border-amber-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <p className="text-sm text-amber-800 dark:text-amber-400 font-medium">Did you know?</p>
                </div>
                <p className="text-sm text-amber-900 dark:text-amber-300">
                  Reducing dining out by 10% could add ₹150 to your net savings this month.
                </p>
              </div>

              {insights.highestCategory && (
                 <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">Highest Spending</p>
                  <div className="flex justify-between items-center">
                    <p className="font-semibold text-slate-900 dark:text-white">{insights.highestCategory.name}</p>
                    <p className="text-rose-600 dark:text-rose-400 font-medium">{formatCurrency(insights.highestCategory.amount)}</p>
                  </div>
                 </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
