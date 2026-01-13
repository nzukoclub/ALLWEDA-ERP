
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Cell, PieChart, Pie
} from 'recharts';
import { 
  TrendingUp, Clock, AlertCircle, CheckCircle2, DollarSign, Package, Wrench, Briefcase, 
  ArrowUpRight, ArrowDownRight, Wallet
} from 'lucide-react';
import { UserRole } from '../types';
import { MOCK_BILLING, MOCK_PROJECTS, MOCK_LOANS } from '../constants';

const chartData = [
  { name: 'Week 1', projects: 2, maintenance: 8, revenue: 450000, expenses: 150000 },
  { name: 'Week 2', projects: 5, maintenance: 12, revenue: 1200000, expenses: 400000 },
  { name: 'Week 3', projects: 3, maintenance: 6, revenue: 800000, expenses: 350000 },
  { name: 'Week 4', projects: 8, maintenance: 15, revenue: 2100000, expenses: 600000 },
];

interface DashboardProps {
  userRole: UserRole;
}

const Dashboard: React.FC<DashboardProps> = ({ userRole }) => {
  // Financial Calculations
  const totalIncome = MOCK_BILLING
    .filter(b => b.type === 'INVOICE' && b.status === 'PAID')
    .reduce((sum, item) => sum + item.amount, 0);

  const projectExpenses = MOCK_PROJECTS.reduce((sum, p) => 
    sum + p.expenses.reduce((s, e) => s + e.amount, 0), 0
  );

  const loanInterestExpense = MOCK_LOANS.reduce((sum, l) => 
    sum + (l.amount * (l.interestRate / 100)), 0
  );

  const totalExpenses = projectExpenses + loanInterestExpense;
  const netProfit = totalIncome - totalExpenses;

  const adminStats = [
    { label: 'Total Paid Income', value: `₦${(totalIncome/1000000).toFixed(1)}M`, change: '+18%', icon: <ArrowUpRight className="text-green-600" />, trend: 'up' },
    { label: 'Total Expenses', value: `₦${(totalExpenses/1000000).toFixed(1)}M`, change: '+12%', icon: <ArrowDownRight className="text-red-600" />, trend: 'up' },
    { label: 'Net Profit', value: `₦${(netProfit/1000000).toFixed(1)}M`, change: '+5%', icon: <Wallet className="text-blue-600" />, trend: 'up' },
    { label: 'Low Stock Items', value: '5', change: '-3', icon: <Package className="text-amber-600" />, trend: 'down' },
  ];

  const technicianStats = [
    { label: 'Open Tickets', value: '8', change: '-3', icon: <Clock className="text-blue-600" />, trend: 'down' },
    { label: 'Scheduled Site Jobs', value: '4', change: 'Next 24h', icon: <Wrench className="text-indigo-600" />, trend: 'up' },
    { label: 'Pending Reports', value: '2', change: 'Needs Info', icon: <AlertCircle className="text-amber-600" />, trend: 'up' },
    { label: 'Completed Jobs', value: '45', change: 'This Month', icon: <CheckCircle2 className="text-green-600" />, trend: 'up' },
  ];

  const stats = userRole === UserRole.ADMIN ? adminStats : technicianStats;

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            Welcome back, {userRole}
          </h2>
          <p className="text-slate-500 font-medium">Operations summary for Allweda Child Safety.</p>
        </div>
        <div className="flex gap-3 no-print">
          <button onClick={() => window.print()} className="px-6 py-2.5 text-xs font-bold bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 transition-all uppercase tracking-widest flex items-center gap-2">
            Print Overview
          </button>
          <button className="px-6 py-2.5 text-xs font-bold bg-amber-500 text-white rounded-xl shadow-lg shadow-amber-500/20 hover:bg-amber-600 transition-all uppercase tracking-widest">New Job Log</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-slate-50 rounded-xl group-hover:bg-white group-hover:shadow-inner transition-all">{stat.icon}</div>
              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                stat.trend === 'up' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
              }`}>
                {stat.change}
              </span>
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-2xl font-black text-slate-900">{stat.value}</h3>
          </div>
        ))}
      </div>

      {userRole === UserRole.ADMIN && (
        <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="space-y-4">
              <h3 className="text-amber-500 text-xs font-black uppercase tracking-[0.2em]">Consolidated Financials</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black tracking-tighter">₦{netProfit.toLocaleString()}</span>
                <span className="text-slate-400 font-bold">NET PROFIT</span>
              </div>
              <p className="text-slate-400 text-sm max-w-sm">All loan interests (₦{loanInterestExpense.toLocaleString()}) and project costs are automatically deducted.</p>
            </div>
            <div className="grid grid-cols-2 gap-8 w-full md:w-auto">
              <div className="space-y-1">
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Total Income</p>
                <p className="text-2xl font-bold text-green-400">₦{totalIncome.toLocaleString()}</p>
              </div>
              <div className="space-y-1">
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Total Expenses</p>
                <p className="text-2xl font-bold text-red-400">₦{totalExpenses.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-black tracking-tight uppercase">Performance Trends</h3>
            <div className="flex gap-2">
               <div className="flex items-center gap-4 mr-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Revenue</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-slate-200 rounded-full"></div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Expenses</span>
                </div>
              </div>
              <select className="text-xs font-bold bg-slate-50 border-none rounded-lg px-3 py-1.5 outline-none no-print">
                <option>Last 30 Days</option>
                <option>Year to Date</option>
              </select>
            </div>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#f59e0b" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                <Area type="monotone" dataKey="expenses" stroke="#e2e8f0" strokeWidth={2} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <h3 className="text-lg font-black tracking-tight uppercase mb-8">Expense Breakdown</h3>
          <div className="flex-1 min-h-[320px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Projects', value: projectExpenses },
                    { name: 'Loan Interest', value: loanInterestExpense },
                    { name: 'Operations', value: 200000 }
                  ]}
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill="#4f46e5" />
                  <Cell fill="#f59e0b" />
                  <Cell fill="#e2e8f0" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-50 flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400">Project Execution</span>
              <span className="text-xs font-black text-indigo-600">₦{projectExpenses.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400">Loan Interest</span>
              <span className="text-xs font-black text-amber-600">₦{loanInterestExpense.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
