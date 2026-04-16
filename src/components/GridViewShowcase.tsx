import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutGrid, 
  List, 
  Search, 
  Filter, 
  MoreVertical,
  ArrowUpRight,
  Package,
  ShoppingCart,
  Truck,
  CreditCard
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const modules = [
  { id: 1, name: 'Sales Order #1024', client: 'Global Trading Co.', status: 'Pending', amount: '$12,400', date: '2023-10-24', icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-50' },
  { id: 2, name: 'Purchase Order #882', client: 'Steel Mills Ltd.', status: 'Approved', amount: '$45,000', date: '2023-10-23', icon: CreditCard, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { id: 3, name: 'Shipment #SH-99', client: 'Port of Singapore', status: 'In Transit', amount: '$2,100', date: '2023-10-22', icon: Truck, color: 'text-amber-600', bg: 'bg-amber-50' },
  { id: 4, name: 'Inventory Update', client: 'Main Warehouse', status: 'Completed', amount: '240 Units', date: '2023-10-21', icon: Package, color: 'text-indigo-600', bg: 'bg-indigo-50' },
];

export default function GridViewShowcase() {
  const [view, setView] = useState<'grid' | 'list'>('grid');

  return (
    <section className="py-24 bg-bg">
      <div className="max-w-7xl mx-auto px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-xl">
            <h2 className="text-3xl lg:text-5xl font-extrabold text-text-main mb-4">Built for How You Work</h2>
            <p className="text-lg text-text-sub">
              Switch between visual grid cards or high-density list views. 
              Operon adapts to your preferred workflow.
            </p>
          </div>

          <div className="flex bg-white p-1 rounded-lg border border-border shadow-sm">
            <button
              onClick={() => setView('grid')}
              className={cn(
                "flex items-center gap-2 px-6 py-2 rounded-md text-sm font-bold transition-all",
                view === 'grid' ? "bg-primary text-white shadow-sm" : "text-text-sub hover:text-text-main"
              )}
            >
              <LayoutGrid className="w-4 h-4" />
              Grid View
            </button>
            <button
              onClick={() => setView('list')}
              className={cn(
                "flex items-center gap-2 px-6 py-2 rounded-md text-sm font-bold transition-all",
                view === 'list' ? "bg-primary text-white shadow-sm" : "text-text-sub hover:text-text-main"
              )}
            >
              <List className="w-4 h-4" />
              List View
            </button>
          </div>
        </div>

        <div className="bg-surface rounded-2xl border border-border shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden">
          {/* Toolbar */}
          <div className="px-8 py-6 border-b border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-sub" />
              <input 
                type="text" 
                placeholder="Search orders, clients, or shipments..." 
                className="w-full pl-11 pr-4 py-3 bg-bg border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button className="btn-secondary">
                <Filter className="w-4 h-4 mr-2 inline" />
                Filters
              </button>
              <button className="btn-primary">
                Create New
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-8 min-h-[500px]">
            <AnimatePresence mode="wait">
              {view === 'grid' ? (
                <motion.div
                  key="grid"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                  {modules.map((item) => (
                    <motion.div
                      key={item.id}
                      layoutId={`item-${item.id}`}
                      className="group p-6 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all"
                    >
                      <div className="flex items-start justify-between mb-6">
                        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center border border-white shadow-sm", item.bg)}>
                          <item.icon className={cn("w-6 h-6", item.color)} />
                        </div>
                        <button className="p-2 text-slate-400 hover:text-slate-900">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="mb-4">
                        <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{item.name}</h3>
                        <p className="text-xs text-slate-500 font-medium">{item.client}</p>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                        <div>
                          <div className="text-xs text-slate-400 font-bold uppercase tracking-tighter">Amount</div>
                          <div className="text-sm font-bold text-slate-900">{item.amount}</div>
                        </div>
                        <div className={cn(
                          "px-2.5 py-1 rounded-full text-[10px] font-bold",
                          item.status === 'Approved' || item.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                        )}>
                          {item.status}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="list"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="overflow-x-auto"
                >
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="text-left border-b border-slate-100">
                        <th className="pb-4 font-bold text-xs text-slate-400 uppercase tracking-wider">Item Details</th>
                        <th className="pb-4 font-bold text-xs text-slate-400 uppercase tracking-wider">Client / Entity</th>
                        <th className="pb-4 font-bold text-xs text-slate-400 uppercase tracking-wider">Status</th>
                        <th className="pb-4 font-bold text-xs text-slate-400 uppercase tracking-wider">Date</th>
                        <th className="pb-4 font-bold text-xs text-slate-400 uppercase tracking-wider text-right">Amount</th>
                        <th className="pb-4"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {modules.map((item) => (
                        <motion.tr 
                          key={item.id} 
                          layoutId={`item-${item.id}`}
                          className="group hover:bg-slate-50/50 transition-colors"
                        >
                          <td className="py-5">
                            <div className="flex items-center gap-3">
                              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", item.bg)}>
                                <item.icon className={cn("w-5 h-5", item.color)} />
                              </div>
                              <span className="font-bold text-slate-900">{item.name}</span>
                            </div>
                          </td>
                          <td className="py-5 text-sm font-medium text-slate-600">{item.client}</td>
                          <td className="py-5">
                            <span className={cn(
                              "px-3 py-1 rounded-full text-[11px] font-bold",
                              item.status === 'Approved' || item.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                            )}>
                              {item.status}
                            </span>
                          </td>
                          <td className="py-5 text-sm text-slate-500 font-medium">{item.date}</td>
                          <td className="py-5 text-right font-bold text-slate-900">{item.amount}</td>
                          <td className="py-5 text-right">
                            <button className="p-2 text-slate-400 hover:text-slate-900">
                              <ArrowUpRight className="w-4 h-4" />
                            </button>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
