
import React, { useState } from 'react';
import { MOCK_MAINTENANCE } from '../constants';
import { MaintenanceReport } from '../types';
import { Calendar, FileDown, Plus, Image as ImageIcon, CheckCircle, Clock, Printer, PenTool } from 'lucide-react';

const MaintenanceManager: React.FC = () => {
  const [reports] = useState<MaintenanceReport[]>(MOCK_MAINTENANCE);
  const [showSignModal, setShowSignModal] = useState(false);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between no-print">
        <div>
          <h2 className="text-2xl font-bold">Field Service Reports</h2>
          <p className="text-slate-500">Record onsite jobs with visual evidence and digital client sign-off.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-xl hover:bg-amber-600 shadow-lg shadow-amber-500/20">
          <Plus size={18} />
          <span className="font-bold text-sm">New Service Log</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {reports.map((report) => (
          <div key={report.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col break-inside-avoid">
            <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50/30">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 no-print">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Site Job #{report.id}</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-bold mt-1 uppercase tracking-wider">
                    <Calendar size={12} />
                    {report.date}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Engineer</p>
                <p className="text-sm font-bold text-slate-900">{report.engineerName}</p>
              </div>
            </div>

            <div className="p-6 flex-1 space-y-6">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Job Details</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{report.details}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {report.beforeImages.map((img, i) => (
                  <div key={i} className="space-y-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Before Work</p>
                    <img src={img} className="rounded-xl w-full h-32 object-cover" />
                  </div>
                ))}
                {report.afterImages.map((img, i) => (
                  <div key={i} className="space-y-2">
                    <p className="text-[10px] font-bold text-green-500 uppercase">Completed State</p>
                    <img src={img} className="rounded-xl w-full h-32 object-cover" />
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-50">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Client Acknowledgement</p>
                {report.clientSignature ? (
                  <div className="bg-slate-50 rounded-xl p-4 flex items-center justify-center h-24 border border-slate-100 italic font-medium text-slate-400">
                    Signature Captured
                  </div>
                ) : (
                  <button 
                    onClick={() => setShowSignModal(true)}
                    className="w-full h-24 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:border-amber-300 hover:text-amber-500 transition-all no-print"
                  >
                    <PenTool size={20} className="mb-2" />
                    <span className="text-xs font-bold">Tap to Capture Client Signature</span>
                  </button>
                )}
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-2 no-print">
              <button className="flex items-center gap-2 text-xs font-bold text-indigo-600">
                <Printer size={14} /> Print Formal Report
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MaintenanceManager;
