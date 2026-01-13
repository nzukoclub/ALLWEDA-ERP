
import React from 'react';
import { Globe, ShieldCheck, Ticket, CreditCard, MessageCircle, LogOut } from 'lucide-react';
import { MOCK_TICKETS, MOCK_BILLING } from '../constants';

const CustomerPortalView: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fadeIn">
      <div className="bg-indigo-600 text-white p-8 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6 shadow-2xl">
        <div className="space-y-2">
          <h2 className="text-3xl font-black">Welcome, TechCorp</h2>
          <p className="text-indigo-100 font-medium">Your Allweda managed services are active and monitored.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white/10 p-4 rounded-2xl border border-white/20 text-center">
            <p className="text-[10px] font-bold uppercase text-indigo-200">Open Tickets</p>
            <p className="text-2xl font-black">2</p>
          </div>
          <div className="bg-white/10 p-4 rounded-2xl border border-white/20 text-center">
            <p className="text-[10px] font-bold uppercase text-indigo-200">Next Billing</p>
            <p className="text-2xl font-black">June 1st</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900 flex items-center gap-2"><Ticket size={18} className="text-indigo-600" /> Active Requests</h3>
            <button className="text-xs font-bold text-indigo-600 underline">Log New Ticket</button>
          </div>
          <div className="space-y-3">
            {MOCK_TICKETS.map((t) => (
              <div key={t.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                <div>
                  <p className="font-bold text-sm text-slate-800">{t.title}</p>
                  <p className="text-[10px] text-slate-400">{t.status} • Updated 2h ago</p>
                </div>
                <ChevronRight size={16} className="text-slate-300" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900 flex items-center gap-2"><CreditCard size={18} className="text-green-600" /> Billing History</h3>
          </div>
          <div className="space-y-3">
            {MOCK_BILLING.slice(0, 3).map((b) => (
              <div key={b.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                <div>
                  <p className="font-bold text-sm text-slate-800">{b.number}</p>
                  <p className="text-[10px] text-slate-400 font-bold">₦{b.amount.toLocaleString()}</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${b.status === 'PAID' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                  {b.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ChevronRight = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>
);

export default CustomerPortalView;
