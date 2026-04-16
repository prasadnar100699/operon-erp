import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { 
  UserPlus, 
  FileText, 
  ShoppingCart, 
  Truck, 
  CreditCard,
  ArrowRight
} from 'lucide-react';

const steps = [
  { name: 'Lead', icon: UserPlus, color: 'bg-blue-500' },
  { name: 'Quotation', icon: FileText, color: 'bg-indigo-500' },
  { name: 'Order', icon: ShoppingCart, color: 'bg-violet-500' },
  { name: 'Shipment', icon: Truck, color: 'bg-amber-500' },
  { name: 'Payment', icon: CreditCard, color: 'bg-emerald-500' },
];

export default function Workflow() {
  return (
    <section className="py-24 bg-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-extrabold text-text-main mb-6">From Lead to Payment</h2>
          <p className="text-lg text-text-sub">A seamless flow for your entire business operation.</p>
        </div>

        <div className="workflow-strip grid grid-cols-5 gap-[2px] bg-border rounded-xl overflow-hidden border border-border shadow-sm h-[100px]">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "flex flex-col items-center justify-center p-4 text-center transition-colors",
                i === 2 ? "bg-[#eff6ff] border-b-[3px] border-primary" : "bg-white"
              )}
            >
              <div className="text-2xl mb-1 opacity-70">
                {i === 0 && '📝'}
                {i === 1 && '📊'}
                {i === 2 && '🛒'}
                {i === 3 && '🚢'}
                {i === 4 && '💰'}
              </div>
              <span className={cn(
                "text-[11px] font-bold uppercase tracking-wider",
                i === 2 ? "text-primary" : "text-text-sub"
              )}>
                {step.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
