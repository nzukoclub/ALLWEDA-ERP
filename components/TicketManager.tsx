
import React, { useState } from 'react';
import { MOCK_TICKETS } from '../constants';
import { TicketStatus, TicketPriority, ServiceType, Ticket } from '../types';
import { Plus, Filter, MoreVertical, Zap, MessageSquare, ChevronRight, Sparkles, CheckCircle2, FilePlus } from 'lucide-react';
import { getDiagnosticAdvice, suggestQuotationItems } from '../services/geminiService';

const TicketManager: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>(MOCK_TICKETS);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [aiQuote, setAiQuote] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async (ticket: Ticket) => {
    setIsLoading(true);
    setAiAnalysis(null);
    setAiQuote(null);
    setSelectedTicket(ticket);
    const result = await getDiagnosticAdvice(ticket.title, ticket.description);
    setAiAnalysis(result || "Error.");
    setIsLoading(false);
  };

  const handleSuggestQuote = async (ticket: Ticket) => {
    setIsLoading(true);
    setAiQuote(null);
    const result = await suggestQuotationItems(ticket.description);
    setAiQuote(result || "Error generating quote.");
    setIsLoading(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Support Tickets</h2>
          <p className="text-slate-500">Manage onsite and remote service requests.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-bold text-sm">
          <Plus size={18} />
          <span>New Ticket</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {tickets.map((ticket) => (
            <div 
              key={ticket.id}
              className={`bg-white border p-5 rounded-2xl transition-all cursor-pointer ${
                selectedTicket?.id === ticket.id ? 'border-blue-500 ring-2 ring-blue-50' : 'border-slate-200'
              }`}
              onClick={() => setSelectedTicket(ticket)}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{ticket.id}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-600`}>{ticket.priority}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{ticket.title}</h3>
                </div>
                <div className="flex gap-2">
                  <button onClick={(e) => { e.stopPropagation(); handleAnalyze(ticket); }} className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><Sparkles size={18} /></button>
                  <button onClick={(e) => { e.stopPropagation(); handleSuggestQuote(ticket); }} className="p-2 bg-amber-50 text-amber-600 rounded-lg"><FilePlus size={18} /></button>
                </div>
              </div>
              <p className="text-sm text-slate-600 line-clamp-2">{ticket.description}</p>
              <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between items-center text-xs font-bold text-slate-400">
                <span className="flex items-center gap-1 uppercase"><Zap size={14} className="text-amber-500" /> {ticket.serviceType}</span>
                <span className="flex items-center gap-1 text-red-500 uppercase tracking-widest">SLA: {ticket.slaDeadline ? new Date(ticket.slaDeadline).toLocaleTimeString() : 'N/A'}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-900 p-6 text-white">
              <h3 className="font-bold flex items-center gap-2"><Sparkles size={18} /> AI Workbench</h3>
            </div>
            <div className="p-6 min-h-[300px]">
              {isLoading ? (
                <div className="flex items-center justify-center py-12"><div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div></div>
              ) : aiQuote ? (
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-amber-600 uppercase">Suggested Quotation</h4>
                  <div className="text-sm bg-slate-50 p-4 rounded-xl border border-slate-100 whitespace-pre-line">{aiQuote}</div>
                  <button className="w-full py-2 bg-amber-500 text-white rounded-lg text-xs font-bold">Import to Billing</button>
                </div>
              ) : aiAnalysis ? (
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-indigo-600 uppercase">Diagnostic Analysis</h4>
                  <div className="text-sm bg-slate-50 p-4 rounded-xl border border-slate-100 whitespace-pre-line">{aiAnalysis}</div>
                </div>
              ) : (
                <div className="text-center py-12 text-slate-400 text-xs">Select a ticket to use AI tools.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketManager;
