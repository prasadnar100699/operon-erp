import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  { 
    id: 'dashboard', 
    label: 'Real-time Dashboard', 
    title: 'Your Business at a Glance',
    desc: 'Monitor KPIs, sales trends, and inventory levels in one unified view.',
    image: 'https://picsum.photos/seed/erp-dashboard-ui/1600/900' 
  },
  { 
    id: 'inventory', 
    label: 'Smart Inventory', 
    title: 'Precise Stock Tracking',
    desc: 'Batch-wise tracking across multiple warehouses with automated reordering.',
    image: 'https://picsum.photos/seed/erp-stock-ui/1600/900' 
  },
  { 
    id: 'procurement', 
    label: 'Procurement', 
    title: 'Streamlined Purchasing',
    desc: 'Manage vendor quotes, purchase orders, and landed costs effortlessly.',
    image: 'https://picsum.photos/seed/erp-procurement-ui/1600/900' 
  },
  { 
    id: 'shipments', 
    label: 'Shipment Tracking', 
    title: 'Global Logistics',
    desc: 'Live container tracking with automated ETA updates and document alerts.',
    image: 'https://picsum.photos/seed/erp-shipment-ui/1600/900' 
  },
  { 
    id: 'finance', 
    label: 'Financials', 
    title: 'Seamless Accounting',
    desc: 'Automated P&L, Balance Sheet, and multi-currency tax compliance.',
    image: 'https://picsum.photos/seed/erp-finance-ui/1600/900' 
  },
];

export default function Screenshots() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95
    })
  };

  return (
    <section className="py-24 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-extrabold text-text-main mb-6">Experience the Dashboard</h2>
          <p className="text-lg text-text-sub max-w-2xl mx-auto">Get a glimpse of the powerful, intuitive interface that powers thousands of businesses.</p>
        </div>

        <div className="relative group">
          {/* Main Content Area */}
          <div className="grid lg:grid-cols-[1fr_320px] gap-8 items-center">
            {/* The Image Viewer */}
            <div className="relative aspect-[16/10] bg-bg rounded-2xl border border-border overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.4 },
                    scale: { duration: 0.4 }
                  }}
                  className="absolute inset-0"
                >
                  <img
                    src={slides[currentIndex].image}
                    alt={slides[currentIndex].title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 backdrop-blur shadow-lg flex items-center justify-center text-text-main hover:bg-primary hover:text-white transition-all opacity-0 group-hover:opacity-100 z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 backdrop-blur shadow-lg flex items-center justify-center text-text-main hover:bg-primary hover:text-white transition-all opacity-0 group-hover:opacity-100 z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Side Content / Info */}
            <div className="lg:h-full flex flex-col justify-center space-y-8">
              {slides.map((slide, i) => (
                <button
                  key={slide.id}
                  onClick={() => {
                    setDirection(i > currentIndex ? 1 : -1);
                    setCurrentIndex(i);
                  }}
                  className={cn(
                    "relative p-6 rounded-xl border transition-all text-left group/btn",
                    currentIndex === i 
                      ? "bg-primary border-primary shadow-lg shadow-blue-100" 
                      : "bg-white border-border hover:border-blue-200"
                  )}
                >
                  <div className={cn(
                    "text-[10px] font-bold uppercase tracking-widest mb-1",
                    currentIndex === i ? "text-blue-100" : "text-text-sub group-hover/btn:text-primary"
                  )}>
                    {slide.label}
                  </div>
                  <h3 className={cn(
                    "font-bold text-lg mb-2 leading-tight",
                    currentIndex === i ? "text-white" : "text-text-main"
                  )}>
                    {slide.title}
                  </h3>
                  {currentIndex === i && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="text-sm text-blue-50 leading-relaxed"
                    >
                      {slide.desc}
                    </motion.p>
                  )}
                  
                  {/* Active Indicator Bar */}
                  {currentIndex === i && (
                    <motion.div 
                      layoutId="active-bar"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-full opacity-50"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-12">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > currentIndex ? 1 : -1);
                  setCurrentIndex(i);
                }}
                className={cn(
                  "w-12 h-1.5 rounded-full transition-all",
                  currentIndex === i ? "bg-primary" : "bg-border hover:bg-blue-200"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
