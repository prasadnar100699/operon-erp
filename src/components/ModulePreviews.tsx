import React from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  Users, 
  Package, 
  Truck, 
  BarChart3, 
  CreditCard,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function ModulePreviews() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl lg:text-5xl font-extrabold text-text-main mb-6">Powerful Modules, Zero Complexity</h2>
          <p className="text-lg text-text-sub max-w-2xl mx-auto">
            Every feature is designed to be intuitive. No complex training required. 
            Just log in and start managing your business.
          </p>
        </div>

        <div className="space-y-32">
          {/* Sales Module */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 rounded-xl bg-blue-50 flex items-center justify-center mb-8">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-text-main mb-6">Sales & Quotations</h3>
              <p className="text-lg text-text-sub mb-8">
                Generate professional quotations in seconds. Convert them to sales orders with a single click. 
                Track every customer interaction and never miss a follow-up.
              </p>
              <ul className="space-y-4 mb-10">
                {['Customizable PDF templates', 'Multi-currency support', 'Customer credit limits'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-text-main font-medium">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                Learn more about Sales <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-blue-50 rounded-3xl blur-3xl" />
              <div className="relative bg-bg border border-border rounded-2xl p-8 shadow-2xl">
                <div className="bg-white rounded-xl border border-border p-6 shadow-sm mb-6">
                  <div className="flex justify-between items-center mb-6">
                    <div className="font-bold text-text-main">New Quotation</div>
                    <div className="text-xs font-bold text-text-sub">#QT-2024-001</div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-10 w-full bg-bg border border-border rounded-lg flex items-center px-4 text-xs text-text-sub">Select Customer...</div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-10 w-full bg-bg border border-border rounded-lg flex items-center px-4 text-xs text-text-sub">Currency: USD</div>
                      <div className="h-10 w-full bg-bg border border-border rounded-lg flex items-center px-4 text-xs text-text-sub">Date: 24/10/2023</div>
                    </div>
                    <div className="pt-4 border-t border-border">
                      <div className="flex justify-between mb-2">
                        <div className="text-xs font-bold text-text-sub">Subtotal</div>
                        <div className="text-xs font-bold text-text-main">$12,000.00</div>
                      </div>
                      <div className="flex justify-between">
                        <div className="text-xs font-bold text-text-sub">Tax (5%)</div>
                        <div className="text-xs font-bold text-text-main">$600.00</div>
                      </div>
                      <div className="flex justify-between mt-4 pt-4 border-t border-border">
                        <div className="text-sm font-bold text-text-main">Total</div>
                        <div className="text-sm font-bold text-primary">$12,600.00</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button className="flex-1 btn-primary py-3">Save & Send</button>
                  <button className="flex-1 btn-secondary py-3">Preview PDF</button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Shipment Module */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 relative"
            >
              <div className="absolute -inset-4 bg-amber-100/50 rounded-[3rem] blur-3xl" />
              <div className="relative bg-slate-50 border border-slate-200 rounded-[2.5rem] p-8 shadow-2xl">
                <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-8">
                    <h4 className="font-bold text-slate-900 text-sm">Shipment Tracking</h4>
                    <span className="px-2 py-1 bg-amber-50 text-amber-600 text-[10px] font-bold rounded-full">IN TRANSIT</span>
                  </div>
                  <div className="relative pl-8 space-y-12">
                    <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-slate-100" />
                    {[
                      { status: 'Cargo Loaded', location: 'Port of Shanghai', date: 'Oct 12', active: true },
                      { status: 'Vessel Departed', location: 'East China Sea', date: 'Oct 14', active: true },
                      { status: 'In Transit', location: 'Indian Ocean', date: 'Oct 20', active: true },
                      { status: 'Arrival at Destination', location: 'Port of Dubai', date: 'Oct 28', active: false },
                    ].map((step, i) => (
                      <div key={i} className="relative">
                        <div className={cn(
                          "absolute -left-[27px] top-1 w-4 h-4 rounded-full border-4 border-white shadow-sm",
                          step.active ? 'bg-blue-600' : 'bg-slate-200'
                        )} />
                        <div className="flex justify-between items-start">
                          <div>
                            <div className={cn("text-xs font-bold", step.active ? 'text-slate-900' : 'text-slate-400')}>{step.status}</div>
                            <div className="text-[10px] text-slate-500">{step.location}</div>
                          </div>
                          <div className="text-[10px] font-bold text-slate-400">{step.date}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mb-8">
                <Truck className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Logistics & Shipments</h3>
              <p className="text-lg text-slate-600 mb-8">
                Track your cargo across the globe. Manage container details, BL numbers, and shipping documents in one centralized hub.
              </p>
              <ul className="space-y-4 mb-10">
                {['Container tracking integration', 'Automated ETA updates', 'Digital document vault'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-amber-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="flex items-center gap-2 text-amber-600 font-bold hover:gap-3 transition-all">
                Explore Logistics <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
