
import React, { useState } from 'react';
import { MOCK_LOANS } from '../constants';
import { Loan } from '../types';
import { Landmark, Plus, AlertCircle, CheckCircle, Bell, History } from 'lucide-react';

const LoanManager: React.FC = () => {
  const [loans, setLoans] = useState<Loan[]>(MOCK_LOANS);

  const isNearDeadline = (deadline: string) => {
    const dead = new Date(deadline);
    const now = new Date();
    const diff = (dead.getTime() - now.getTime()) / (1000 * 3600 * 24);
    return diff <= 14 && diff > 0;
  };

  const isOverdue = (deadline: string) => new Date(deadline) < new Date();

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Lender & Loan Tracking</h2>
          <p className="text-slate-500">Manage capital loans, interest calculations, and repayment schedules.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10">
          <Plus size={18} />
          <span className="font-bold text-sm">Register Loan</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loans.map((loan) => (
          <div key={loan.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${loan.repaid ? 'bg-green-100 text-green-600' : 'bg-slate-900 text-white'}`}>
                  <Landmark size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{loan.lender}</h3>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{loan.id}</span>
                </div>
              </div>
              <div className="flex gap-2">
                {isOverdue(loan.deadline) && !loan.repaid && (
                  <span className="px-3 py-1 bg-red-100 text-red-700 text-[10px] font-bold rounded-full animate-pulse flex items-center gap-1">
                    <AlertCircle size={10} /> OVERDUE
                  </span>
                )}
                {isNearDeadline(loan.deadline) && !loan.repaid && (
                  <span className="px-3 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold rounded-full flex items-center gap-1">
                    <Bell size={10} /> REPAYMENT SOON
                  </span>
                )}
                {loan.repaid && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full flex items-center gap-1">
                    <CheckCircle size={10} /> REPAID
                  </span>
                )}
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Principal Amount</p>
                  <p className="text-xl font-bold text-slate-900">₦{loan.amount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Interest Rate</p>
                  <p className="text-xl font-bold text-amber-600">{loan.interestRate}% <span className="text-xs text-slate-400">Fixed</span></p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-50">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Date Taken</p>
                  <p className="text-sm font-bold text-slate-700">{loan.dateTaken}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Deadline</p>
                  <p className={`text-sm font-bold ${isOverdue(loan.deadline) ? 'text-red-600' : 'text-slate-700'}`}>{loan.deadline}</p>
                </div>
              </div>

              {!loan.repaid && (
                <button className="w-full py-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-sm font-bold transition-all border border-indigo-100">
                  Mark as Repaid
                </button>
              )}
            </div>
          </div>
        ))}
        
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 flex flex-col items-center justify-center text-center space-y-4">
          <History size={48} className="text-slate-200" />
          <div>
            <h3 className="font-bold text-slate-400">No repayment history yet</h3>
            <p className="text-xs text-slate-300">New loans will appear here once registered.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoanManager;
