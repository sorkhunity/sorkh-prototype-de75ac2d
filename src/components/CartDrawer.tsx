import React, { useEffect, useRef } from 'react';
import { ShoppingBag, X, Trash2, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  totalPrice: number;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items = [], onRemoveItem, totalPrice, onCheckout }) => {
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose?.();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      drawerRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-hidden" 
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید"
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        role="button"
        tabIndex={0}
        aria-label="بستن پس‌زمینه"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            onClose?.();
          }
        }}
      />

      <div className="absolute inset-y-0 start-0 max-w-full flex">
        <div 
          ref={drawerRef}
          tabIndex={-1}
          className="w-screen max-w-md bg-[#0F172A] border-e border-blue-900/40 text-slate-100 shadow-2xl flex flex-col focus:outline-none"
        >
          {/* Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">سبد خرید و سفارش‌ها</h3>
                <p className="text-xs text-slate-300">{items.length} آیتم انتخاب شده</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition"
              aria-label="بستن سبد خرید"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-20 space-y-4">
                <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto text-slate-400 border border-slate-800">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-white">سبد خرید شما خالی است</h4>
                  <p className="text-sm text-slate-300 max-w-xs mx-auto">
                    می‌توانید دوره‌های آموزشی، ابزارها یا خدمات مشاوره را به سبد خرید خود اضافه کنید.
                  </p>
                </div>
              </div>
            ) : (
              items.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-4 flex items-center justify-between gap-4 shadow-sm"
                >
                  <div className="flex items-center gap-3.5">
                    {item.image ? (
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-14 h-14 rounded-xl object-cover shrink-0 border border-slate-700/50" 
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center font-bold text-lg shrink-0 border border-blue-500/30">
                        AI
                      </div>
                    )}
                    <div>
                      <h4 className="text-sm font-bold text-white line-clamp-1">{item.title}</h4>
                      <span className="text-xs text-blue-400 font-medium">
                        {item.type === 'course' ? 'دوره آموزشی' : item.type === 'tool' ? 'ابزار هوش مصنوعی' : item.type === 'consulting' ? 'مشاوره اختصاصی' : 'اشتراک'}
                      </span>
                      <div className="text-sm font-bold text-slate-200 mt-1" dir="ltr">
                        {(item.price ?? 0).toLocaleString('fa-IR')} تومان
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => onRemoveItem?.(item.id)}
                    className="p-2 text-slate-300 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition"
                    title="حذف آیتم"
                    aria-label="حذف آیتم"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout */}
          {items.length > 0 && (
            <div className="p-6 border-t border-slate-800 bg-slate-900/50 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-300">مبلغ قابل پرداخت:</span>
                <span className="text-lg font-black text-white" dir="ltr">
                  {(totalPrice ?? 0).toLocaleString('fa-IR')} تومان
                </span>
              </div>

              <button 
                onClick={onCheckout}
                className="w-full bg-[#3B82F6] hover:bg-blue-600 active:scale-[0.99] text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-500/25 transition flex items-center justify-center gap-2"
              >
                <span>تکمیل خرید و پرداخت آنی</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>ضمانت بازگشت وجه تا ۷ روز در صورت عدم رضایت</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
