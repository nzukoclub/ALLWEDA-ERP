
import React, { useState } from 'react';
import { MOCK_BILLING, MOCK_CUSTOMERS } from '../constants';
import { BillingItem } from '../types';
import { 
  FileText, Download, DollarSign, Calendar, Filter, Plus, 
  ArrowRightLeft, Printer, Hash, CalendarRange, ChevronDown, 
  X, Info
} from 'lucide-react';

type DateFilterType = 'ALL' | 'THIS_MONTH' | 'LAST_30_DAYS' | 'LAST_QUARTER' | 'CUSTOM';

const BillingManager: React.FC = () => {
  const [billingItems, setBillingItems] = useState<BillingItem[]>(MOCK_BILLING);
  const [filterType, setFilterType] = useState<'ALL' | 'INVOICE' | 'QUOTATION'>('ALL');
  const [dateFilter, setDateFilter] = useState<DateFilterType>('ALL');
  const [customRange, setCustomRange] = useState({ start: '', end: '' });
  const [editingPoId, setEditingPoId] = useState<string | null>(null);

  const filterByDate = (dateStr: string) => {
    const itemDate = new Date(dateStr);
    const now = new Date();
    
    switch (dateFilter) {
      case 'THIS_MONTH':
        return itemDate.getMonth() === now.getMonth() && itemDate.getFullYear() === now.getFullYear();
      case 'LAST_30_DAYS':
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(now.getDate() - 30);
        return itemDate >= thirtyDaysAgo;
      case 'LAST_QUARTER':
        const currentQuarter = Math.floor((now.getMonth() + 3) / 3);
        const lastQuarter = currentQuarter === 1 ? 4 : currentQuarter - 1;
        const lastQuarterYear = currentQuarter === 1 ? now.getFullYear() - 1 : now.getFullYear();
        const itemQuarter = Math.floor((itemDate.getMonth() + 3) / 3);
        return itemQuarter === lastQuarter && itemDate.getFullYear() === lastQuarterYear;
      case 'CUSTOM':
        if (!customRange.start || !customRange.end) return true;
        return itemDate >= new Date(customRange.start) && itemDate <= new Date(customRange.end);
      default:
        return true;
    }
  };

  const filteredItems = billingItems.filter(item => {
    const typeMatch = filterType === 'ALL' || item.type === filterType;
    const dateMatch = filterByDate(item.date);
    return typeMatch && dateMatch;
  });

  const totalFilteredAmount = filteredItems.reduce((sum, item) => sum + item.amount, 0);

  // Utility to convert numbers to Naira words
  const numberToWords = (amount: number): string => {
    const units = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    const scales = ['', 'Thousand', 'Million', 'Billion'];

    const convertChunk = (num: number): string => {
      let str = '';
      if (num >= 100) {
        str += units[Math.floor(num / 100)] + ' Hundred ';
        num %= 100;
        if (num > 0) str += 'and ';
      }
      if (num >= 10 && num < 20) {
        str += teens[num - 10] + ' ';
      } else {
        if (num >= 20) {
          str += tens[Math.floor(num / 10)] + ' ';
          num %= 10;
        }
        if (num > 0) {
          str += units[num] + ' ';
        }
      }
      return str;
    };

    if (amount === 0) return 'Zero Naira Only';
    let result = '';
    let scaleIdx = 0;
    let tempAmount = Math.floor(amount);

    while (tempAmount > 0) {
      let chunk = tempAmount % 1000;
      if (chunk > 0) {
        result = convertChunk(chunk) + scales[scaleIdx] + ' ' + result;
      }
      tempAmount = Math.floor(tempAmount / 1000);
      scaleIdx++;
    }
    return result.trim() + ' Naira Only';
  };

  const handleConvertToInvoice = (quote: BillingItem) => {
    if (quote.type !== 'QUOTATION') return;
    const newInvoice: BillingItem = {
      ...quote,
      id: `B-${Date.now()}`,
      type: 'INVOICE',
      number: quote.number.replace('QT-', 'INV-'),
      status: 'DRAFT',
      date: new Date().toISOString().split('T')[0],
      poNumber: ''
    };
    setBillingItems(prev => [newInvoice, ...prev]);
    alert(`Quotation ${quote.number} successfully converted to Invoice ${newInvoice.number}`);
  };

  const updatePoNumber = (id: string, po: string) => {
    setBillingItems(prev => prev.map(item => 
      item.id === id ? { ...item, poNumber: po } : item
    ));
    setEditingPoId(null);
  };

  const handlePrint = (item: BillingItem) => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
        <div>
          <h2 className="text-2xl font-bold">Billing & Financials</h2>
          <p className="text-slate-500 font-medium">Manage and audit IT service transactions.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
            <Plus size={16} />
            <span>NEW QUOTE</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10">
            <DollarSign size={16} />
            <span>GENERATE INVOICE</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 no-print">
        <div className="lg:col-span-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Document Type</span>
            <div className="flex bg-slate-100 p-1 rounded-lg">
              {['ALL', 'INVOICE', 'QUOTATION'].map(t => (
                <button 
                  key={t}
                  onClick={() => setFilterType(t as any)}
                  className={`px-3 py-1.5 text-[10px] font-bold rounded-md transition-all ${filterType === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="h-8 w-px bg-slate-100 hidden sm:block"></div>

          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date Range</span>
            <div className="flex items-center gap-2">
              <select 
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value as any)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-[11px] font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="ALL">All Time</option>
                <option value="THIS_MONTH">This Month</option>
                <option value="LAST_30_DAYS">Last 30 Days</option>
                <option value="LAST_QUARTER">Last Quarter</option>
                <option value="CUSTOM">Custom Range</option>
              </select>
              
              {dateFilter === 'CUSTOM' && (
                <div className="flex items-center gap-2 animate-fadeIn">
                  <input 
                    type="date" 
                    value={customRange.start}
                    onChange={(e) => setCustomRange({ ...customRange, start: e.target.value })}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-[11px] font-medium outline-none"
                  />
                  <span className="text-slate-300">-</span>
                  <input 
                    type="date" 
                    value={customRange.end}
                    onChange={(e) => setCustomRange({ ...customRange, end: e.target.value })}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-[11px] font-medium outline-none"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-indigo-600 p-4 rounded-2xl shadow-lg shadow-indigo-600/20 text-white flex flex-col justify-center">
          <span className="text-[10px] font-black text-indigo-200 uppercase tracking-widest">Filtered Total</span>
          <h3 className="text-xl font-black">₦{totalFilteredAmount.toLocaleString()}</h3>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50">
              <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                <th className="px-6 py-4">Reference</th>
                <th className="px-6 py-4">Client</th>
                <th className="px-6 py-4">PO Number</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Amount in Words</th>
                <th className="px-6 py-4 text-right">Total (₦)</th>
                <th className="px-6 py-4 no-print text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredItems.length > 0 ? filteredItems.map((item) => {
                const client = MOCK_CUSTOMERS.find(c => c.id === item.customerId);
                const isInvoice = item.type === 'INVOICE';
                return (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.type === 'INVOICE' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                          {item.type === 'INVOICE' ? <DollarSign size={14}/> : <FileText size={14}/>}
                        </div>
                        <div>
                          <span className="text-sm font-bold text-slate-900 block">{item.number}</span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase">{item.date}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-900">{client?.companyName || 'Unknown'}</p>
                      <p className="text-[10px] text-slate-400 font-medium tracking-tight truncate max-w-[120px]">{client?.name}</p>
                    </td>
                    <td className="px-6 py-4">
                      {isInvoice ? (
                        editingPoId === item.id ? (
                          <input 
                            type="text" 
                            defaultValue={item.poNumber} 
                            onBlur={(e) => updatePoNumber(item.id, e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && updatePoNumber(item.id, (e.target as HTMLInputElement).value)}
                            className="w-24 px-2 py-1 text-[11px] border border-indigo-300 rounded outline-none bg-indigo-50/30"
                            autoFocus
                          />
                        ) : (
                          <button 
                            onClick={() => setEditingPoId(item.id)}
                            className="text-[11px] font-bold text-slate-400 hover:text-indigo-600 flex items-center gap-1 transition-colors"
                          >
                            <Hash size={10} />
                            {item.poNumber || 'Add PO'}
                          </button>
                        )
                      ) : (
                        <span className="text-[10px] text-slate-300 italic">Quotation</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold tracking-wider ${
                        item.status === 'PAID' ? 'bg-green-100 text-green-700' : 
                        item.status === 'SENT' ? 'bg-indigo-100 text-indigo-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 max-w-[200px]">
                      <p className="text-[10px] font-bold text-slate-400 uppercase leading-tight italic line-clamp-2">
                        {numberToWords(item.amount)}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-right font-black text-slate-900 text-sm">
                      ₦{item.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right no-print">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {!isInvoice && (
                          <button 
                            onClick={() => handleConvertToInvoice(item)}
                            className="p-1.5 text-slate-400 hover:text-green-600 transition-colors"
                            title="Convert to Invoice"
                          >
                            <ArrowRightLeft size={16} />
                          </button>
                        )}
                        <button 
                          onClick={() => handlePrint(item)}
                          className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors"
                          title="Print Document"
                        >
                          <Printer size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center gap-2">
                      <CalendarRange size={32} className="opacity-20" />
                      <p className="text-sm font-bold">No documents found for this period.</p>
                      <button 
                        onClick={() => { setDateFilter('ALL'); setFilterType('ALL'); }}
                        className="text-xs font-bold text-indigo-600 hover:underline"
                      >
                        Reset all filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-2xl flex items-start gap-3 no-print">
        <Info className="text-indigo-400 shrink-0" size={18} />
        <p className="text-xs text-indigo-700 leading-relaxed">
          <strong>Accounting Note:</strong> The financial period analysis above respects document issuance dates. Invoices converted from quotations inherit the current system date but retain reference to the original client request.
        </p>
      </div>
    </div>
  );
};

export default BillingManager;
