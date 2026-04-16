import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  ShieldCheck, 
  BarChart, 
  Clock,
  CheckCircle2
} from 'lucide-react';

const benefits = [
  {
    title: '70% Less Manual Work',
    desc: 'Automate repetitive tasks like data entry and document generation.',
    icon: Zap,
    color: 'text-yellow-600',
    bg: 'bg-yellow-50'
  },
  {
    title: 'Real-time Visibility',
    desc: 'Know exactly where your business stands at any given moment.',
    icon: BarChart,
    color: 'text-blue-600',
    bg: 'bg-blue-50'
  },
  {
    title: 'Faster Decisions',
    desc: 'Access critical data instantly to make informed business moves.',
    icon: Clock,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50'
  },
  {
    title: 'Better Control',
    desc: 'Secure your data and manage user permissions effectively.',
    icon: ShieldCheck,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50'
  }
];

export default function Benefits() {
  return (
    <section className="py-24 bg-[#0f172a] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl lg:text-5xl font-extrabold mb-8 text-white">Why Businesses Choose <br /><span className="text-primary">Operon ERP</span></h2>
            <p className="text-lg text-slate-400 mb-12">
              We don't just provide software; we provide a competitive advantage. 
              Our platform is built on years of industry expertise.
            </p>
            
            <div className="space-y-6">
              {[
                'Zero hidden costs, transparent pricing',
                'Cloud-based access from anywhere',
                'Dedicated 24/7 customer support',
                'Regular updates and new features'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-slate-300 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className={`${benefit.bg} w-12 h-12 rounded-xl flex items-center justify-center mb-6`}>
                  <benefit.icon className={`${benefit.color} w-6 h-6`} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{benefit.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
