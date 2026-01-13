
import React, { useState } from 'react';
import { EmailMessage, EmailTemplate } from '../types';
import { 
  Mail, Send, Inbox, Megaphone, Trash2, 
  ChevronRight, Sparkles, Filter, Plus, 
  User, CheckCheck, Archive, MoreVertical,
  Stamp, Layout, X
} from 'lucide-react';
import { refineCommunication } from '../services/geminiService';

interface CommunicationCenterProps {
  templates: EmailTemplate[];
  emails: EmailMessage[];
  setEmails: React.Dispatch<React.SetStateAction<EmailMessage[]>>;
}

const CommunicationCenter: React.FC<CommunicationCenterProps> = ({ templates, emails, setEmails }) => {
  const [activeTab, setActiveTab] = useState<'INBOX' | 'SENT' | 'ANNOUNCEMENTS'>('INBOX');
  const [selectedEmail, setSelectedEmail] = useState<EmailMessage | null>(null);
  const [showComposer, setShowComposer] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  
  const [composerData, setComposerData] = useState({ to: '', subject: '', content: '' });
  const [showTemplateMenu, setShowTemplateMenu] = useState(false);

  const filteredEmails = emails.filter(e => {
    if (activeTab === 'ANNOUNCEMENTS') return e.type === 'ANNOUNCEMENT';
    if (activeTab === 'INBOX') return e.type !== 'ANNOUNCEMENT';
    return true;
  });

  const handleSend = () => {
    const newMessage: EmailMessage = {
      id: `EM-${Date.now()}`,
      from: 'System User',
      to: composerData.to,
      subject: composerData.subject,
      content: composerData.content,
      timestamp: new Date().toISOString(),
      type: composerData.to.toLowerCase() === 'all' ? 'ANNOUNCEMENT' : 'INTERNAL',
      isRead: true
    };
    setEmails([newMessage, ...emails]);
    setShowComposer(false);
    setComposerData({ to: '', subject: '', content: '' });
  };

  const handleAIRefine = async () => {
    if (!composerData.content) return;
    setIsRefining(true);
    const refined = await refineCommunication(composerData.content, composerData.to === 'all' ? 'ANNOUNCEMENT' : 'EMAIL');
    setComposerData({ ...composerData, content: refined });
    setIsRefining(false);
  };

  const applyTemplate = (tmpl: EmailTemplate) => {
    setComposerData({
      ...composerData,
      subject: tmpl.subject,
      content: tmpl.body
    });
    setShowTemplateMenu(false);
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col gap-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Communication Hub</h2>
          <p className="text-slate-500 font-medium">Broadcast announcements and manage corporate correspondence.</p>
        </div>
        <button 
          onClick={() => setShowComposer(true)}
          className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20"
        >
          <Plus size={16} />
          NEW MESSAGE
        </button>
      </div>

      <div className="flex-1 bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex">
        <div className="w-16 md:w-64 border-r border-slate-100 flex flex-col bg-slate-50/30">
          <div className="p-4 space-y-1">
            <button onClick={() => setActiveTab('INBOX')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl ${activeTab === 'INBOX' ? 'bg-white shadow-sm text-indigo-600 font-black' : 'text-slate-400'}`}>
              <Inbox size={20} /> <span className="hidden md:block">Inbox</span>
            </button>
            <button onClick={() => setActiveTab('ANNOUNCEMENTS')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl ${activeTab === 'ANNOUNCEMENTS' ? 'bg-white shadow-sm text-amber-600 font-black' : 'text-slate-400'}`}>
              <Megaphone size={20} /> <span className="hidden md:block">Broadcasts</span>
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col bg-white">
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {filteredEmails.map(email => (
              <div key={email.id} onClick={() => setSelectedEmail(email)} className={`p-4 border-b border-slate-50 cursor-pointer hover:bg-slate-50 flex items-start gap-4 ${!email.isRead ? 'bg-indigo-50/20' : ''}`}>
                 <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-black">{email.from.charAt(0)}</div>
                 <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                       <h4 className="text-sm font-bold">{email.from}</h4>
                       <span className="text-[10px] text-slate-400">{new Date(email.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    </div>
                    <p className="text-xs truncate text-slate-700">{email.subject}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>

        {selectedEmail && (
          <div className="hidden xl:flex w-[480px] border-l border-slate-100 flex-col p-8 overflow-y-auto">
             <h3 className="text-xl font-black mb-4">{selectedEmail.subject}</h3>
             <div className="p-4 bg-slate-50 rounded-2xl mb-4">
                <p className="text-xs font-bold">From: {selectedEmail.from}</p>
                <p className="text-[10px] text-slate-400">To: {selectedEmail.to}</p>
             </div>
             <div className="text-sm text-slate-600 whitespace-pre-wrap">{selectedEmail.content}</div>
          </div>
        )}
      </div>

      {showComposer && (
         <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
            <div className="bg-white rounded-[2.5rem] w-full max-w-2xl shadow-2xl animate-slideDown overflow-hidden border border-slate-200">
               <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <h3 className="text-xl font-black">New Message</h3>
                  <button onClick={() => setShowComposer(false)}><X size={20}/></button>
               </div>
               <div className="p-8 space-y-4">
                  <input type="text" placeholder="Recipient (or 'all' for announcement)" className="w-full px-4 py-3 bg-slate-50 rounded-2xl" value={composerData.to} onChange={e => setComposerData({...composerData, to: e.target.value})} />
                  <div className="flex gap-2">
                    <input type="text" placeholder="Subject" className="flex-1 px-4 py-3 bg-slate-50 rounded-2xl" value={composerData.subject} onChange={e => setComposerData({...composerData, subject: e.target.value})} />
                    <button onClick={() => setShowTemplateMenu(!showTemplateMenu)} className="px-4 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-indigo-600"><Layout size={18}/></button>
                  </div>
                  <textarea placeholder="Write your message..." className="w-full px-4 py-4 bg-slate-50 rounded-3xl h-48 resize-none" value={composerData.content} onChange={e => setComposerData({...composerData, content: e.target.value})}></textarea>
                  
                  {showTemplateMenu && (
                    <div className="absolute top-40 right-8 w-64 bg-white border border-slate-200 rounded-xl shadow-xl z-10 p-2">
                      {templates.map(t => (
                        <button key={t.id} onClick={() => applyTemplate(t)} className="w-full text-left p-2 hover:bg-indigo-50 rounded-lg text-xs font-bold">{t.name}</button>
                      ))}
                    </div>
                  )}
               </div>
               <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
                  <button onClick={handleAIRefine} disabled={isRefining} className="flex items-center gap-2 text-indigo-600 font-black text-xs uppercase tracking-widest disabled:opacity-50">
                    <Sparkles size={16} className={isRefining ? 'animate-spin' : ''} /> {isRefining ? 'Polishing...' : 'Polish with AI'}
                  </button>
                  <button onClick={handleSend} className="px-10 py-3 bg-indigo-600 text-white rounded-xl font-black shadow-lg hover:bg-indigo-700 transition-all">SEND MESSAGE</button>
               </div>
            </div>
         </div>
      )}
    </div>
  );
};

export default CommunicationCenter;
