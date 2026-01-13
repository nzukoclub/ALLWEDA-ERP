
import React, { useState, useEffect, useCallback } from 'react';
import { 
  LayoutDashboard, Ticket as TicketIcon, Users, Package, CreditCard, Sparkles, 
  Menu, Briefcase, Wrench, Landmark, Settings, UserCircle, Truck, ShieldCheck, 
  ShoppingCart, UserCheck, Globe, Bell, UserSquare2, Banknote, Mail
} from 'lucide-react';
import { ViewMode, UserRole, User, Notification, Role, EmailTemplate, StaffProfile, PayrollRecord, EmailMessage, AuditLog, AuditSeverity } from './types';
import Dashboard from './components/Dashboard';
import TicketManager from './components/TicketManager';
import CustomerPortal from './components/CustomerPortal';
import InventoryManager from './components/InventoryManager';
import ProjectManager from './components/ProjectManager';
import MaintenanceManager from './components/MaintenanceManager';
import LoanManager from './components/LoanManager';
import BillingManager from './components/BillingManager';
import WaybillManager from './components/WaybillManager';
import UserManager from './components/UserManager';
import SettingsManager from './components/SettingsManager';
import AIConsultant from './components/AIConsultant';
import ContractManager from './components/ContractManager';
import ProcurementManager from './components/ProcurementManager';
import HRManager from './components/HRManager';
import StaffManager from './components/StaffManager';
import PayrollManager from './components/PayrollManager';
import CommunicationCenter from './components/CommunicationCenter';
import CustomerPortalView from './components/CustomerPortalView';
import NotificationCenter from './components/NotificationCenter';
import { MOCK_USERS, MOCK_NOTIFICATIONS, INITIAL_ROLES, MOCK_TEMPLATES, MOCK_STAFF, MOCK_PAYROLL, MOCK_EMAILS, MOCK_AUDIT_LOGS } from './constants';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewMode>(ViewMode.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isClientMode, setIsClientMode] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [roles, setRoles] = useState<Role[]>(INITIAL_ROLES);
  const [templates, setTemplates] = useState<EmailTemplate[]>(MOCK_TEMPLATES);
  const [staff, setStaff] = useState<StaffProfile[]>(MOCK_STAFF);
  const [payroll, setPayroll] = useState<PayrollRecord[]>(MOCK_PAYROLL);
  const [emails, setEmails] = useState<EmailMessage[]>(MOCK_EMAILS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(MOCK_AUDIT_LOGS);
  
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USERS[0]);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);

  const addAuditLog = useCallback((action: string, module: ViewMode | string, details: string, severity: AuditSeverity = AuditSeverity.LOW) => {
    const newLog: AuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId: currentUser.id,
      userName: currentUser.name,
      action,
      module,
      details,
      severity
    };
    setAuditLogs(prev => [newLog, ...prev]);
  }, [currentUser]);

  const navigationItems = [
    { id: ViewMode.DASHBOARD, label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: ViewMode.TICKETS, label: 'Help Desk', icon: <TicketIcon size={20} /> },
    { id: ViewMode.STAFF, label: 'Staff Directory', icon: <UserSquare2 size={20} /> },
    { id: ViewMode.PAYROLL, label: 'Payroll & Bonus', icon: <Banknote size={20} /> },
    { id: ViewMode.COMMUNICATION, label: 'Comms Center', icon: <Mail size={20} /> },
    { id: ViewMode.CONTRACTS, label: 'Contracts (AMC)', icon: <ShieldCheck size={20} /> },
    { id: ViewMode.CUSTOMERS, label: 'CRM', icon: <Users size={20} /> },
    { id: ViewMode.INVENTORY, label: 'Inventory', icon: <Package size={20} /> },
    { id: ViewMode.PROCUREMENT, label: 'Procurement', icon: <ShoppingCart size={20} /> },
    { id: ViewMode.PROJECTS, label: 'Projects', icon: <Briefcase size={20} /> },
    { id: ViewMode.MAINTENANCE, label: 'Field Service', icon: <Wrench size={20} /> },
    { id: ViewMode.HR, label: 'Technician Hub', icon: <UserCheck size={20} /> },
    { id: ViewMode.LOANS, label: 'Loans & Capital', icon: <Landmark size={20} /> },
    { id: ViewMode.BILLING, label: 'Billing', icon: <CreditCard size={20} /> },
    { id: ViewMode.WAYBILL, label: 'Logistics', icon: <Truck size={20} /> },
    { id: ViewMode.USERS, label: 'User Control', icon: <UserCircle size={20} /> },
    { id: ViewMode.SETTINGS, label: 'Settings', icon: <Settings size={20} /> },
  ];

  const userRole = roles.find(r => r.id === currentUser.roleId);
  const allowedModules = [
    ...(userRole ? (Object.keys(userRole.permissions) as ViewMode[]) : []),
    ...currentUser.allowedModules
  ];
  const uniqueAllowedModules = Array.from(new Set(allowedModules));

  const filteredNav = navigationItems.filter(item => uniqueAllowedModules.includes(item.id));

  const unreadNotifications = notifications.filter(n => !n.isRead).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const renderContent = () => {
    if (isClientMode) return <CustomerPortalView />;
    
    const dashboardRole = userRole?.name === 'Administrator' ? UserRole.ADMIN : UserRole.TECHNICIAN;

    switch (activeView) {
      case ViewMode.DASHBOARD: return <Dashboard userRole={dashboardRole} />;
      case ViewMode.TICKETS: return <TicketManager />;
      case ViewMode.STAFF: return <StaffManager staff={staff} setStaff={setStaff} users={users} setUsers={setUsers} />;
      case ViewMode.PAYROLL: return <PayrollManager payroll={payroll} setPayroll={setPayroll} staff={staff} users={users} />;
      case ViewMode.COMMUNICATION: return <CommunicationCenter templates={templates} emails={emails} setEmails={setEmails} />;
      case ViewMode.CONTRACTS: return <ContractManager />;
      case ViewMode.CUSTOMERS: return <CustomerPortal />;
      case ViewMode.INVENTORY: return <InventoryManager />;
      case ViewMode.PROCUREMENT: return <ProcurementManager />;
      case ViewMode.PROJECTS: return <ProjectManager />;
      case ViewMode.MAINTENANCE: return <MaintenanceManager />;
      case ViewMode.HR: return <HRManager />;
      case ViewMode.LOANS: return <LoanManager />;
      case ViewMode.BILLING: return <BillingManager />;
      case ViewMode.WAYBILL: return <WaybillManager />;
      case ViewMode.USERS: return <UserManager users={users} setUsers={setUsers} roles={roles} onLogAudit={addAuditLog} />;
      case ViewMode.SETTINGS: return <SettingsManager roles={roles} setRoles={setRoles} templates={templates} setTemplates={setTemplates} auditLogs={auditLogs} users={users} onLogAudit={addAuditLog} />;
      case ViewMode.AI_CONSULTANT: return <AIConsultant />;
      default: return <Dashboard userRole={dashboardRole} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <style>{`
        @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-slideDown { animation: slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
      `}</style>
      
      <aside className={`fixed inset-y-0 left-0 bg-slate-900 text-white w-64 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out z-50 md:relative md:translate-x-0 border-r border-slate-800 no-print`}>
        <div className="h-full flex flex-col">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-amber-500 p-2 rounded-lg shadow-inner text-white font-bold">A</div>
              <div>
                <h1 className="text-lg font-bold leading-none">Allweda</h1>
                <p className="text-[10px] text-slate-400 font-medium uppercase">Nexus IT ERP</p>
              </div>
            </div>
            
            <button 
              onClick={() => setIsClientMode(!isClientMode)}
              className={`w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold transition-all ${isClientMode ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'bg-slate-800 text-slate-400 border border-slate-700 hover:text-white hover:bg-slate-750'}`}
            >
              <Globe size={14} />
              {isClientMode ? 'Back to Admin' : 'Switch to Client View'}
            </button>
          </div>
          
          <nav className="flex-1 px-4 space-y-1 mt-2 overflow-y-auto custom-scrollbar">
            {!isClientMode && filteredNav.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
                  activeView === item.id 
                    ? 'bg-amber-500 text-white shadow-lg shadow-amber-900/20 font-bold scale-[1.02]' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="text-sm">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden relative">
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between flex-shrink-0 no-print z-40">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden p-2 hover:bg-slate-100 rounded-lg">
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-4">
             <button onClick={() => setActiveView(ViewMode.AI_CONSULTANT)} className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl text-xs font-bold hover:bg-indigo-100 transition-all">
              <Sparkles size={16} className="animate-pulse" />
              <span>AI Insights</span>
            </button>
            
            <div className="relative">
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className={`p-2 rounded-xl transition-all relative ${isNotificationsOpen ? 'bg-indigo-50 text-indigo-600' : 'hover:bg-slate-50 text-slate-400'}`}
              >
                <Bell size={20} />
                {unreadNotifications > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[8px] font-black rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                    {unreadNotifications}
                  </span>
                )}
              </button>
              
              {isNotificationsOpen && (
                <NotificationCenter 
                  notifications={notifications} 
                  onClose={() => setIsNotificationsOpen(false)}
                  onMarkAsRead={markAsRead}
                  onMarkAllAsRead={markAllAsRead}
                  onNavigate={setActiveView}
                />
              )}
            </div>

            <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
               <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-slate-900">{currentUser.name}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">{userRole?.name}</p>
               </div>
               <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center text-xs font-black shadow-lg shadow-slate-900/10">
                  {currentUser.name.charAt(0)}
               </div>
            </div>
          </div>
        </header>

        <div className="flex-1 p-6 overflow-y-auto bg-slate-50/50">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
