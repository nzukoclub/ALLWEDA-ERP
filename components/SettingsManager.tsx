
import React, { useState, useMemo } from 'react';
import { 
  Settings, Upload, Save, FileText, Hash, Building2, Shield, Users, 
  CheckSquare, Plus, Trash2, Edit3, X, Check, Stamp, Info, Copy,
  History, Search, Filter, Calendar, AlertTriangle, Info as InfoIcon, ShieldAlert
} from 'lucide-react';
import { ViewMode, PermissionAction, Role, EmailTemplate, AuditLog, AuditSeverity, User } from '../types';

interface SettingsManagerProps {
  roles: Role[];
  setRoles: React.Dispatch<React.SetStateAction<Role[]>>;
  templates: EmailTemplate[];
  setTemplates: React.Dispatch<React.SetStateAction<EmailTemplate[]>>;
  auditLogs: AuditLog[];
  users: User[];
  onLogAudit: (action: string, module: ViewMode | string, details: string, severity: AuditSeverity) => void;
}

const SettingsManager: React.FC<SettingsManagerProps> = ({ roles, setRoles, templates, setTemplates, auditLogs, users, onLogAudit }) => {
  const [activeTab, setActiveTab] = useState<'BRANDING' | 'ROLES' | 'TEMPLATES' | 'AUDIT'>('BRANDING');
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [editingTemplate, setEditingTemplate] = useState<EmailTemplate | null>(null);

  // Audit Filters
  const [auditUserFilter, setAuditUserFilter] = useState('');
  const [auditDateStart, setAuditDateStart] = useState('');
  const [auditDateEnd, setAuditDateEnd] = useState('');

  const startNewRole = () => {
    setEditingRole({
      id: `role-${Date.now()}`,
      name: '',
      description: '',
      permissions: {},
      isSystem: false
    });
  };

  const saveRole = () => {
    if (!editingRole) return;
    const isNew = !roles.find(r => r.id === editingRole.id);
    
    if (!isNew) {
      setRoles(prev => prev.map(r => r.id === editingRole.id ? editingRole : r));
      onLogAudit(
        'ROLE_PERMISSION_UPDATE',
        ViewMode.SETTINGS,
        `Updated permissions for role "${editingRole.name}".`,
        AuditSeverity.MEDIUM
      );
    } else {
      setRoles(prev => [...prev, editingRole]);
      onLogAudit(
        'ROLE_CREATE',
        ViewMode.SETTINGS,
        `Created new security role "${editingRole.name}".`,
        AuditSeverity.MEDIUM
      );
    }
    setEditingRole(null);
  };

  const togglePermission = (module: ViewMode, action: PermissionAction) => {
    if (!editingRole) return;
    const currentActions = editingRole.permissions[module] || [];
    const updatedActions = currentActions.includes(action)
      ? currentActions.filter(a => a !== action)
      : [...currentActions, action];
    
    setEditingRole({
      ...editingRole,
      permissions: {
        ...editingRole.permissions,
        [module]: updatedActions
      }
    });
  };

  const startNewTemplate = () => {
    setEditingTemplate({
      id: `tmpl-${Date.now()}`,
      name: '',
      category: 'GENERAL',
      subject: '',
      body: ''
    });
  };

  const saveTemplate = () => {
    if (!editingTemplate) return;
    const isNew = !templates.find(t => t.id === editingTemplate.id);
    
    if (!isNew) {
      setTemplates(prev => prev.map(t => t.id === editingTemplate.id ? editingTemplate : t));
      onLogAudit(
        'EMAIL_TEMPLATE_UPDATE',
        ViewMode.SETTINGS,
        `Modified email template "${editingTemplate.name}".`,
        AuditSeverity.LOW
      );
    } else {
      setTemplates(prev => [...prev, editingTemplate]);
      onLogAudit(
        'EMAIL_TEMPLATE_CREATE',
        ViewMode.SETTINGS,
        `Created new email template "${editingTemplate.name}".`,
        AuditSeverity.LOW
      );
    }
    setEditingTemplate(null);
  };

  const filteredLogs = useMemo(() => {
    return auditLogs.filter(log => {
      const userMatch = !auditUserFilter || log.userName.toLowerCase().includes(auditUserFilter.toLowerCase()) || log.userId.includes(auditUserFilter);
      const dateStartMatch = !auditDateStart || new Date(log.timestamp) >= new Date(auditDateStart);
      const dateEndMatch = !auditDateEnd || new Date(log.timestamp) <= new Date(auditDateEnd + 'T23:59:59');
      return userMatch && dateStartMatch && dateEndMatch;
    });
  }, [auditLogs, auditUserFilter, auditDateStart, auditDateEnd]);

  const getSeverityBadge = (severity: AuditSeverity) => {
    switch (severity) {
      case AuditSeverity.HIGH:
        return <span className="flex items-center gap-1 text-[9px] font-black bg-red-100 text-red-700 px-2 py-0.5 rounded-full uppercase tracking-widest"><ShieldAlert size={10} /> CRITICAL</span>;
      case AuditSeverity.MEDIUM:
        return <span className="flex items-center gap-1 text-[9px] font-black bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full uppercase tracking-widest"><AlertTriangle size={10} /> WARNING</span>;
      default:
        return <span className="flex items-center gap-1 text-[9px] font-black bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full uppercase tracking-widest"><InfoIcon size={10} /> INFO</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fadeIn pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold">ERP Configuration</h2>
          <p className="text-slate-500 font-medium">Global settings, granular access control, and system audits.</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl no-print overflow-x-auto max-w-full">
          {['BRANDING', 'ROLES', 'TEMPLATES', 'AUDIT'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${activeTab === tab ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}
            >
              {tab === 'AUDIT' ? 'Audit Trail' : tab.charAt(0) + tab.slice(1).toLowerCase().replace('templates', 'Templates')}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'BRANDING' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="font-bold flex items-center gap-2 border-b border-slate-50 pb-4">
              <Building2 size={18} className="text-indigo-600" />
              Identity & Branding
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Company Logo</label>
                <div className="border-2 border-dashed border-slate-100 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-2 hover:border-indigo-200 transition-all cursor-pointer bg-slate-50/30">
                  <Upload size={24} className="text-slate-300" />
                  <span className="text-xs font-bold text-slate-400">Drag & drop logo (PNG/JPG)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="font-bold flex items-center gap-2 border-b border-slate-50 pb-4">
              <Hash size={18} className="text-indigo-600" />
              Document Sequencing
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Invoice Prefix</label>
                  <input type="text" defaultValue="INV-" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/20" />
                </div>
              </div>
              <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                <p className="text-[10px] text-indigo-700 font-black uppercase tracking-widest mb-1">Financial Standard</p>
                <p className="text-[10px] text-indigo-600 leading-relaxed font-medium">Currency is locked to Nigerian Naira (₦).</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'ROLES' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 bg-slate-50/50 border-b border-slate-100 flex justify-between items-center">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Roles</h4>
                <button onClick={startNewRole} className="p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"><Plus size={14} /></button>
              </div>
              <div className="p-2 space-y-1">
                {roles.map(role => (
                  <button 
                    key={role.id}
                    onClick={() => setEditingRole(role)}
                    className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between group ${editingRole?.id === role.id ? 'bg-indigo-50 border border-indigo-200' : 'hover:bg-slate-50 border border-transparent'}`}
                  >
                    <div>
                      <p className={`text-xs font-bold ${editingRole?.id === role.id ? 'text-indigo-700' : 'text-slate-700'}`}>{role.name}</p>
                      <p className="text-[10px] text-slate-400 font-medium truncate max-w-[120px]">{role.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {editingRole ? (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-slideDown">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                  <div className="flex-1 max-w-md">
                    <input type="text" placeholder="Role Name" value={editingRole.name} onChange={(e) => setEditingRole({...editingRole, name: e.target.value})} className="text-lg font-black bg-transparent border-b border-dashed border-slate-200 outline-none focus:border-indigo-500 w-full" />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditingRole(null)} className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600">Cancel</button>
                    <button onClick={saveRole} className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-600/20">
                      <Save size={14} /> Save Role
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                   <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                        <th className="px-6 py-4">Module Name</th>
                        <th className="px-6 py-4 text-center">Read</th>
                        <th className="px-6 py-4 text-center">Create</th>
                        <th className="px-6 py-4 text-center">Edit</th>
                        <th className="px-6 py-4 text-center">Delete</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {Object.values(ViewMode).map(mode => (
                        <tr key={mode} className="hover:bg-slate-50/30 group">
                          <td className="px-6 py-4"><span className="text-xs font-bold text-slate-700">{mode.replace('_', ' ')}</span></td>
                          {[PermissionAction.READ, PermissionAction.CREATE, PermissionAction.UPDATE, PermissionAction.DELETE].map(action => {
                            const isChecked = editingRole.permissions[mode]?.includes(action);
                            return (
                              <td key={action} className="px-6 py-4 text-center">
                                <button onClick={() => togglePermission(mode, action)} className={`w-5 h-5 rounded border transition-all inline-flex items-center justify-center ${isChecked ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 group-hover:border-indigo-300'}`}>
                                  {isChecked && <Check size={12} />}
                                </button>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : <div className="h-full min-h-[400px] border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center p-8 text-slate-400 font-bold uppercase text-xs">Select a role to edit</div>}
          </div>
        </div>
      )}

      {activeTab === 'TEMPLATES' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
           <div className="lg:col-span-1 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 bg-slate-50/50 border-b border-slate-100 flex justify-between items-center">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Templates</h4>
                <button onClick={startNewTemplate} className="p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"><Plus size={14} /></button>
              </div>
              <div className="p-2 space-y-1">
                {templates.map(tmpl => (
                  <button 
                    key={tmpl.id}
                    onClick={() => setEditingTemplate(tmpl)}
                    className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between group ${editingTemplate?.id === tmpl.id ? 'bg-indigo-50 border border-indigo-200' : 'hover:bg-slate-50 border border-transparent'}`}
                  >
                    <div>
                      <p className={`text-xs font-bold ${editingTemplate?.id === tmpl.id ? 'text-indigo-700' : 'text-slate-700'}`}>{tmpl.name}</p>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{tmpl.category}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
             {editingTemplate ? (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-slideDown flex flex-col min-h-[500px]">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                  <div className="flex-1 max-w-md">
                    <input type="text" placeholder="Template Name" value={editingTemplate.name} onChange={(e) => setEditingTemplate({...editingTemplate, name: e.target.value})} className="text-lg font-black bg-transparent border-b border-dashed border-slate-200 outline-none focus:border-indigo-500 w-full" />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditingTemplate(null)} className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600">Discard</button>
                    <button onClick={saveTemplate} className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700">
                      <Save size={14} /> Save Template
                    </button>
                  </div>
                </div>

                <div className="p-8 flex gap-8">
                   <div className="flex-1 space-y-4">
                      <div className="space-y-1">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Subject</label>
                         <input 
                            type="text" 
                            value={editingTemplate.subject}
                            onChange={(e) => setEditingTemplate({...editingTemplate, subject: e.target.value})}
                            placeholder="e.g. Resolution: Ticket #{{ticket_id}}"
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/20"
                         />
                      </div>
                      <div className="space-y-1">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Message Body</label>
                         <textarea 
                            value={editingTemplate.body}
                            onChange={(e) => setEditingTemplate({...editingTemplate, body: e.target.value})}
                            className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500/20 h-64 resize-none"
                            placeholder="Write your template with {{placeholders}}..."
                         ></textarea>
                      </div>
                   </div>

                   <div className="w-64 space-y-4 no-print">
                      <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                         <h5 className="text-[10px] font-black text-indigo-700 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                            <Info size={14} /> Tokens Guide
                         </h5>
                         <div className="space-y-2">
                            {[
                               { t: '{{ticket_id}}', d: 'Reference ID' },
                               { t: '{{client_name}}', d: 'Customer Name' },
                               { t: '{{staff_name}}', d: 'Assigned User' },
                               { t: '{{resolution_details}}', d: 'Ticket Fix Text' }
                            ].map(token => (
                               <div key={token.t} className="flex flex-col gap-0.5 group">
                                  <code className="text-[10px] font-bold text-indigo-600 bg-white px-1.5 py-0.5 rounded border border-indigo-200 cursor-pointer hover:bg-indigo-600 hover:text-white transition-all">
                                     {token.t}
                                  </code>
                                  <span className="text-[9px] text-slate-400 font-medium ml-1">{token.d}</span>
                               </div>
                            ))}
                         </div>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                         <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-relaxed">
                            Placeholders are automatically filled when sending from linked modules.
                         </p>
                      </div>
                   </div>
                </div>
              </div>
            ) : <div className="h-full min-h-[400px] border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center p-8 text-slate-400 font-bold uppercase text-xs">Select a template to configure</div>}
          </div>
        </div>
      )}

      {activeTab === 'AUDIT' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <h3 className="font-bold flex items-center gap-2">
                <History size={18} className="text-indigo-600" />
                System Audit Trail
              </h3>
              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                <div className="relative flex-1 md:flex-none md:w-48">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Filter by user..." 
                    value={auditUserFilter}
                    onChange={(e) => setAuditUserFilter(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-slate-400" />
                  <input 
                    type="date" 
                    value={auditDateStart}
                    onChange={(e) => setAuditDateStart(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                  <span className="text-slate-300">-</span>
                  <input 
                    type="date" 
                    value={auditDateEnd}
                    onChange={(e) => setAuditDateEnd(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                {(auditUserFilter || auditDateStart || auditDateEnd) && (
                  <button 
                    onClick={() => { setAuditUserFilter(''); setAuditDateStart(''); setAuditDateEnd(''); }}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-100 rounded-xl">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50">
                  <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                    <th className="px-6 py-4">Timestamp</th>
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Action</th>
                    <th className="px-6 py-4">Module</th>
                    <th className="px-6 py-4">Severity</th>
                    <th className="px-6 py-4">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredLogs.length > 0 ? filteredLogs.map(log => (
                    <tr key={log.id} className="hover:bg-slate-50/30 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <p className="text-[10px] font-bold text-slate-500">{new Date(log.timestamp).toLocaleDateString()}</p>
                        <p className="text-[10px] font-black text-slate-900">{new Date(log.timestamp).toLocaleTimeString()}</p>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-[10px] font-black">{log.userName.charAt(0)}</div>
                          <span className="text-xs font-bold text-slate-700">{log.userName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-[10px] font-black text-slate-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">{log.action}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-[10px] font-bold text-slate-500 uppercase">{log.module.replace('_', ' ')}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getSeverityBadge(log.severity)}
                      </td>
                      <td className="px-6 py-4 min-w-[200px]">
                        <p className="text-xs font-medium text-slate-600 leading-relaxed">{log.details}</p>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                        <div className="flex flex-col items-center gap-2">
                          <History size={32} className="opacity-20" />
                          <p className="text-sm font-bold">No audit logs found matching criteria.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsManager;
