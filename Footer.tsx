import React from 'react';
import { ShieldCheck, Truck, RefreshCw, Headphones, CreditCard, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2e2e2e] text-gray-300 mt-16 pt-12">
      {/* Visual Customer Protections / Guarantees */}
      <div className="max-w-7xl mx-auto px-6 pb-10 border-b border-gray-700 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-[#F57224] shrink-0">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm">Super Fast Shipping</h4>
            <p className="text-xs text-gray-400 mt-1">Countrywide home delivery through paperfly, pathao, and redx.</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-[#F57224] shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm">Safe Manual Escrow</h4>
            <p className="text-xs text-gray-400 mt-1">Your payment is manual and verified individually by admins before shipment.</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-[#F57224] shrink-0">
            <RefreshCw className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm">7 Days Easy Return</h4>
            <p className="text-xs text-gray-400 mt-1">Hassle-free product return and exchange if defective or mismatches description.</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-[#F57224] shrink-0">
            <Headphones className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm">Dedicated Help Desk</h4>
            <p className="text-xs text-gray-400 mt-1">Have issues? Live chat or dial our customer support hotlines.</p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 text-sm">
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2">
            <div className="bg-[#F57224] text-white px-2 py-1.5 rounded font-black tracking-tight text-md">
              SD
            </div>
            <span className="font-extrabold text-xl text-white tracking-tight">
              SERA DEAL
            </span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            SERA DEAL is the premier destination for top-selling electronics, elegant traditional clothing, premium groceries, and healthcare essentials in Bangladesh. Inspiring smart shopping with hand-verified security and authentic deliveries.
          </p>
          <div className="flex items-center gap-3">
            <div className="bg-[#f5722420] text-[#F57224] hover:bg-[#F57224] hover:text-white transition-colors p-2 rounded-full cursor-pointer">
              <Award className="w-4 h-4" />
            </div>
            <div className="text-xs font-mono text-gray-400">
              Verified Marketplace Standard
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          <h5 className="font-bold text-white mb-4 uppercase tracking-wider text-xs">Customer Service</h5>
          <ul className="space-y-2.5 text-xs text-gray-400">
            <li><a href="#" className="hover:text-[#F57224] transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-[#F57224] transition-colors">How to Buy on SERA DEAL</a></li>
            <li><a href="#" className="hover:text-[#F57224] transition-colors">bKash/Nagad Payment Support</a></li>
            <li><a href="#" className="hover:text-[#F57224] transition-colors">Return & Refund Policy</a></li>
            <li><a href="#" className="hover:text-[#F57224] transition-colors">Contact Us - Hotline</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h5 className="font-bold text-white mb-4 uppercase tracking-wider text-xs">Shop Categories</h5>
          <ul className="space-y-2.5 text-xs text-gray-400">
            <li><a href="#" className="hover:text-[#F57224] transition-colors">Smartphones & Tech</a></li>
            <li><a href="#" className="hover:text-[#F57224] transition-colors">Bengali Traditional Wear</a></li>
            <li><a href="#" className="hover:text-[#F57224] transition-colors">Kitchen & Dining Gadgets</a></li>
            <li><a href="#" className="hover:text-[#F57224] transition-colors">Cosmetics & Oils</a></li>
            <li><a href="#" className="hover:text-[#F57224] transition-colors">Daily Groceries Essentials</a></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h5 className="font-bold text-white mb-4 uppercase tracking-wider text-xs">Payment Partners</h5>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[#e2136e] text-white px-2.5 py-1 rounded text-[11px] font-bold">bKash</span>
            <span className="bg-[#f37021] text-white px-2.5 py-1 rounded text-[11px] font-bold">Nagad</span>
            <span className="bg-[#8c238c] text-white px-2.5 py-1 rounded text-[11px] font-bold">Rocket</span>
            <span className="bg-[#243589] text-white px-2.5 py-1 rounded text-[11px] font-bold">Visa/Mastercard</span>
          </div>
          <p className="text-[11px] text-gray-400">
            Make payment directly via mobile banking platforms, submit your Sender Number & TxID, and get automated orders verified and approved rapidly.
          </p>
        </div>
      </div>

      {/* Official Footnote / Copyright */}
      <div className="bg-[#1e1e1e] py-6 px-6 border-t border-gray-800 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 <strong>Multinational Online Shop</strong> Ltd. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Statement</a>
            <span>•</span>
            <a href="#" className="hover:underline">Consumer Security Act</a>
            <span>•</span>
            <a href="#" className="hover:underline">SERA DEAL Merchant Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
