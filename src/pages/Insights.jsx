import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { PlaySquare, TrendingUp, Utensils, ArrowDown, ArrowUp } from 'lucide-react';
import { 
  BarChart as RechartsBarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

const revenueData = [
  { name: 'JAN', Revenue: 4200, Expenses: 2400 },
  { name: 'FEB', Revenue: 3800, Expenses: 3100 },
  { name: 'MAR', Revenue: 5100, Expenses: 2800 },
  { name: 'APR', Revenue: 4800, Expenses: 3900 },
  { name: 'MAY', Revenue: 5600, Expenses: 3000 },
  { name: 'JUN', Revenue: 6100, Expenses: 3200 },
];

const heatmapDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
// 3 rows of data simulating 3 weeks of spending density (opacity/shade values from 1 to 5)
const heatmapData = [
  [1, 1, 1, 2, 3, 4, 2],
  [2, 3, 1, 3, 5, 3, 1],
  [1, 1, 2, 4, 3, 2, 1]
];

const getColorIntensity = (value) => {
  switch(value) {
    case 5: return 'bg-indigo-700 dark:bg-indigo-500';
    case 4: return 'bg-indigo-500 dark:bg-indigo-400';
    case 3: return 'bg-indigo-400 dark:bg-indigo-300';
    case 2: return 'bg-indigo-300 dark:bg-indigo-200';
    case 1: default: return 'bg-indigo-100 dark:bg-indigo-900/30';
  }
};

function MetricCard({ title, value, subtitle, Icon, colorClass, borderClass }) {
  return (
    <Card className={`overflow-hidden relative`}>
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${borderClass}`} />
      <CardContent className="p-6 pl-8">
        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">{title}</p>
        <p className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{value}</p>
        <div className="flex items-center gap-1.5 text-xs font-medium">
          {Icon && <Icon className={`w-3.5 h-3.5 ${colorClass}`} />}
          <span className={colorClass}>{subtitle}</span>
        </div>
      </CardContent>
    </Card>
  );
}

export function Insights() {
  const [period, setPeriod] = useState('Monthly');

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">Financial Insights</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">AI-powered analysis of your wealth velocity and spending habits.</p>
        </div>
        
        <div className="flex p-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm w-fit">
          {['Monthly', 'Quarterly', 'Yearly'].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                period === p 
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Top Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Revenue vs Expenses Chart */}
        <Card className="xl:col-span-2">
          <CardContent className="p-6 h-full flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Revenue vs Expenses</h3>
                <p className="text-sm text-slate-500">Last 6 months performance</p>
              </div>
            </div>
            
            <div className="flex-1 min-h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsBarChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.5} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} dy={10} />
                  <YAxis hide={true} />
                  <RechartsTooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', top: -45, right: 0 }} />
                  <Bar dataKey="Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  <Bar dataKey="Expenses" fill="#e11d48" radius={[4, 4, 0, 0]} maxBarSize={40} />
                </RechartsBarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Right Column Top */}
        <div className="space-y-6">
          {/* Savings Velocity Card */}
          <div className="bg-indigo-700 rounded-3xl p-8 text-white shadow-md relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-xs font-bold tracking-wider text-indigo-200 mb-2 uppercase">Savings Velocity</p>
              <h2 className="text-5xl font-extrabold mb-4">+24.8%</h2>
              <p className="text-indigo-100 text-sm leading-relaxed mb-6">
                You've reached your savings goal 12 days faster than last month. Keep the momentum!
              </p>
              <button className="bg-white text-indigo-700 px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-slate-50 transition-colors">
                Optimize Portfolio
              </button>
            </div>
            {/* Decorative background circle */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-600 rounded-full blur-3xl opacity-50"></div>
          </div>

          {/* Budget Performance */}
          <Card className="bg-slate-50 border-none dark:bg-slate-800/50">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 rounded-full border-2 border-emerald-500 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white">Budget Performance</h3>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-slate-700 dark:text-slate-300">Lifestyle</span>
                    <span className="text-slate-500">85% spent</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div className="bg-emerald-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-slate-700 dark:text-slate-300">Essentials</span>
                    <span className="text-slate-500">42% spent</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '42%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-rose-600 dark:text-rose-400">Entertainment</span>
                    <span className="text-rose-600 dark:text-rose-400">112% spent</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div className="bg-rose-600 h-2 rounded-full w-full"></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
        {/* Spending Heatmap */}
        <Card className="h-full">
          <CardContent className="p-8">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Spending Heatmap</h3>
                <p className="text-sm text-slate-500">Activity density across the week</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <span>LOW</span>
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(v => (
                    <div key={v} className={`w-3 h-3 rounded-sm ${getColorIntensity(v)}`}></div>
                  ))}
                </div>
                <span>HIGH</span>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <div className="min-w-[400px]">
                <div className="grid grid-cols-7 gap-4 mb-3">
                  {heatmapDays.map(day => (
                    <div key={day} className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">{day}</div>
                  ))}
                </div>
                <div className="space-y-3">
                  {heatmapData.map((week, weekIdx) => (
                    <div key={weekIdx} className="grid grid-cols-7 gap-4">
                      {week.map((val, dayIdx) => (
                        <div 
                          key={dayIdx} 
                          className={`aspect-video rounded-lg transition-all hover:scale-105 cursor-pointer ${getColorIntensity(val)}`}
                        ></div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Smart Recommendations */}
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Zorvyn Smart Recommendations</h3>
          <div className="space-y-4">
            
            <Card>
              <CardContent className="p-6 flex gap-5">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                  <PlaySquare className="w-6 h-6 text-emerald-600" />
                </div>
                <div className="w-full">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-semibold text-slate-900 dark:text-white">Unused Subscriptions</h4>
                    <span className="text-xs font-bold text-emerald-600">Save ₹24/mo</span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                    We detected 2 streaming services you haven't used in 45 days.
                  </p>
                  <a href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 underline underline-offset-4 decoration-indigo-200">Manage Services</a>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex gap-5">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-6 h-6 text-indigo-600" />
                </div>
                <div className="w-full">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-semibold text-slate-900 dark:text-white">Market Opportunity</h4>
                    <span className="text-xs font-bold text-indigo-600">Yield +4.2%</span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                    Your cash idle on 'Reserve Account' could earn more in 'Premium Vault'.
                  </p>
                  <a href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 underline underline-offset-4 decoration-indigo-200">Relocate Funds</a>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex gap-5">
                <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center shrink-0">
                  <Utensils className="w-6 h-6 text-rose-600" />
                </div>
                <div className="w-full">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-semibold text-slate-900 dark:text-white">Dining Out Trend</h4>
                    <span className="text-xs font-bold text-rose-600">Up 15%</span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                    Dining expenses are trending higher this week compared to your average.
                  </p>
                  <a href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 underline underline-offset-4 decoration-indigo-200">View Detail</a>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </div>

      {/* Bottom KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
         <MetricCard 
           title="AVG TRANSACTION" 
           value="₹142.50" 
           subtitle="5% from last week" 
           Icon={ArrowDown} 
           colorClass="text-emerald-600" 
           borderClass="bg-indigo-600" 
         />
         <MetricCard 
           title="NET WORTH GROWTH" 
           value="₹4,120.00" 
           subtitle="1.2% Month-over-Month" 
           Icon={ArrowUp} 
           colorClass="text-emerald-600" 
           borderClass="bg-emerald-600" 
         />
         <MetricCard 
           title="INVESTED CAPITAL" 
           value="72.4%" 
           subtitle="Healthy allocation" 
           borderClass="bg-purple-300" 
           colorClass="text-slate-500"
         />
         <MetricCard 
           title="DEBT RATIO" 
           value="0.12" 
           subtitle="Optimal range" 
           borderClass="bg-rose-600" 
           colorClass="text-emerald-600"
         />
      </div>

    </div>
  );
}
