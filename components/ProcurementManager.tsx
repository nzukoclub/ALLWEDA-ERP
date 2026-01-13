
import React from 'react';
import { ShoppingCart, Star, ExternalLink, Plus, FileText, CheckSquare } from 'lucide-react';
import { MOCK_PURCHASE_ORDERS } from '../constants';

const ProcurementManager: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Procurement & Vendors</h2>
          <p className="text-slate-500">Manage supply chain, vendor ratings, and Purchase Orders (PO).</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold text-sm">
          <Plus size={18} />
          Create PO
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50">
                <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                  <th className="px-6 py-4">PO Number</th>
                  <th className="px-6 py-4">Vendor</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {MOCK_PURCHASE_ORDERS.map((po) => (
                  <tr key={po.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-sm">{po.id}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 font-medium">{po.vendorName}</td>
                    <td className="px-6 py-4 text-sm font-black text-slate-900">₦{po.totalAmount.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-[10px] font-bold">{po.status}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-slate-600"><FileText size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-widest">Top Rated Vendors</h3>
            <div className="space-y-4">
              {[
                { name: 'Cisco Systems NG', rating: 4.8, type: 'Networking' },
                { name: 'Dell Tech Hub', rating: 4.5, type: 'Laptops' },
                { name: 'MainOne Solutions', rating: 4.2, type: 'Internet' }
              ].map((v, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <div>
                    <p className="text-sm font-bold text-slate-800">{v.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{v.type}</p>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                    <Star size={12} fill="currentColor" />
                    {v.rating}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcurementManager;
