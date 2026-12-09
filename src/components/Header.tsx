import OrganizationServices from "./OrganizationServices";
import React, { useState, useEffect } from 'react';
import { ShoppingBag, Sparkles, GraduationCap, Wrench, Calendar, BookOpen, Menu, X, Building2 } from 'lucide-react';
import { CartItem } from '../types';
import { OrganizationRequestNotifications } from './OrganizationRequestPanel';
import userImage1 from '../assets/user-image-3629d495dd8945f5a2f61d9f293259f3-1';

interface HeaderProps {
  activeTab: 'home' | 'studio' | 'academy' | 'consulting' | 'pricing';
  setActiveTab: (tab: 'home' | 'studio' | 'academy' | 'consulting' | 'pricing') => void;
  cartItems: CartItem[];
  setIsCartOpen: (open: boolean) => void;
}

export function Header({ activeTab, setActiveTab, cartItems = [], setIsCartOpen }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-[#0F172A]/90 backdrop-blur-md border-b border-[#3B82F6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo & Brand */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab?.('home')}>
          <div className="w-12 h-12 rounded-2xl overflow-hidden bg-[#3B82F6] flex items-center justify-center text-white shadow-lg shadow-[#3B82F6]/30 relative">
            <img src={userImage1} alt="لوگوی برند" className="w-full h-full object-cover" />
            <Sparkles className="w-4 h-4 animate-pulse absolute bottom-1 right-1 text-white bg-blue-600/80 rounded-full p-0.5" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight text-[#F8FAFC]">
              نمایش در هدر، فوتر و لوگو با چیدمان RTL فارسی
            </span>
            <span className="text-xs text-[#3B82F6] font-medium">پلتفرم تخصصی آموزش و اتوماسیون هوشمند</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-[#3B82F6]/10 p-1.5 rounded-2xl border border-[#3B82F6]/20">
          <button
            onClick={() => setActiveTab?.('home')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'home'
                ? 'bg-[#3B82F6] text-white shadow-md'
                : 'text-[#F8FAFC]/80 hover:text-white hover:bg-white/5'
            }`}
          >
            صفحه اصلی
          </button>
          <button
            onClick={() => setActiveTab?.('academy')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'academy'
                ? 'bg-[#3B82F6] text-white shadow-md'
                : 'text-[#F8FAFC]/80 hover:text-white hover:bg-white/5'
            }`}
          >
            آکادمی آموزش
          </button>
          <button
            onClick={() => setActiveTab?.('studio')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'studio'
                ? 'bg-[#3B82F6] text-white shadow-md'
                : 'text-[#F8FAFC]/80 hover:text-white hover:bg-white/5'
            }`}
          >
            استودیوی ابزارها
          </button>
          <button
            onClick={() => setActiveTab?.('consulting')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'consulting'
                ? 'bg-[#3B82F6] text-white shadow-md'
                : 'text-[#F8FAFC]/80 hover:text-white hover:bg-white/5'
            }`}
          >
            مشاوره تخصصی
          </button>
          <button
            onClick={() => setActiveTab?.('pricing')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'pricing'
                ? 'bg-[#3B82F6] text-white shadow-md'
                : 'text-[#F8FAFC]/80 hover:text-white hover:bg-white/5'
            }`}
          >
            تعرفه‌ها
          </button>
        </nav>

        {/* Right Actions: Cart & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <OrganizationRequestNotifications />
          <button
            onClick={() => setIsCartOpen?.(true)}
            aria-label="سبد خرید"
            className="relative p-3 rounded-2xl bg-[#3B82F6]/20 border border-[#3B82F6]/30 text-[#F8FAFC] hover:bg-[#3B82F6]/30 transition flex items-center justify-center"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#3B82F6] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                {totalCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="منوی موبایل"
            className="md:hidden p-3 rounded-2xl bg-[#3B82F6]/20 text-[#F8FAFC]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F172A] border-b border-[#3B82F6]/30 px-4 py-6 space-y-3">
          <button
            onClick={() => { setActiveTab?.('home'); setMobileMenuOpen(false); }}
            className={`w-full text-right px-4 py-3 rounded-xl font-medium ${activeTab === 'home' ? 'bg-[#3B82F6] text-white' : 'text-[#F8FAFC]/80 hover:bg-white/5'}`}
          >
            صفحه اصلی
          </button>
          <button
            onClick={() => { setActiveTab?.('academy'); setMobileMenuOpen(false); }}
            className={`w-full text-right px-4 py-3 rounded-xl font-medium ${activeTab === 'academy' ? 'bg-[#3B82F6] text-white' : 'text-[#F8FAFC]/80 hover:bg-white/5'}`}
          >
            آکادمی آموزش
          </button>
          <button
            onClick={() => { setActiveTab?.('studio'); setMobileMenuOpen(false); }}
            className={`w-full text-right px-4 py-3 rounded-xl font-medium ${activeTab === 'studio' ? 'bg-[#3B82F6] text-white' : 'text-[#F8FAFC]/80 hover:bg-white/5'}`}
          >
            استودیوی ابزارها
          </button>
          <button
            onClick={() => { setActiveTab?.('consulting'); setMobileMenuOpen(false); }}
            className={`w-full text-right px-4 py-3 rounded-xl font-medium ${activeTab === 'consulting' ? 'bg-[#3B82F6] text-white' : 'text-[#F8FAFC]/80 hover:bg-white/5'}`}
          >
            مشاوره تخصصی
          </button>
          <button
            onClick={() => { setActiveTab?.('pricing'); setMobileMenuOpen(false); }}
            className={`w-full text-right px-4 py-3 rounded-xl font-medium ${activeTab === 'pricing' ? 'bg-[#3B82F6] text-white' : 'text-[#F8FAFC]/80 hover:bg-white/5'}`}
          >
            تعرفه‌ها
          </button>
        </div>
      )}
    <OrganizationServices />
</header>
  );
}
