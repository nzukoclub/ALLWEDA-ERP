
import React, { useState } from 'react';
import { MOCK_WAYBILLS, MOCK_CUSTOMERS } from '../constants';
import { Waybill } from '../types';
import { Truck, Plus, Package, MapPin, Calendar, Clock, CheckCircle2, Search, Printer } from 'lucide-react';

const WaybillManager: React.FC = () => {
  const [waybills] = useState<Waybill[]>(MOCK_WAYBILLS);

  const getStatusStyle = (status: Waybill['status']) => {
    switch (status) {
      case 'DELIVERED': return 'bg-green-100 text-green-700';
      case 'SHIPPED': return 'bg-blue-100 text-blue-700';
      case 'PENDING': return 'bg-amber-100 text-amber-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const handlePrint = (wb: Waybill) => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between no-print">
        <div>
          <h2 className="text-2xl font-bold">Waybills & Logistics (₦)</h2>
          <p className="text-slate-500">Track movement of equipment and supplies to client sites.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10">
          <Plus size={18} />
          <span className="font-bold text-sm">Create Waybill</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {waybills.map((wb) => {
          const client = MOCK_CUSTOMERS.find(c => c.id === wb.customerId);
          return (
            <div key={wb.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col break-inside-avoid">
              <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50/30">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 no-print">
                    <Truck size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Official Waybill #{wb.id}</h3>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">
                      <Package size={12} />
                      Billing Ref: {wb.billingId}
                    </div>
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${getStatusStyle(wb.status)}`}>
                  {wb.status}
                </span>
              </div>

              <div className="p-6 space-y-6 flex-1">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Shipping Destination</p>
                    <p className="text-sm font-bold text-slate-900">{client?.companyName}</p>
                    <p className="text-xs text-slate-500 truncate">{client?.address}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Date Dispatched</p>
                    <div className="flex items-center justify-end gap-1.5 text-sm font-bold text-slate-700">
                      <Calendar size={14} className="text-slate-400" />
                      {wb.date}
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1">
                    <Package size={10} /> Manifested Items Checklist
                  </p>
                  <ul className="space-y-1.5">
                    {wb.items.map((item, i) => (
                      <li key={i} className="text-xs font-bold text-slate-700 flex items-center gap-2">
                        <div className="w-4 h-4 border border-slate-300 rounded flex items-center justify-center text-[8px] print-only">☐</div>
                        <div className="w-1.5 h-1.5 bg-amber-500 rounded-full no-print"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-slate-400 pt-4 border-t border-slate-50">
                   <div className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-slate-300" />
                    Carrier Method: <span className="text-slate-900">{wb.carrier}</span>
                  </div>
                  {wb.status === 'DELIVERED' && (
                    <div className="flex items-center gap-1 text-green-600">
                      <CheckCircle2 size={14} />
                      Verified Receipt
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-8 border-t border-dashed border-slate-200 hidden print:block">
                  <div className="grid grid-cols-2 gap-12">
                    <div className="text-center">
                      <div className="h-px bg-slate-300 mb-2"></div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Receiver Signature & Date</p>
                    </div>
                    <div className="text-center">
                      <div className="h-px bg-slate-300 mb-2"></div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Dispatcher Signature & Date</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-2 no-print">
                <button onClick={() => handlePrint(wb)} className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-white rounded-lg border border-transparent hover:border-slate-200 transition-all">
                  <Printer size={14} />
                  Print Waybill
                </button>
                <button className="px-4 py-2 text-xs font-bold bg-white text-indigo-600 border border-indigo-100 rounded-lg hover:bg-indigo-50 transition-all">Track Order</button>
              </div>
            </div>
          );
        })}

        <div className="bg-white rounded-2xl border border-dashed border-slate-300 flex flex-col items-center justify-center p-12 text-center space-y-4 no-print">
          <Truck size={48} className="text-slate-200" />
          <div>
            <h3 className="font-bold text-slate-400">Generate New Shipment</h3>
            <p className="text-xs text-slate-300 max-w-[200px]">Link a waybill to an existing invoice or quote to start tracking.</p>
          </div>
          <button className="px-6 py-2 bg-slate-50 text-slate-400 text-xs font-bold rounded-xl border border-slate-200 hover:bg-slate-100">
            Advanced Logistics Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default WaybillManager;
