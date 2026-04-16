import React from 'react';
import { motion } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MessageSquare, 
  Send,
  CheckCircle2
} from 'lucide-react';

export default function Contact() {
  return (
    <section id="pricing" className="py-24 bg-bg">
      <div className="max-w-7xl mx-auto px-10">
        <div className="bg-surface rounded-2xl border border-border shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Left: Info */}
            <div className="p-8 lg:p-16 bg-primary text-white">
              <h2 className="text-4xl font-extrabold mb-8 text-white">Ready to Transform Your Business?</h2>
              <p className="text-blue-100 text-lg mb-12">
                Book a free 15-minute demo with our experts and see how Operon ERP can scale your operations.
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-blue-200 text-xs font-bold uppercase tracking-widest">Call Us</div>
                    <div className="text-xl font-bold">+1 (555) 000-1234</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-blue-200 text-xs font-bold uppercase tracking-widest">Email Us</div>
                    <div className="text-xl font-bold">hello@operonerp.com</div>
                  </div>
                </div>
              </div>

              <div className="pt-12 border-t border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-blue-300" />
                  <span className="font-medium">Free 14-day trial</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-300" />
                  <span className="font-medium">No credit card required</span>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="p-8 lg:p-16">
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-main">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-bg border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-main">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 bg-bg border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-text-main">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@company.com"
                    className="w-full px-4 py-3 bg-bg border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-text-main">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us about your business..."
                    className="w-full px-4 py-3 bg-bg border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  />
                </div>
                <button className="w-full btn-primary py-4 text-lg">
                  Send Message
                  <Send className="w-5 h-5 ml-2 inline" />
                </button>
                
                <div className="flex items-center justify-center gap-4 pt-4">
                  <div className="h-px flex-1 bg-border" />
                  <span className="text-xs font-bold text-text-sub uppercase tracking-widest">Or</span>
                  <div className="h-px flex-1 bg-border" />
                </div>

                <button className="w-full bg-emerald-500 text-white py-4 rounded-lg font-bold text-lg hover:bg-emerald-600 transition-all shadow-sm flex items-center justify-center gap-2">
                  Chat on WhatsApp
                  <MessageSquare className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
