
import React from 'react';
import { ShieldCheck, Calendar, Clock, AlertTriangle, CheckCircle2, Plus } from 'lucide-react';
import { MOCK_CONTRACTS, MOCK_CUSTOMERS } from '../constants';

const ContractManager: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Service Contracts (AMC)</h2>
          <p className="text-slate-500">Monitor recurring service agreements and renewal cycles.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl font-bold text-sm">
          <Plus size={18} />
          New Contract
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_CONTRACTS.map((contract) => {
          const client = MOCK_CUSTOMERS.find(c => c.id === contract.customerId);
          return (
            <div key={contract.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 border-b border-slate-50 flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-slate-900">{client?.companyName}</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{contract.type}</p>
                </div>
                <div className={`p-2 rounded-lg ${contract.status === 'ACTIVE' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                  {contract.status === 'ACTIVE' ? <CheckCircle2 size={20} /> : <AlertTriangle size={20} />}
                </div>
              </div>
              <div className="p-6 space-y-4 flex-1">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Annual Value</p>
                    <p className="text-xl font-black text-slate-900">₦{contract.value.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expires</p>
                    <p className="text-sm font-bold text-slate-700">{contract.endDate}</p>
                  </div>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[75%]"></div>
                </div>
                <p className="text-[10px] text-slate-400 font-bold uppercase text-center">75% elapsed • 92 days remaining</p>
              </div>
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex gap-2">
                <button className="flex-1 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600">View SLA</button>
                <button className="flex-1 py-2 bg-amber-500 text-white rounded-lg text-xs font-bold shadow-lg shadow-amber-500/20">Renew Now</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ContractManager;
