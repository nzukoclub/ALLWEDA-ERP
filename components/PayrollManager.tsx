
import React, { useState } from 'react';
import { PayrollRecord, StaffProfile, User } from '../types';
import { 
  Banknote, Plus, Download, Filter, 
  CheckCircle2, Clock, AlertCircle, FileSpreadsheet, 
  DollarSign, TrendingUp, Sparkles, ReceiptText, X, Printer, ShieldCheck
} from 'lucide-react';

interface PayrollManagerProps {
  payroll: PayrollRecord[];
  setPayroll: React.Dispatch<React.SetStateAction<PayrollRecord[]>>;
  staff: StaffProfile[];
  users: User[];
}

const PayrollManager: React.FC<PayrollManagerProps> = ({ payroll, setPayroll, staff, users }) => {
  const [showBonusModal, setShowBonusModal] = useState(false);
  const [bonusData, setBonusData] = useState({ staffId: '', amount: 0, reason: '' });
  const [selectedForSlip, setSelectedForSlip] = useState<PayrollRecord | null>(null);

  const totalPayrollValue = payroll.reduce((acc, curr) => acc + curr.totalPaid, 0);

  const handleAwardBonus = () => {
    const record = payroll.find(p => p.staffId === bonusData.staffId);
    if (record) {
      setPayroll(prev => prev.map(p => p.staffId === bonusData.staffId ? {
        ...p,
        bonusPay: p.bonusPay + bonusData.amount,
        totalPaid: p.totalPaid + bonusData.amount
      } : p));
    } else {
      const staffMember = staff.find(s => s.id === bonusData.staffId);
      if (staffMember) {
        const newRecord: PayrollRecord = {
          id: `PR-${Date.now()}`,
          staffId: bonusData.staffId,
          month: 'Current',
          year: 2024,
          basePay: staffMember.baseSalary,
          bonusPay: bonusData.amount,
          deductions: 0,
          totalPaid: staffMember.baseSalary + bonusData.amount,
          status: 'PENDING'
        };
        setPayroll([...payroll, newRecord]);
      }
    }
    setShowBonusModal(false);
  };

  const handlePrintSlip = (record: PayrollRecord) => {
    setSelectedForSlip(record);
    // Use setTimeout to ensure the DOM is updated before printing
    setTimeout(() => {
      window.print();
    }, 100);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Printable Salary Slip Template (Hidden from UI, visible only in Print) */}
      {selectedForSlip && (
        <div className="print-only fixed inset-0 bg-white z-[9999] p-12 text-slate-900 printable-slip">
          <div className="max-w-4xl mx-auto space-y-10">
            {/* Letterhead */}
            <div className="flex justify-between items-start border-b-2 border-slate-900 pb-8">
              <div className="flex items-center gap-4">
                <div className="bg-amber-500 p-4 rounded-2xl text-white font-black text-3xl shadow-lg">A</div>
                <div>
                  <h1 className="text-3xl font-black tracking-tighter text-slate-900">ALLWEDA</h1>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-[0.3em]">Nexus IT ERP Solutions</p>
                </div>
              </div>
              <div className="text-right">
                <h2 className="text-xl font-black uppercase text-slate-900">Official Payslip</h2>
                <p className="text-sm font-bold text-slate-500">{selectedForSlip.month} {selectedForSlip.year}</p>
                <p className="text-[10px] text-slate-400 font-black uppercase mt-1">Slip ID: {selectedForSlip.id}</p>
              </div>
            </div>

            {/* Employee & Company Info */}
            <div className="grid grid-cols-2 gap-12">
              <div className="space-y-4">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Employee Details</h3>
                <div className="space-y-1">
                  <p className="text-lg font-black text-slate-900">
                    {users.find(u => u.id === staff.find(s => s.id === selectedForSlip.staffId)?.userId)?.name}
                  </p>
                  <p className="text-sm font-bold text-indigo-600 uppercase tracking-wide">
                    {staff.find(s => s.id === selectedForSlip.staffId)?.jobTitle}
                  </p>
                  <p className="text-xs text-slate-500 font-medium">Employee ID: {selectedForSlip.staffId}</p>
                  <p className="text-xs text-slate-500 font-medium">Dept: {staff.find(s => s.id === selectedForSlip.staffId)?.department}</p>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Payment Info</h3>
                <div className="space-y-1 text-sm">
                  <p className="flex justify-between font-medium"><span>Bank Name:</span> <span className="font-bold">{staff.find(s => s.id === selectedForSlip.staffId)?.bankName}</span></p>
                  <p className="flex justify-between font-medium"><span>Account No:</span> <span className="font-bold">****{staff.find(s => s.id === selectedForSlip.staffId)?.accountNumber.slice(-4)}</span></p>
                  <p className="flex justify-between font-medium"><span>Payment Status:</span> <span className="font-black text-green-600">{selectedForSlip.status}</span></p>
                </div>
              </div>
            </div>

            {/* Financials Table */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-slate-50">
                  <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-200">
                    <th className="px-6 py-4">Description</th>
                    <th className="px-6 py-4 text-right">Earnings (₦)</th>
                    <th className="px-6 py-4 text-right">Deductions (₦)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="px-6 py-4 text-sm font-bold text-slate-700">Base Salary</td>
                    <td className="px-6 py-4 text-right text-sm font-bold">₦{selectedForSlip.basePay.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right text-sm font-bold">-</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm font-bold text-slate-700">Performance Bonus / Commission</td>
                    <td className="px-6 py-4 text-right text-sm font-black text-green-600">+₦{selectedForSlip.bonusPay.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right text-sm font-bold">-</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm font-bold text-slate-700">Tax & Statutory Deductions</td>
                    <td className="px-6 py-4 text-right text-sm font-bold">-</td>
                    <td className="px-6 py-4 text-right text-sm font-black text-red-600">₦{selectedForSlip.deductions.toLocaleString()}</td>
                  </tr>
                </tbody>
                <tfoot className="bg-slate-900 text-white">
                  <tr className="font-black">
                    <td className="px-6 py-6 text-base uppercase tracking-widest">Net Payout</td>
                    <td colSpan={2} className="px-6 py-6 text-right text-2xl">
                      ₦{selectedForSlip.totalPaid.toLocaleString()}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Verification Footer */}
            <div className="pt-12 grid grid-cols-2 gap-20">
              <div className="text-center">
                <div className="h-px bg-slate-200 mb-4"></div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Authorized Signatory</p>
                <div className="mt-4 italic text-slate-300 font-serif opacity-50">Electronic Verification Active</div>
              </div>
              <div className="text-center">
                <div className="h-px bg-slate-200 mb-4"></div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Employee Acknowledgment</p>
              </div>
            </div>

            <div className="mt-20 pt-8 border-t border-dashed border-slate-100 text-center">
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.4em]">Allweda Nexus IT ERP - Confidential Document - Printed on {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
        <div>
          <h2 className="text-2xl font-bold">Payroll & Compensation</h2>
          <p className="text-slate-500 font-medium">Salary disbursement, bonus calculations, and payout logs.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setShowBonusModal(true)}
            className="flex items-center gap-2 px-6 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm"
          >
            <Sparkles size={16} className="text-amber-500" />
            AWARD BONUS
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-green-600 text-white rounded-xl text-xs font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-600/20">
            <CheckCircle2 size={16} />
            PROCESS BATCH PAY
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 no-print">
        <div className="bg-slate-900 rounded-[2rem] p-8 text-white flex flex-col justify-between h-40">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Cycle Commitment</p>
            <h3 className="text-3xl font-black">₦{totalPayrollValue.toLocaleString()}</h3>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
            <Clock size={16} /> Cycle Ends in 8 Days
          </div>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col justify-between">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Staff</p>
          <h4 className="text-2xl font-black">{staff.length}</h4>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm flex items-center justify-center">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mx-auto">
              <ShieldCheck size={24} />
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Audit Status</p>
            <p className="text-xs font-bold text-slate-900">Compliant & Verified</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden no-print">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/30">
              <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                <th className="px-6 py-4">Staff Member</th>
                <th className="px-6 py-4 text-right">Base Salary (₦)</th>
                <th className="px-6 py-4 text-right">Bonus (₦)</th>
                <th className="px-6 py-4 text-right">Net Payout (₦)</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {payroll.map((record) => {
                const s = staff.find(sm => sm.id === record.staffId);
                const u = users.find(us => us.id === s?.userId);
                return (
                  <tr key={record.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                       <p className="text-sm font-black text-slate-900">{u?.name || 'Unknown'}</p>
                       <p className="text-[10px] text-slate-400 font-bold uppercase">{s?.jobTitle}</p>
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-slate-600">₦{record.basePay.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right font-black text-green-600">+₦{record.bonusPay.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right font-black text-slate-900 bg-slate-50/20">₦{record.totalPaid.toLocaleString()}</td>
                    <td className="px-6 py-4 text-center">
                       <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${record.status === 'PROCESSED' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
                          {record.status}
                       </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <button 
                        onClick={() => handlePrintSlip(record)}
                        className="p-2 text-slate-300 hover:text-indigo-600 transition-all hover:bg-indigo-50 rounded-lg" 
                        title="Generate Pay Slip"
                       >
                          <Download size={18} />
                       </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showBonusModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-[2rem] w-full max-w-md shadow-2xl animate-slideDown p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black">Award Performance Bonus</h3>
              <button onClick={() => setShowBonusModal(false)}><X size={20}/></button>
            </div>
            <div className="space-y-4">
              <select className="w-full px-4 py-3 bg-slate-50 rounded-xl" value={bonusData.staffId} onChange={e => setBonusData({...bonusData, staffId: e.target.value})}>
                <option value="">Select Staff Member</option>
                {staff.map(s => {
                  const u = users.find(user => user.id === s.userId);
                  return <option key={s.id} value={s.id}>{u?.name}</option>;
                })}
              </select>
              <input type="number" placeholder="Bonus Amount (₦)" className="w-full px-4 py-3 bg-slate-50 rounded-xl" value={bonusData.amount} onChange={e => setBonusData({...bonusData, amount: parseInt(e.target.value)})} />
              <textarea placeholder="Reason for bonus..." className="w-full px-4 py-3 bg-slate-50 rounded-xl h-24" value={bonusData.reason} onChange={e => setBonusData({...bonusData, reason: e.target.value})}></textarea>
              <button onClick={handleAwardBonus} className="w-full py-4 bg-amber-500 text-white rounded-xl font-black uppercase tracking-widest shadow-lg shadow-amber-500/20">Authorize Bonus</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PayrollManager;
