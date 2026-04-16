import React from 'react';
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Mail, 
  Phone, 
  MapPin 
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-extrabold text-xl">O</div>
              <span className="text-2xl font-extrabold text-text-main tracking-tight">Operon ERP</span>
            </div>
            <p className="text-text-sub mb-8 max-w-xs leading-relaxed">
              The next-generation ERP platform for modern trading and distribution businesses. 
              Simplify operations, scale faster.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-lg bg-bg border border-border flex items-center justify-center text-text-sub hover:text-primary hover:border-primary transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-text-main mb-6">Product</h4>
            <ul className="space-y-4">
              {['Features', 'Modules', 'Pricing', 'Walkthrough'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-text-sub hover:text-primary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-text-main mb-6">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Careers', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-text-sub hover:text-primary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-text-main mb-6">Legal</h4>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-text-sub hover:text-primary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-text-sub text-sm">
            © {new Date().getFullYear()} Operon ERP. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-text-sub text-sm">
              English (US)
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
