
import React, { useState } from 'react';
import { MOCK_PROJECTS } from '../constants';
import { Project, ProjectExpense } from '../types';
import { Plus, Calculator, ChevronRight, DollarSign, Calendar, Trash2, Printer, FileText, Building2 } from 'lucide-react';

const ProjectManager: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [selectedProject, setSelectedProject] = useState<Project | null>(MOCK_PROJECTS[0]);
  const [showAddForm, setShowAddForm] = useState(false);

  const calculateTotalExpenses = (expenses: ProjectExpense[]) => 
    expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const calculateProfit = (project: Project) => 
    project.budget - calculateTotalExpenses(project.expenses);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between no-print">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Project Accounting</h2>
          <p className="text-slate-500 font-medium">Track maintenance and supply project budgets and profits.</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-xl hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/20"
        >
          <Plus size={18} />
          <span className="font-bold text-sm">Create New Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Project List - Sidebar */}
        <div className="xl:col-span-1 space-y-4 no-print">
          <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="p-3 border-b border-slate-50 mb-2">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Projects</h4>
            </div>
            {projects.map((prj) => (
              <button
                key={prj.id}
                onClick={() => setSelectedProject(prj)}
                className={`w-full text-left p-4 rounded-xl transition-all ${
                  selectedProject?.id === prj.id 
                    ? 'bg-amber-50 border border-amber-200 ring-2 ring-amber-50/50' 
                    : 'hover:bg-slate-50 border border-transparent'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{prj.id}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${prj.status === 'OPEN' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'}`}>
                    {prj.status}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 truncate">{prj.name}</h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Budget</span>
                  <span className="text-sm font-black text-slate-900">₦{prj.budget.toLocaleString()}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Project Detail View / Print Area */}
        <div className="xl:col-span-3">
          {selectedProject ? (
            <div className="space-y-6">
              {/* Actions Header */}
              <div className="flex items-center justify-between no-print">
                 <div className="flex items-center gap-2 text-slate-400">
                    <Briefcase size={18} />
                    <span className="text-xs font-bold uppercase tracking-widest">{selectedProject.id}</span>
                 </div>
                <button 
                  onClick={handlePrint} 
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm"
                >
                  <Printer size={18} />
                  <span>Print Summary Report</span>
                </button>
              </div>

              {/* Print Only Header */}
              <div className="hidden print:block border-b-2 border-slate-900 pb-8 mb-8">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                       <div className="bg-amber-500 p-2 rounded-lg text-white font-bold">A</div>
                       <h1 className="text-2xl font-black text-slate-900 uppercase">Allweda Nexus IT ERP</h1>
                    </div>
                    <p className="text-sm text-slate-500 font-bold">Official Project Financial Statement</p>
                    <p className="text-[10px] text-slate-400 mt-1 uppercase font-black tracking-widest">Generated on: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}</p>
                  </div>
                  <div className="text-right">
                    <h2 className="text-xl font-black text-slate-900">{selectedProject.name}</h2>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Project ID: {selectedProject.id}</p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Status: {selectedProject.status}</p>
                  </div>
                </div>
              </div>

              {/* Financial Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm print:border-slate-300">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Total Contract Budget</p>
                  <h4 className="text-2xl font-black text-slate-900">₦{selectedProject.budget.toLocaleString()}</h4>
                  <div className="mt-2 h-1 w-full bg-slate-100 rounded-full">
                    <div className="h-full bg-slate-400 rounded-full w-full"></div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm print:border-slate-300">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Actual Expenditure</p>
                  <h4 className="text-2xl font-black text-red-600">₦{calculateTotalExpenses(selectedProject.expenses).toLocaleString()}</h4>
                  <div className="mt-2 h-1 w-full bg-slate-100 rounded-full">
                    <div 
                      className="h-full bg-red-500 rounded-full" 
                      style={{ width: `${Math.min((calculateTotalExpenses(selectedProject.expenses) / selectedProject.budget) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm print:border-slate-300">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Projected Net Profit</p>
                  <h4 className="text-2xl font-black text-green-600">₦{calculateProfit(selectedProject).toLocaleString()}</h4>
                  <div className="mt-2 h-1 w-full bg-slate-100 rounded-full">
                    <div 
                      className="h-full bg-green-500 rounded-full" 
                      style={{ width: `${Math.max((calculateProfit(selectedProject) / selectedProject.budget) * 100, 0)}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Expenditure Table */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print:border-slate-300">
                <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 print:bg-slate-100">
                  <h3 className="font-black text-xs uppercase tracking-[0.2em] flex items-center gap-2">
                    <Calculator size={16} className="text-slate-400 no-print" />
                    Project Expenditure Log
                  </h3>
                  <button className="text-[10px] font-black text-amber-600 uppercase tracking-widest no-print hover:underline">
                    + Add Expense
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50/30 print:bg-white">
                      <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] border-b border-slate-100 print:border-slate-300">
                        <th className="px-6 py-4">Trans. Date</th>
                        <th className="px-6 py-4">Detail / Description</th>
                        <th className="px-6 py-4 text-right">Debit (₦)</th>
                        <th className="px-6 py-4 no-print"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 print:divide-slate-200">
                      {selectedProject.expenses.length > 0 ? selectedProject.expenses.map((exp) => (
                        <tr key={exp.id} className="group hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4 text-xs text-slate-500 font-bold uppercase">{exp.date}</td>
                          <td className="px-6 py-4">
                             <p className="text-sm font-black text-slate-900">{exp.description}</p>
                             <p className="text-[10px] text-slate-400 font-bold uppercase no-print">Expense Ref: {exp.id}</p>
                          </td>
                          <td className="px-6 py-4 text-right">
                             <span className="text-sm font-black text-red-600">₦{exp.amount.toLocaleString()}</span>
                          </td>
                          <td className="px-6 py-4 text-right no-print">
                            <button className="p-1.5 text-slate-300 hover:text-red-500 transition-colors">
                               <Trash2 size={16}/>
                            </button>
                          </td>
                        </tr>
                      )) : (
                        <tr>
                           <td colSpan={4} className="px-6 py-12 text-center text-slate-300 text-xs font-bold uppercase tracking-widest italic">
                              No expenses recorded for this project yet
                           </td>
                        </tr>
                      )}
                    </tbody>
                    <tfoot className="bg-slate-50/50 print:bg-white border-t border-slate-200">
                       <tr className="font-black text-slate-900">
                          <td colSpan={2} className="px-6 py-4 text-right text-[10px] uppercase tracking-widest text-slate-400">Total Expenditure:</td>
                          <td className="px-6 py-4 text-right text-lg">₦{calculateTotalExpenses(selectedProject.expenses).toLocaleString()}</td>
                          <td className="no-print"></td>
                       </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* Print Footer Acknowledgement */}
              <div className="hidden print:block mt-12 pt-12 border-t border-dashed border-slate-300">
                 <div className="grid grid-cols-2 gap-20">
                    <div className="text-center">
                       <div className="h-px bg-slate-900 mb-4"></div>
                       <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Finance Manager Signature</p>
                    </div>
                    <div className="text-center">
                       <div className="h-px bg-slate-900 mb-4"></div>
                       <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Project Lead Acknowledgment</p>
                    </div>
                 </div>
                 <div className="mt-20 text-center">
                    <p className="text-[8px] text-slate-400 font-bold uppercase tracking-[0.3em]">Allweda Nexus IT ERP - Confidential Report - Page 1 of 1</p>
                 </div>
              </div>

              {selectedProject.status === 'OPEN' && (
                <div className="p-6 bg-slate-900 rounded-3xl flex justify-between items-center no-print shadow-xl shadow-slate-900/10">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/10 rounded-xl text-indigo-400">
                      <FileText size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-white uppercase tracking-widest">Final Audit</p>
                      <p className="text-[10px] text-slate-400 font-medium">Ready to close this financial cycle?</p>
                    </div>
                  </div>
                  <button className="px-8 py-3 bg-amber-500 text-white rounded-xl text-xs font-black hover:bg-amber-600 transition-all uppercase tracking-[0.1em]">
                    Archive Project
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center bg-white rounded-[2rem] border border-dashed border-slate-200 text-slate-400 no-print">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                <Briefcase size={40} className="opacity-20 text-slate-900" />
              </div>
              <p className="text-lg font-black text-slate-300 uppercase tracking-widest">Select Project Ledger</p>
              <p className="text-xs font-medium text-slate-400 mt-1">Audit detailed financial summaries from the side menu.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Briefcase = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
);

export default ProjectManager;
