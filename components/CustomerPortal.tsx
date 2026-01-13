
import React from 'react';
import { MOCK_CUSTOMERS } from '../constants';
import { Mail, Phone, MapPin, Building2, UserPlus } from 'lucide-react';

const CustomerPortal: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Client Database</h2>
          <p className="text-slate-500">Manage contacts, companies and service history.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors">
          <UserPlus size={18} />
          <span>New Customer</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_CUSTOMERS.map((customer) => (
          <div key={customer.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="h-24 bg-gradient-to-r from-blue-600 to-indigo-600 p-6">
              <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center -mb-10 relative z-10">
                <span className="text-2xl font-bold text-indigo-600">
                  {customer.name.charAt(0)}
                </span>
              </div>
            </div>
            <div className="pt-12 px-6 pb-6 space-y-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">{customer.name}</h3>
                <div className="flex items-center gap-1 text-slate-500 text-sm">
                  <Building2 size={14} />
                  <span>{customer.companyName}</span>
                </div>
              </div>

              <div className="space-y-2 text-sm text-slate-600">
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-slate-400" />
                  <span>{customer.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-slate-400" />
                  <span>{customer.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-slate-400" />
                  <span className="truncate">{customer.address}</span>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-2">
                <button className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-semibold py-2 rounded-lg transition-colors border border-slate-200">
                  View Profile
                </button>
                <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-semibold py-2 rounded-lg transition-colors border border-blue-100">
                  New Ticket
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerPortal;
