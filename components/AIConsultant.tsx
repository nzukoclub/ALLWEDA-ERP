
import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, BrainCircuit, BarChart3, ShieldAlert } from 'lucide-react';
import { getBusinessInsights } from '../services/geminiService';
// Fix: Import MOCK_BILLING instead of non-existent MOCK_INVOICES
import { MOCK_TICKETS, MOCK_INVENTORY, MOCK_BILLING } from '../constants';

const AIConsultant: React.FC = () => {
  const [messages, setMessages] = useState<{role: 'ai' | 'user', content: string}[]>([
    { role: 'ai', content: "Hello! I'm Nexus AI. I have access to your company's live data. How can I help you optimize your IT support business today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    // Context for Gemini
    // Fix: Use MOCK_BILLING as the source for financials since MOCK_INVOICES is not defined
    const businessContext = {
      tickets: MOCK_TICKETS,
      inventory: MOCK_INVENTORY,
      financials: MOCK_BILLING
    };

    try {
      const response = await getBusinessInsights({ 
        query: userMessage, 
        ...businessContext 
      });
      setMessages(prev => [...prev, { role: 'ai', content: response || "I processed your request but couldn't generate a clear insight." }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: "Sorry, I'm having trouble connecting to my processing core." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    { label: "Predict next month's workload", icon: <BarChart3 size={14}/> },
    { label: "Analyze inventory health", icon: <BrainCircuit size={14}/> },
    { label: "Check for security bottlenecks", icon: <ShieldAlert size={14}/> },
  ];

  return (
    <div className="h-full flex flex-col gap-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="text-indigo-600" />
            Nexus AI Consultant
          </h2>
          <p className="text-slate-500">Business intelligence powered by Gemini.</p>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === 'ai' ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
              }`}>
                {msg.role === 'ai' ? <Bot size={18} /> : <User size={18} />}
              </div>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === 'ai' 
                  ? 'bg-slate-50 text-slate-800 border border-slate-100 shadow-sm' 
                  : 'bg-blue-600 text-white font-medium'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center animate-pulse">
                <Bot size={18} />
              </div>
              <div className="flex gap-1 items-center mt-2">
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-100 space-y-4">
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s, i) => (
              <button 
                key={i}
                onClick={() => setInput(s.label)}
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full text-xs font-semibold text-slate-600 transition-colors"
              >
                {s.icon}
                {s.label}
              </button>
            ))}
          </div>
          
          <div className="flex gap-2">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me about financial trends or ticket diagnostics..."
              className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl transition-all shadow-lg shadow-indigo-900/20 disabled:opacity-50"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIConsultant;
