
import React, { useEffect, useState } from 'react';
import { UserCheck, MapPin, TrendingUp, Clock, DollarSign, Target } from 'lucide-react';
import { MOCK_HR } from '../constants';

const HRManager: React.FC = () => {
  const [location, setLocation] = useState<string>('Searching...');

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation(`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`),
      () => setLocation('Permission Denied')
    );
  }, []);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 text-white p-6 rounded-3xl col-span-1 md:col-span-2 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">My Current Status</p>
              <h3 className="text-2xl font-black mt-1">Clocked In</h3>
            </div>
            <div className="px-3 py-1 bg-green-500 text-[10px] font-bold rounded-full">LIVE</div>
          </div>
          <div className="mt-8 flex items-center gap-2 text-xs text-slate-400 bg-white/5 p-3 rounded-xl border border-white/10">
            <MapPin size={14} className="text-amber-500" />
            Location Verified: {location}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Commission (₦)</p>
          <h4 className="text-2xl font-black text-indigo-600">₦{MOCK_HR[0].commissionsEarned.toLocaleString()}</h4>
          <p className="text-[10px] text-green-600 font-bold mt-2">+12.5% this month</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Efficiency Rating</p>
          <h4 className="text-2xl font-black text-amber-500">94.8%</h4>
          <div className="mt-2 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-amber-500 h-full w-[94%]"></div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold flex items-center gap-2 uppercase text-xs tracking-widest">Technician Performance Table</h3>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50/50">
            <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
              <th className="px-6 py-4">Staff Member</th>
              <th className="px-6 py-4">Resolved</th>
              <th className="px-6 py-4">Avg Time</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Commission</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            <tr className="hover:bg-slate-50/50">
              <td className="px-6 py-4 font-bold text-sm">Musa Ahmed</td>
              <td className="px-6 py-4 text-sm font-medium">{MOCK_HR[0].ticketsResolved}</td>
              <td className="px-6 py-4 text-sm font-medium">{MOCK_HR[0].avgResolutionTime}</td>
              <td className="px-6 py-4">
                <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-[10px] font-bold">ON SITE</span>
              </td>
              <td className="px-6 py-4 text-right font-black text-slate-900">₦{MOCK_HR[0].commissionsEarned.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HRManager;
