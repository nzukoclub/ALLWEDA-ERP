
import React, { useState } from 'react';
import { UserPlus, Shield, User as UserIcon, MoreHorizontal, CheckSquare, X, Edit3, Lock } from 'lucide-react';
import { UserRole, ViewMode, User, Role, AuditSeverity } from '../types';

interface UserManagerProps {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  roles: Role[];
  onLogAudit: (action: string, module: ViewMode | string, details: string, severity: AuditSeverity) => void;
}

const UserManager: React.FC<UserManagerProps> = ({ users, setUsers, roles, onLogAudit }) => {
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const saveUser = () => {
    if (!editingUser) return;
    const oldUser = users.find(u => u.id === editingUser.id);
    
    setUsers(prev => prev.map(u => u.id === editingUser.id ? editingUser : u));
    
    // Audit Logging
    if (oldUser) {
      if (oldUser.roleId !== editingUser.roleId) {
        const oldRole = roles.find(r => r.id === oldUser.roleId)?.name;
        const newRole = roles.find(r => r.id === editingUser.roleId)?.name;
        onLogAudit(
          'USER_ROLE_CHANGE',
          ViewMode.USERS,
          `Changed role of user "${editingUser.name}" from ${oldRole} to ${newRole}.`,
          AuditSeverity.HIGH
        );
      }
      if (oldUser.name !== editingUser.name || oldUser.email !== editingUser.email) {
        onLogAudit(
          'USER_UPDATE',
          ViewMode.USERS,
          `Updated profile details for user "${editingUser.name}".`,
          AuditSeverity.LOW
        );
      }
    }

    setEditingUser(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn relative pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Workforce Control</h2>
          <p className="text-slate-500 font-medium">Assign roles and manage user-specific module overrides.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 font-bold text-xs">
          <UserPlus size={16} />
          ADD NEW STAFF
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50">
              <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                <th className="px-6 py-4">Full Name</th>
                <th className="px-6 py-4">Corporate Identity</th>
                <th className="px-6 py-4">Assigned Role</th>
                <th className="px-6 py-4">Module Coverage</th>
                <th className="px-6 py-4 text-right">Settings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {users.map((user) => {
                const userRole = roles.find(r => r.id === user.roleId);
                const moduleCount = (Object.keys(userRole?.permissions || {}).length) + user.allowedModules.length;
                return (
                  <tr key={user.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center font-black text-indigo-600 shadow-sm">
                          {user.name.charAt(0)}
                        </div>
                        <span className="text-sm font-bold text-slate-900">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500 font-bold">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black tracking-widest uppercase ${
                        userRole?.name === 'Administrator' ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}>
                        {userRole?.name || 'Unassigned'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                          {moduleCount} MODULES
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => setEditingUser(user)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-xl transition-all border border-transparent hover:border-slate-100"
                      >
                        <Edit3 size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {editingUser && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] w-full max-w-xl shadow-2xl overflow-hidden border border-slate-200 animate-slideDown">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <h3 className="text-xl font-black text-slate-900">User Configuration</h3>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Profile & Access Control</p>
              </div>
              <button onClick={() => setEditingUser(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                  <input 
                    type="text" 
                    value={editingUser.name}
                    onChange={(e) => setEditingUser({...editingUser, name: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">System Role</label>
                  <select 
                    value={editingUser.roleId}
                    onChange={(e) => setEditingUser({...editingUser, roleId: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    {roles.map(role => (
                      <option key={role.id} value={role.id}>{role.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="p-6 bg-slate-900 rounded-2xl text-white relative overflow-hidden">
                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/20">
                    <Lock size={20} className="text-indigo-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black">Granular Permissions</h4>
                    <p className="text-[10px] text-slate-400 font-medium leading-relaxed">Access is primarily dictated by the role above. Manual module overrides can be managed in the Settings matrix.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
              <button onClick={() => setEditingUser(null)} className="px-6 py-2 text-xs font-bold text-slate-500 hover:text-slate-700">Cancel Changes</button>
              <button onClick={saveUser} className="px-8 py-2.5 bg-indigo-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all">
                Update User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManager;
