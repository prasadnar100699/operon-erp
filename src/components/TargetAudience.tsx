import React from 'react';
import { motion } from 'motion/react';
import { 
  Ship, 
  Store, 
  Factory, 
  Globe2,
  ArrowRight
} from 'lucide-react';

const audiences = [
  {
    title: 'Import-Export Companies',
    desc: 'Manage complex logistics, container tracking, and international payments effortlessly.',
    icon: Ship,
    color: 'text-blue-600',
    bg: 'bg-blue-50'
  },
  {
    title: 'Trading Businesses',
    desc: 'Streamline your buy-sell operations with real-time inventory and margin tracking.',
    icon: Store,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50'
  },
  {
    title: 'Manufacturing & Agro',
    desc: 'Control raw material procurement and finished goods sales in one system.',
    icon: Factory,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50'
  },
  {
    title: 'Global Distributors',
    desc: 'Scale your distribution network with multi-location warehouse management.',
    icon: Globe2,
    color: 'text-amber-600',
    bg: 'bg-amber-50'
  }
];

export default function TargetAudience() {
  return (
    <section id="solutions" className="py-24 bg-bg">
      <div className="max-w-7xl mx-auto px-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-extrabold text-text-main mb-6">Built for Your Industry</h2>
          <p className="text-lg text-text-sub max-w-2xl mx-auto">
            Operon ERP is tailored to meet the specific challenges of trading and logistics businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {audiences.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-surface border border-border hover:bg-white hover:shadow-xl transition-all group"
            >
              <div className={`${item.bg} w-16 h-16 rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                <item.icon className={`${item.color} w-8 h-8`} />
              </div>
              <h3 className="text-xl font-bold text-text-main mb-4">{item.title}</h3>
              <p className="text-text-sub text-sm leading-relaxed mb-8">{item.desc}</p>
              <button className="text-primary font-bold text-sm flex items-center gap-2">
                View Solution <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
