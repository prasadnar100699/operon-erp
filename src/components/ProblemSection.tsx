import React from 'react';
import { motion } from 'motion/react';
import { 
  FileX, 
  AlertCircle, 
  Truck, 
  Wallet,
  ArrowRight
} from 'lucide-react';

const problems = [
  {
    title: 'Scattered Data',
    desc: 'Information buried in Excel sheets, WhatsApp chats, and paper files.',
    icon: FileX,
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-100'
  },
  {
    title: 'No Payment Visibility',
    desc: 'Losing track of outstanding payments and supplier dues.',
    icon: Wallet,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-100'
  },
  {
    title: 'Manual Errors',
    desc: 'Typing mistakes in invoices and orders leading to costly disputes.',
    icon: AlertCircle,
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    border: 'border-rose-100'
  },
  {
    title: 'Shipment Confusion',
    desc: 'Uncertainty about cargo status and delivery timelines.',
    icon: Truck,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'border-orange-100'
  }
];

export default function ProblemSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-extrabold text-text-main mb-6"
          >
            Still Managing Your Business on <br />
            <span className="text-primary underline decoration-blue-100 underline-offset-8">Excel & WhatsApp?</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-sub"
          >
            Traditional methods are slow, error-prone, and hold your business back. 
            It's time for a modern upgrade.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl bg-bg border border-border group transition-all hover:shadow-xl hover:shadow-slate-100"
            >
              <div className={`${item.bg} ${item.border} w-14 h-14 rounded-xl flex items-center justify-center mb-6 border transition-transform group-hover:scale-110`}>
                <item.icon className={`${item.color} w-7 h-7`} />
              </div>
              <h3 className="text-xl font-bold text-text-main mb-3">{item.title}</h3>
              <p className="text-text-sub text-sm leading-relaxed mb-6">
                {item.desc}
              </p>
              <div className="flex items-center gap-2 text-primary font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                Fix this with Operon <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
