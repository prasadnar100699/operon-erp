import React, { useRef, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'motion/react';
import {
  LayoutDashboard,
  ShoppingCart,
  Truck,
  BarChart,
  CreditCard,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

interface Slide {
  title: string;
  desc: string;
  bullets: string[];
  icon: React.ElementType;
  image: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const SLIDES: Slide[] = [
  {
    title: 'Dashboard Overview',
    desc: 'Get a 360-degree view of your business performance in real-time.',
    bullets: ['Live KPI tracking', 'Interactive charts', 'Recent activity feed'],
    icon: LayoutDashboard,
    image: 'https://picsum.photos/seed/dashboard/1200/800',
  },
  {
    title: 'Sales Management',
    desc: 'Create quotations, manage orders, and generate invoices in seconds.',
    bullets: ['One-click quotations', 'Customer history', 'Automated tax calculation'],
    icon: ShoppingCart,
    image: 'https://picsum.photos/seed/sales/1200/800',
  },
  {
    title: 'Purchase Management',
    desc: 'Streamline your procurement process and manage supplier relationships.',
    bullets: ['Supplier price comparison', 'Purchase order tracking', 'Inventory updates'],
    icon: CreditCard,
    image: 'https://picsum.photos/seed/purchase/1200/800',
  },
  {
    title: 'Shipment Tracking',
    desc: 'Monitor every shipment from origin to destination with ease.',
    bullets: ['Container tracking', 'Document management', 'ETA notifications'],
    icon: Truck,
    image: 'https://picsum.photos/seed/shipment/1200/800',
  },
  {
    title: 'Finance & Reports',
    desc: 'Deep dive into your financial health with automated reporting.',
    bullets: ['Profit & Loss statements', 'Outstanding aging reports', 'Custom data exports'],
    icon: BarChart,
    image: 'https://picsum.photos/seed/finance/1200/800',
  },
];

// ─── Constants ───────────────────────────────────────────────────────────────

const TOTAL_SLIDES = SLIDES.length;

/**
 * Section height math — the tricky part:
 *
 * With offset ["start start", "end start"], scrollYProgress maps 0→1 over
 * the distance from "section top at viewport top" to "section bottom at viewport top".
 * That distance = sectionHeight - 100vh.
 *
 * We need:
 *   - Slide 0 visible at progress=0   (no translation)
 *   - Slide N-1 visible at progress=1 (translation = -(N-1)×100vw)
 *   - The last slide must stay pinned for a full viewport-height of scroll
 *     so the user can actually read it before the section exits.
 *
 * Formula:
 *   scrollable distance = sectionHeight - 100vh
 *   We want translation to cover (N-1) slides, but only over the first
 *   (N-1) slide-widths of scroll, leaving 1×100vh as a "rest" at the end.
 *
 *   → sectionHeight = (N - 1) × 100vh   [scroll to pan slides]
 *                   + 100vh              [sticky viewport itself]
 *                   + 100vh              [rest on last slide]
 *   → sectionHeight = (N + 1) × 100vh
 *
 * With this, scrollYProgress 0→1 covers (N)×100vh of scroll.
 * We map translation over [0, (N-1)/N] of that range, clamped,
 * so the last (N-1)/N→1 portion (= 1×100vh) keeps the last slide pinned.
 */
const SECTION_HEIGHT = `${(TOTAL_SLIDES + 1) * 100}vh`;

/**
 * The translation animation should complete at progress = (N-1)/N,
 * leaving the remaining 1/N of progress as dwell time on the last slide.
 */
const TRANSLATE_END_PROGRESS = (TOTAL_SLIDES - 1) / TOTAL_SLIDES;

// ─── Sub-components ──────────────────────────────────────────────────────────

interface ProgressBarProps {
  index: number;
  scrollYProgress: MotionValue<number>;
}

function ProgressBar({ index, scrollYProgress }: ProgressBarProps) {
  /**
   * The translation (and visible slide change) happens over [0, TRANSLATE_END_PROGRESS].
   * Divide that range evenly across all slides.
   * Slide i is "active" from (i/N × END) to ((i+1)/N × END).
   * The last bar completes at TRANSLATE_END_PROGRESS, stays full during dwell.
   */
  const step = TRANSLATE_END_PROGRESS / TOTAL_SLIDES;
  const start = index * step;
  const end = (index + 1) * step;

  const scaleX = useTransform(scrollYProgress, [start, end], [0, 1], { clamp: true });

  return (
    <div className="relative w-10 h-1 bg-white/20 rounded-full overflow-hidden">
      <motion.div
        style={{ scaleX, transformOrigin: 'left' }}
        className="absolute inset-0 bg-primary rounded-full"
      />
    </div>
  );
}

interface SlideCardProps {
  slide: Slide;
  index: number;
}

function SlideCard({ slide, index }: SlideCardProps) {
  const Icon = slide.icon;

  return (
    <div
      className="relative h-screen w-screen flex-shrink-0 flex items-center justify-center px-6 md:px-10"
      style={{ willChange: 'transform' }}
    >
      <div className="grid lg:grid-cols-[420px_1fr] gap-12 xl:gap-20 items-center max-w-7xl mx-auto w-full">

        {/* ── Text Content ── */}
        <div className="z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold mb-6"
          >
            <Icon className="w-4 h-4" />
            Step {index + 1} of {TOTAL_SLIDES}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white mb-5 leading-tight"
          >
            {slide.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.4, delay: 0.14 }}
            className="text-lg text-slate-400 mb-8 max-w-md leading-relaxed"
          >
            {slide.desc}
          </motion.p>

          <div className="space-y-3">
            {slide.bullets.map((bullet, i) => (
              <motion.div
                key={bullet}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                className="flex items-center gap-3 text-slate-300"
              >
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-medium text-sm md:text-base">{bullet}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── UI Illustration ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative group hidden md:block"
          style={{ willChange: 'transform' }}
        >
          {/* Glow */}
          <div className="absolute -inset-6 bg-primary/15 rounded-3xl blur-2xl group-hover:bg-primary/25 transition-colors duration-500 pointer-events-none" />

          {/* Card */}
          <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 lg:p-6 shadow-2xl overflow-hidden">
            <img
              src={slide.image}
              alt={slide.title}
              className="rounded-xl w-full h-auto shadow-lg opacity-75 group-hover:opacity-100 transition-opacity duration-500 object-cover"
              loading="lazy"
              referrerPolicy="no-referrer"
            />

            {/* Floating info card */}
            <div className="absolute bottom-10 left-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 shadow-2xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {index + 1}
                </div>
                <div>
                  <p className="text-white font-bold text-sm leading-none mb-1">{slide.title}</p>
                  <p className="text-white/50 text-[10px] uppercase tracking-widest font-semibold">Interactive Module</p>
                </div>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '72%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-primary rounded-full"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// ─── Mobile Carousel (vertical stack fallback) ───────────────────────────────

function MobileWalkthrough() {
  return (
    <section className="bg-[#0f172a] py-20 px-6 space-y-24 md:hidden">
      {SLIDES.map((slide, i) => (
        <SlideCard key={slide.title} slide={slide} index={i} />
      ))}
    </section>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function HorizontalWalkthrough() {
  const sectionRef = useRef<HTMLElement>(null);

  /**
   * FIX: offset ["start start", "end start"]
   *   - "start start" → animation begins the moment the top of the section
   *     aligns with the top of the viewport.
   *   - "end start"   → animation ends the moment the bottom of the section
   *     reaches the top of the viewport (i.e. just before it scrolls away).
   * This maps scrollYProgress 0→1 across the ENTIRE section scroll distance,
   * with no wasted blank scroll at the top or bottom.
   */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  /**
   * FIX: spring smoothing for buttery scroll feel.
   * Damping/stiffness tuned for 60fps tracking without rubber-banding.
   */
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  /**
   * Map translation only over [0, TRANSLATE_END_PROGRESS].
   * Past that point the value is clamped — the last slide stays locked
   * while the user scrolls through the dwell zone.
   */
  const translateX = useTransform(
    smoothProgress,
    [0, TRANSLATE_END_PROGRESS],
    ['0vw', `-${(TOTAL_SLIDES - 1) * 100}vw`],
    { clamp: true }
  );

  // Each slide occupies 1×100vh of scroll within the animation range.
  // The section has (N+1)×100vh total; the first N×100vh pan the slides.
  // scrollToSlide(i) → jump to the scroll position where slide i is centered.
  const scrollToSlide = useCallback((index: number) => {
    if (!sectionRef.current) return;
    const sectionTop = sectionRef.current.offsetTop;
    // Each slide step = sectionHeight / TOTAL_SLIDES scroll pixels
    // But we only want to cover the pan zone = N×100vh over N slides
    const vh = window.innerHeight;
    window.scrollTo({ top: sectionTop + index * vh, behavior: 'smooth' });
  }, []);

  const handlePrev = useCallback(() => {
    const progress = scrollYProgress.get();
    const currentIndex = Math.round(progress * (TOTAL_SLIDES - 1));
    scrollToSlide(Math.max(0, currentIndex - 1));
  }, [scrollYProgress, scrollToSlide]);

  const handleNext = useCallback(() => {
    const progress = scrollYProgress.get();
    const currentIndex = Math.round(progress * (TOTAL_SLIDES - 1));
    scrollToSlide(Math.min(TOTAL_SLIDES - 1, currentIndex + 1));
  }, [scrollYProgress, scrollToSlide]);

  return (
    <>
      {/* ── Desktop: Horizontal Scroll ── */}
      <section
        id="walkthrough"
        ref={sectionRef}
        style={{ height: SECTION_HEIGHT }}
        className="relative bg-[#0f172a] hidden md:block"
      >
        {/* Sticky viewport */}
        <div className="sticky top-0 h-screen overflow-hidden">

          {/* Subtle parallax background grid */}
          <motion.div
            style={{
              x: useTransform(smoothProgress, [0, 1], ['0%', '-3%']),
            }}
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(99,102,241,0.08)_0%,transparent_70%)] pointer-events-none"
            aria-hidden
          />

          {/* Horizontal slide strip */}
          <motion.div
            style={{
              x: translateX,
              width: `${TOTAL_SLIDES * 100}vw`,
              willChange: 'transform',
            }}
            className="flex h-full"
          >
            {SLIDES.map((slide, i) => (
              <SlideCard key={slide.title} slide={slide} index={i} />
            ))}
          </motion.div>

          {/* ── Navigation Arrows ── */}
          <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-50">
            <button
              onClick={handlePrev}
              className="pointer-events-auto w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary outline-none"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="pointer-events-auto w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary outline-none"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* ── Progress Indicator ── */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.title}
                onClick={() => scrollToSlide(i)}
                aria-label={`Go to slide ${i + 1}: ${slide.title}`}
                className="group relative flex flex-col items-center gap-1.5 focus:outline-none"
              >
                <div className="relative w-10 h-1 bg-white/20 rounded-full overflow-hidden group-hover:bg-white/30 transition-colors">
                  <ProgressBar index={i} scrollYProgress={scrollYProgress} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mobile: Vertical Stack ── */}
      <MobileWalkthrough />
    </>
  );
}