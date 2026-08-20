import React, { useState } from 'react';
import { 
  BookOpen, 
  Mail, 
  Send, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Headphones, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';
import { useBooks } from '../../context/BookContext';
import { useToast } from '../../context/ToastContext';

export const Footer = ({ onNavigate }) => {
  const { categories, setSelectedCategory } = useBooks();
  const { addToast } = useToast();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      addToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubscribed(true);
    addToast('Thank you for subscribing to BookVerse!', 'success');
    setEmail('');
  };

  const handleCategoryClick = (slug) => {
    setSelectedCategory(slug);
    onNavigate('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1F2937] text-slate-300 pt-16 pb-12 border-t border-slate-700 text-left">
      
      {/* Top Value Propositions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-slate-700">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-800/60 border border-slate-700">
            <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/20 text-[#F59E0B] flex items-center justify-center flex-shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Free Delivery</h4>
              <p className="text-[11px] text-slate-400">On all orders over $40</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-800/60 border border-slate-700">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">100% Authentic</h4>
              <p className="text-[11px] text-slate-400">Directly from publishers</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-800/60 border border-slate-700">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">30-Day Returns</h4>
              <p className="text-[11px] text-slate-400">Hassle-free guarantee</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-800/60 border border-slate-700">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center flex-shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">24/7 Reader Support</h4>
              <p className="text-[11px] text-slate-400">Expert book assistance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#F59E0B] text-[#111827] flex items-center justify-center font-bold">
                <BookOpen className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-xl font-serif font-bold text-white">
                Book<span className="text-[#F59E0B]">Verse</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Find your next great read across science, technology, business, self development, and classical literature.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Categories
            </h5>
            <ul className="space-y-2 text-xs">
              {categories.slice(0, 5).map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => handleCategoryClick(cat.slug)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => onNavigate('categories')}
                  className="text-[#F59E0B] font-semibold hover:underline"
                >
                  View All Categories →
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Navigation */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Quick Links
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('home')} className="text-slate-400 hover:text-white">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('catalog')} className="text-slate-400 hover:text-white">
                  Book Catalog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('cart')} className="text-slate-400 hover:text-white">
                  Shopping Cart
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('profile', 'orders')} className="text-slate-400 hover:text-white">
                  Order Tracking
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Customer Care
            </h5>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>📍 100 Madison Ave, New York, NY</li>
              <li>📞 +1 (800) 555-READ</li>
              <li>✉️ support@bookverse.com</li>
              <li className="pt-2">
                <span className="text-[11px] font-semibold text-slate-300">Accepted Payment Methods:</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {['UPI', 'Visa', 'Mastercard', 'Cash on Delivery'].map(b => (
                    <span key={b} className="px-2 py-0.5 bg-slate-800 border border-slate-700 text-[10px] text-slate-300 rounded font-medium">
                      {b}
                    </span>
                  ))}
                </div>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-slate-700/60 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© 2026 BookVerse Inc. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>

    </footer>
  );
};
