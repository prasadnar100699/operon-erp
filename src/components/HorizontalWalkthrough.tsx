import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Truck, 
  BarChart, 
  CreditCard,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const slides = [
  {
    title: 'Dashboard Overview',
    desc: 'Get a 360-degree view of your business performance in real-time.',
    bullets: ['Live KPI tracking', 'Interactive charts', 'Recent activity feed'],
    icon: LayoutDashboard,
    image: 'https://picsum.photos/seed/dashboard/1200/800'
  },
  {
    title: 'Sales Management',
    desc: 'Create quotations, manage orders, and generate invoices in seconds.',
    bullets: ['One-click quotations', 'Customer history', 'Automated tax calculation'],
    icon: ShoppingCart,
    image: 'https://picsum.photos/seed/sales/1200/800'
  },
  {
    title: 'Purchase Management',
    desc: 'Streamline your procurement process and manage supplier relationships.',
    bullets: ['Supplier price comparison', 'Purchase order tracking', 'Inventory updates'],
    icon: CreditCard,
    image: 'https://picsum.photos/seed/purchase/1200/800'
  },
  {
    title: 'Shipment Tracking',
    desc: 'Monitor every shipment from origin to destination with ease.',
    bullets: ['Container tracking', 'Document management', 'ETA notifications'],
    icon: Truck,
    image: 'https://picsum.photos/seed/shipment/1200/800'
  },
  {
    title: 'Finance & Reports',
    desc: 'Deep dive into your financial health with automated reporting.',
    bullets: ['Profit & Loss statements', 'Outstanding aging reports', 'Custom data exports'],
    icon: BarChart,
    image: 'https://picsum.photos/seed/finance/1200/800'
  }
];

export default function HorizontalWalkthrough() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(
    scrollYProgress, 
    [0, 0.85], 
    ['0%', `-${(slides.length - 1) * 100}%`],
    { clamp: true }
  );

  return (
    <section id="walkthrough" ref={targetRef} className="relative h-[500vh] bg-[#0f172a]">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <motion.div style={{ x }} className="flex">
          {slides.map((slide, i) => (
            <div key={i} className="relative h-screen w-screen flex-shrink-0 flex items-center justify-center px-10">
              <div className="grid lg:grid-cols-[420px_1fr] gap-16 items-center max-w-7xl mx-auto w-full">
                {/* Text Content */}
                <div className="z-10">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold mb-6"
                  >
                    <slide.icon className="w-4 h-4" />
                    Step {i + 1} of {slides.length}
                  </motion.div>
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-4xl lg:text-6xl font-extrabold text-white mb-6"
                  >
                    {slide.title}
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-xl text-slate-400 mb-8 max-w-md"
                  >
                    {slide.desc}
                  </motion.p>
                  <div className="space-y-4">
                    {slide.bullets.map((bullet, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                        className="flex items-center gap-3 text-slate-300"
                      >
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                        <span className="font-medium">{bullet}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* UI Illustration */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7 }}
                  className="relative group"
                >
                  <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-3xl group-hover:bg-primary/30 transition-all" />
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 lg:p-8 overflow-hidden shadow-2xl">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="rounded-xl w-full h-auto shadow-lg opacity-80 group-hover:opacity-100 transition-opacity"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Glass Overlay Card */}
                    <div className="absolute bottom-12 left-12 right-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-2xl">
                      <div className="flex items-center gap-4 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-white font-bold">
                          {i + 1}
                        </div>
                        <div>
                          <div className="text-white font-bold text-sm">{slide.title}</div>
                          <div className="text-white/60 text-[10px] uppercase tracking-widest font-bold">Interactive Module</div>
                        </div>
                      </div>
                      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: '70%' }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-primary" 
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Progress Indicator */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-40 flex gap-3">
        {slides.map((_, i) => {
          const stepSize = 0.85 / slides.length;
          const start = i * stepSize;
          const end = (i + 1) * stepSize;

          return (
            <div key={i} className="relative w-12 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                style={{
                  scaleX: useTransform(
                    scrollYProgress,
                    [start, end],
                    [0, 1],
                    { clamp: true }
                  )
                }}
                className="absolute inset-0 bg-primary origin-left"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
