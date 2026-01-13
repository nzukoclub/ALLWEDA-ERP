
import React from 'react';
import { 
  Bell, CheckCircle2, AlertTriangle, AlertCircle, Info, X, 
  ExternalLink, MousePointerClick, BellOff
} from 'lucide-react';
import { Notification, NotificationType, ViewMode } from '../types';

interface NotificationCenterProps {
  notifications: Notification[];
  onClose: () => void;
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onNavigate: (view: ViewMode) => void;
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({ 
  notifications, 
  onClose, 
  onMarkAsRead, 
  onMarkAllAsRead,
  onNavigate
}) => {
  const getIcon = (type: NotificationType) => {
    switch (type) {
      case NotificationType.CRITICAL: return <AlertCircle className="text-red-500" size={18} />;
      case NotificationType.WARNING: return <AlertTriangle className="text-amber-500" size={18} />;
      case NotificationType.SUCCESS: return <CheckCircle2 className="text-green-500" size={18} />;
      default: return <Info className="text-blue-500" size={18} />;
    }
  };

  const getBg = (type: NotificationType) => {
    switch (type) {
      case NotificationType.CRITICAL: return 'bg-red-50/50';
      case NotificationType.WARNING: return 'bg-amber-50/50';
      case NotificationType.SUCCESS: return 'bg-green-50/50';
      default: return 'bg-blue-50/50';
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="absolute top-16 right-6 w-96 bg-white/90 backdrop-blur-xl border border-slate-200 rounded-3xl shadow-2xl z-[100] overflow-hidden animate-slideDown">
      <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-white/50">
        <div>
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">Activity Alerts</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase">{unreadCount} unread messages</p>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button 
              onClick={onMarkAllAsRead}
              className="text-[10px] font-bold text-indigo-600 hover:text-indigo-700 px-2 py-1 rounded-lg hover:bg-indigo-50 transition-all"
            >
              Clear All
            </button>
          )}
          <button onClick={onClose} className="p-1.5 hover:bg-slate-100 rounded-full text-slate-400">
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="max-h-[480px] overflow-y-auto custom-scrollbar">
        {notifications.length > 0 ? (
          <div className="divide-y divide-slate-50">
            {notifications.map((n) => (
              <div 
                key={n.id} 
                className={`p-4 transition-all hover:bg-slate-50 group relative ${!n.isRead ? getBg(n.type) : ''}`}
                onClick={() => n.isRead ? null : onMarkAsRead(n.id)}
              >
                {!n.isRead && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 rounded-full my-4 ml-1"></div>
                )}
                <div className="flex gap-3">
                  <div className="mt-0.5">{getIcon(n.type)}</div>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{n.category}</span>
                      <span className="text-[10px] text-slate-400 font-medium">{n.timestamp}</span>
                    </div>
                    <p className={`text-xs leading-relaxed ${!n.isRead ? 'font-bold text-slate-900' : 'text-slate-500'}`}>
                      {n.message}
                    </p>
                    {n.linkTo && (
                      <button 
                        onClick={(e) => { e.stopPropagation(); onNavigate(n.linkTo!); onClose(); }}
                        className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-600 uppercase pt-1 hover:underline"
                      >
                        <ExternalLink size={10} />
                        Resolve Now
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-center px-8">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
              <BellOff className="text-slate-200" size={32} />
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">All caught up!</h4>
            <p className="text-xs text-slate-400 leading-relaxed">No new notifications at the moment. We'll let you know when something needs your attention.</p>
          </div>
        )}
      </div>

      <div className="p-3 bg-slate-50/50 border-t border-slate-100 text-center">
        <button className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors">
          View Notification History
        </button>
      </div>
    </div>
  );
};

export default NotificationCenter;
