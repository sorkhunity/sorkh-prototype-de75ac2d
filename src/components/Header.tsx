import OrganizationServices from "./OrganizationServices";
import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Sparkles, BookOpen, Bot, Calendar, PhoneCall, ArrowRight, User } from 'lucide-react';
import { CartItem } from '../types';
import userPhoto_8945f5a2f61d9f293259f3_1 from "../assets/user-image-3629d495dd8945f5a2f61d9f293259f3-1";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartItems: CartItem[];
  setIsCartOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, cartItems = [], setIsCartOpen }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const navItems = [
    { id: 'home', label: 'صفحه اصلی', icon: Sparkles },
    { id: 'studio', label: 'استودیوی راهکارهای سفارشی', icon: Bot },
    { id: 'academy', label: 'آکادمی Danix', icon: BookOpen },
    { id: 'consulting', label: 'سیستم مشاوره', icon: Calendar },
    { id: 'pricing', label: 'قیمت‌گذاری و اشتراک', icon: ShoppingBag },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0F172A]/95 backdrop-blur-md border-b border-blue-900/40 text-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab?.('home')}>
            <img src={userPhoto_8945f5a2f61d9f293259f3_1} alt="Image" className="w-12 h-12 rounded-2xl shadow-lg shadow-blue-500/30 object-contain" />
            <div>
              <span className="text-2xl font-black tracking-tight text-white">
                Danix<span className="text-blue-400">.ai</span>
              </span>
              <p className="text-xs text-slate-400 font-medium">اکوسیستم هوشمند هوش مصنوعی</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab?.(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#3B82F6] text-white shadow-md shadow-blue-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Cart & Persona Quick Info */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen?.(true)}
              className="relative p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white transition border border-slate-700/60"
              aria-label="سبد خرید"
            >
              <ShoppingBag className="w-5 h-5 text-blue-400" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-blue-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-md">
                  {totalCartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-slate-800 text-slate-200 hover:text-white"
              aria-label="منوی موبایل"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F172A] border-b border-slate-800 px-4 pt-2 pb-6 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab?.(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    <OrganizationServices business={"ارائه خدمات هوش مصنوعی، طراحی و توسعه اب"} />
</header>
  );
};
