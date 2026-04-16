import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Package, 
  ArrowUpRight, 
  Bell,
  Search,
  Plus
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

import { cn } from '@/src/lib/utils';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
  { name: 'Jul', value: 1100 },
];

export default function Hero() {
  return (
    <section className="relative pt-[70px] min-h-[768px] flex items-center bg-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-10 w-full relative z-10">
        <div className="grid lg:grid-cols-[420px_1fr] gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            {/* Trusted by 200+ Traders */}
            {/* <div className="inline-block bg-[#dbeafe] text-primary text-[12px] font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider w-fit">
              Trusted by 200+ Traders
            </div> */}
            <h1 className="text-[42px] font-extrabold text-[#0f172a] leading-[1.1] mb-4">
              Import-Export <br />
              Management <span className="text-primary">Simplified.</span>
            </h1>
            <p className="text-[17px] leading-relaxed text-text-sub mb-8">
              Say goodbye to messy Excel sheets. Manage shipments, payments, and global logistics in one unified platform designed for non-technical business owners.
            </p>
            <div className="flex gap-4 mb-10">
              <button className="btn-primary py-4 px-8 text-base">
                Get Started Now
              </button>
              <button className="btn-secondary py-4 px-8 text-base">
                Watch Video
              </button>
            </div>
            
            <div className="flex gap-8 pt-8 border-t border-border">
              <div>
                <div className="text-2xl font-extrabold text-text-main">70%</div>
                <div className="text-[12px] font-semibold text-text-sub">Less Manual Work</div>
              </div>
              <div className="border-l border-border pl-8">
                <div className="text-2xl font-extrabold text-text-main">100%</div>
                <div className="text-[12px] font-semibold text-text-sub">Shipment Visibility</div>
              </div>
            </div>
          </motion.div>

          {/* Right Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-surface rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-border overflow-hidden flex flex-col min-h-[500px]">
              {/* Fake Browser Header */}
              <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-white">
                <div className="flex items-center gap-3">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  </div>
                  <div className="ml-3 text-[12px] font-semibold text-text-sub">Business Dashboard v4.2</div>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-lg">
                  <div className="px-3 py-1 bg-white rounded-md shadow-sm text-[11px] font-bold text-text-main">Grid</div>
                  <div className="px-3 py-1 text-[11px] font-bold text-text-sub">List</div>
                </div>
              </div>

              <div className="flex flex-1">
                {/* Sidebar Mock */}
                <div className="w-[60px] border-r border-border bg-[#f1f5f9]" />
                
                {/* Content Area */}
                <div className="flex-1 p-6 bg-[#fafafa]">
                  {/* KPI Cards */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {[
                      { label: 'Total Sales', value: '$1,420,000', trend: '↑ 12.5%', color: 'text-emerald-500' },
                      { label: 'Active Shipments', value: '42 Units', trend: 'In Transit', color: 'text-primary' },
                      { label: 'Net Margin', value: '18.4%', trend: '↑ 2.1%', color: 'text-emerald-500' },
                    ].map((kpi, i) => (
                      <div key={i} className="bg-white p-4 rounded-xl border border-border">
                        <div className="text-[11px] font-bold text-text-sub uppercase tracking-wider mb-1">{kpi.label}</div>
                        <div className="text-xl font-bold text-[#0f172a] mb-1">{kpi.value}</div>
                        <div className={cn("text-[11px] font-bold", kpi.color)}>{kpi.trend}</div>
                      </div>
                    ))}
                  </div>

                  {/* Main Chart Area */}
                  <div className="bg-white rounded-xl border border-border p-5 mb-6">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="text-[13px] font-bold text-text-main">Revenue Performance</h3>
                      <span className="text-[11px] text-text-sub">Last 30 Days</span>
                    </div>
                    <div className="h-40 w-full flex items-end justify-between gap-3">
                      {[40, 60, 90, 50, 70, 45, 80, 55].map((h, i) => (
                        <div 
                          key={i} 
                          className={cn(
                            "w-full rounded-t-md transition-all duration-500",
                            i === 2 ? "bg-primary" : "bg-slate-200"
                          )}
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Recent Table */}
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="pb-2 text-[11px] font-bold text-text-sub uppercase tracking-wider">Entity</th>
                        <th className="pb-2 text-[11px] font-bold text-text-sub uppercase tracking-wider">Amount</th>
                        <th className="pb-2 text-[11px] font-bold text-text-sub uppercase tracking-wider">Status</th>
                        <th className="pb-2 text-[11px] font-bold text-text-sub uppercase tracking-wider">ETA</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {[
                        { name: 'Global Trading Corp', amount: '$12,500', status: 'Delivered', eta: 'Today', color: 'bg-emerald-50 text-emerald-600' },
                        { name: 'Euro Logistics Ltd', amount: '$8,200', status: 'In Transit', eta: '3 Days', color: 'bg-orange-50 text-orange-700' },
                        { name: 'Agro Imports Inc', amount: '$45,000', status: 'Pending', eta: '7 Days', color: 'bg-blue-50 text-blue-700' },
                      ].map((row, i) => (
                        <tr key={i}>
                          <td className="py-3 text-[13px] font-medium text-text-main">{row.name}</td>
                          <td className="py-3 text-[13px] font-bold text-text-main">{row.amount}</td>
                          <td className="py-3">
                            <span className={cn("px-2 py-1 rounded text-[10px] font-bold", row.color)}>
                              {row.status}
                            </span>
                          </td>
                          <td className="py-3 text-[13px] text-text-sub">{row.eta}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
