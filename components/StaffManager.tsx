
import React, { useState } from 'react';
import { StaffProfile, User, ViewMode } from '../types';
import { 
  UserSquare2, Search, Plus, Filter, Mail, Phone, 
  MapPin, Briefcase, Calendar, Banknote, ShieldCheck, X
} from 'lucide-react';

interface StaffManagerProps {
  staff: StaffProfile[];
  setStaff: React.Dispatch<React.SetStateAction<StaffProfile[]>>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
}

const StaffManager: React.FC<StaffManagerProps> = ({ staff, setStaff, users, setUsers }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStaff, setNewStaff] = useState({
    name: '',
    email: '',
    department: 'Support',
    jobTitle: 'Junior Engineer',
    baseSalary: 150000,
    bankName: '',
    accountNumber: ''
  });

  const handleOnboard = () => {
    const userId = `U-${Date.now()}`;
    const staffId = `S-${Date.now()}`;

    const newUser: User = {
      id: userId,
      name: newStaff.name,
      email: newStaff.email,
      roleId: 'role-tech',
      allowedModules: [ViewMode.DASHBOARD, ViewMode.TICKETS]
    };

    const newProfile: StaffProfile = {
      id: staffId,
      userId: userId,
      department: newStaff.department,
      jobTitle: newStaff.jobTitle,
      hireDate: new Date().toISOString().split('T')[0],
      baseSalary: newStaff.baseSalary,
      bankName: newStaff.bankName,
      accountNumber: newStaff.accountNumber
    };

    setUsers([...users, newUser]);
    setStaff([...staff, newProfile]);
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Staff Directory</h2>
          <p className="text-slate-500 font-medium">Manage workforce employment details and corporate profiles.</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10"
        >
          <Plus size={16} />
          ONBOARD NEW STAFF
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search staff..." 
            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {staff.map((profile) => {
          const user = users.find(u => u.id === profile.userId);
          return (
            <div key={profile.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden group hover:shadow-xl hover:shadow-indigo-900/5 transition-all">
              <div className="h-20 bg-slate-100 p-6 relative">
                <div className="absolute -bottom-8 left-6">
                  <div className="w-16 h-16 rounded-2xl bg-white p-1 shadow-lg">
                    <div className="w-full h-full rounded-[12px] bg-slate-900 text-white flex items-center justify-center text-lg font-black">
                      {user?.name.charAt(0)}
                    </div>
                  </div>
                </div>
              </div>
              <div className="pt-10 px-6 pb-6 space-y-4">
                <div>
                  <h3 className="text-base font-black text-slate-900">{user?.name}</h3>
                  <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">{profile.jobTitle}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-[10px] font-bold text-slate-400 uppercase">
                  <div>
                    <p>Department</p>
                    <p className="text-slate-700">{profile.department}</p>
                  </div>
                  <div>
                    <p>Hire Date</p>
                    <p className="text-slate-700">{profile.hireDate}</p>
                  </div>
                </div>
                <div className="pt-4 flex gap-2">
                  <button className="flex-1 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-[10px] font-black uppercase">View Payroll</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showAddForm && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[110] flex items-center justify-end">
          <div className="bg-white h-full w-full max-w-md shadow-2xl animate-slideDown overflow-y-auto">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-black">Onboard Employee</h3>
              <button onClick={() => setShowAddForm(false)} className="p-2 hover:bg-slate-100 rounded-full"><X size={20}/></button>
            </div>
            <div className="p-8 space-y-4">
              <input type="text" placeholder="Full Name" className="w-full px-4 py-3 bg-slate-50 rounded-xl" value={newStaff.name} onChange={e => setNewStaff({...newStaff, name: e.target.value})} />
              <input type="email" placeholder="Corporate Email" className="w-full px-4 py-3 bg-slate-50 rounded-xl" value={newStaff.email} onChange={e => setNewStaff({...newStaff, email: e.target.value})} />
              <select className="w-full px-4 py-3 bg-slate-50 rounded-xl" value={newStaff.department} onChange={e => setNewStaff({...newStaff, department: e.target.value})}>
                <option>Support</option>
                <option>Operations</option>
                <option>Finance</option>
              </select>
              <input type="text" placeholder="Job Title" className="w-full px-4 py-3 bg-slate-50 rounded-xl" value={newStaff.jobTitle} onChange={e => setNewStaff({...newStaff, jobTitle: e.target.value})} />
              <div className="pt-4 border-t border-slate-100">
                <p className="text-[10px] font-black uppercase text-slate-400 mb-2">Banking Details</p>
                <input type="number" placeholder="Base Salary (₦)" className="w-full px-4 py-3 bg-slate-50 rounded-xl mb-2" value={newStaff.baseSalary} onChange={e => setNewStaff({...newStaff, baseSalary: parseInt(e.target.value)})} />
                <input type="text" placeholder="Bank Name" className="w-full px-4 py-3 bg-slate-50 rounded-xl mb-2" value={newStaff.bankName} onChange={e => setNewStaff({...newStaff, bankName: e.target.value})} />
                <input type="text" placeholder="Account Number" className="w-full px-4 py-3 bg-slate-50 rounded-xl" value={newStaff.accountNumber} onChange={e => setNewStaff({...newStaff, accountNumber: e.target.value})} />
              </div>
            </div>
            <div className="p-8 pt-0">
              <button onClick={handleOnboard} className="w-full py-4 bg-indigo-600 text-white rounded-xl font-black uppercase tracking-widest shadow-xl shadow-indigo-500/20">Finalize Onboarding</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffManager;
