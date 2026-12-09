import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomeView } from './components/HomeView';
import { CartItem } from './types';
import { MOCK_TOOLS, MOCK_COURSES } from './data/mockData';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'studio' | 'academy' | 'consulting' | 'pricing'>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'course-1',
      title: 'صفر تا صد پرامپت‌نویسی پیشرفته',
      type: 'course',
      price: 490000,
      quantity: 1,
      image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg'
    }
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAddToCart = (item: { id: string; title: string; price: number; type: 'course' | 'tool' | 'consulting' | 'subscription'; image?: string }) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    showToast(`«${item.title}» با موفقیت به سبد خرید اضافه شد.`);
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(i => i.id !== id));
    showToast('آیتم از سبد خرید حذف شد.');
  };

  const totalCartPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0F172A] text-[#F8FAFC] flex flex-col font-sans" dir="rtl">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 bg-[#3B82F6] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce">
          <span className="text-lg">✨</span>
          <span className="font-medium text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <Header
        activeTab={currentView}
        setActiveTab={setCurrentView}
        cartItems={cartItems}
        setIsCartOpen={setIsCartOpen}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            onNavigate={setCurrentView}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentView === 'studio' && (
          <div className="py-20 px-4 max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-3xl font-bold">استودیوی راهکارهای سفارشی Danix.ai</h1>
            <p className="text-[#F8FAFC]/70 max-w-xl mx-auto">
              سفارش ربات‌ها و چت‌بات‌های اختصاصی با اتصال به پایگاه دانش شما و بالاترین دقت.
            </p>
            <div className="p-8 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-3xl">
              <p className="text-[#3B82F6] font-semibold mb-2">استودیو در حال بارگذاری کامل...</p>
              <button
                onClick={() => setCurrentView('pricing')}
                className="px-6 py-3 bg-[#3B82F6] text-white font-medium rounded-xl hover:bg-blue-600 transition"
              >
                مشاهده تعرفه و پروژه‌های سفارشی
              </button>
            </div>
          </div>
        )}

        {currentView === 'academy' && (
          <div className="py-20 px-4 max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <h1 className="text-3xl font-bold">آکادمی هوش مصنوعی Danix.ai</h1>
              <p className="text-[#F8FAFC]/70">دوره‌های تخصصی پرامپت‌نویسی و مارکتینگ برای سهراب و الناز</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {MOCK_COURSES.map(course => (
                <div key={course.id} className="bg-[#0F172A] border border-white/10 rounded-2xl overflow-hidden flex flex-col">
                  <img src={course.image} alt={course.title} className="h-48 w-full object-cover" />
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-xs bg-[#3B82F6]/20 text-[#0F172A] px-3 py-1 rounded-full font-medium">{course.category}</span>
                      <h3 className="font-bold text-lg mt-3">{course.title}</h3>
                      <p className="text-sm text-[#F8FAFC]/70 mt-2">{course.description}</p>
                    </div>
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <span className="font-bold text-[#3B82F6]">{(course.price ?? 0).toLocaleString('fa-IR')} تومان</span>
                      <button
                        onClick={() => handleAddToCart({ id: course.id, title: course.title, price: course.price, type: 'course', image: course.image })}
                        className="px-4 py-2 bg-[#3B82F6] text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition"
                      >
                        افزودن به سبد
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentView === 'consulting' && (
          <div className="py-20 px-4 max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-3xl font-bold">سیستم مشاوره تخصصی هوشمندسازی</h1>
            <p className="text-[#F8FAFC]/70">رزرو وقت ۱ به ۱ با متخصصین ارشد هوش مصنوعی و اتوماسیون</p>
            <div className="p-8 bg-[#0F172A] border border-white/10 rounded-3xl">
              <p className="text-lg font-medium mb-4">هزینه مشاوره ساعتی: ۱,۰۰۰,۰۰۰ تومان</p>
              <button
                onClick={() => handleAddToCart({ id: 'consulting-1', title: 'مشاوره تخصصی هوش مصنوعی (۱ ساعت)', price: 1000000, type: 'consulting' })}
                className="px-6 py-3 bg-[#3B82F6] text-white font-medium rounded-xl hover:bg-blue-600 transition"
              >
                رزرو و پرداخت تست مشاوره
              </button>
            </div>
          </div>
        )}

        {currentView === 'pricing' && (
          <div className="py-20 px-4 max-w-5xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <h1 className="text-3xl font-bold">تعرفه‌ها و پلن‌های اشتراک Danix.ai</h1>
              <p className="text-[#F8FAFC]/70">سرمایه‌گذاری هوشمند برای رشد کسب‌وکار و مهارت‌های شما</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-[#0F172A] border border-white/10 rounded-2xl p-6 space-y-6 flex flex-col justify-between">
                <div>
                  <span className="text-xs bg-[#3B82F6]/20 text-[#0F172A] px-3 py-1 rounded-full font-medium">مخصوص الناز</span>
                  <h3 className="text-xl font-bold mt-4">اشتراک ماهانه آکادمی</h3>
                  <p className="text-sm text-[#F8FAFC]/70 mt-2">دسترسی کامل به تمام دوره‌ها و کتابخانه پرامپت‌ها</p>
                  <div className="my-6 text-3xl font-extrabold text-[#3B82F6]">۴۹۰,۰۰۰ <span className="text-sm font-normal text-[#F8FAFC]/70">تومان / ماه</span></div>
                </div>
                <button
                  onClick={() => handleAddToCart({ id: 'sub-monthly', title: 'اشتراک ماهانه آکادمی Danix', price: 490000, type: 'subscription' })}
                  className="w-full py-3 bg-[#3B82F6] text-white rounded-xl font-medium hover:bg-blue-600 transition"
                >
                  خرید اشتراک ماهانه
                </button>
              </div>

              <div className="bg-[#0F172A] border-2 border-[#3B82F6] rounded-2xl p-6 space-y-6 flex flex-col justify-between relative shadow-xl">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#3B82F6] text-white px-3 py-0.5 rounded-full text-xs font-bold">
                  پیشنهاد ویژه سهراب
                </div>
                <div>
                  <span className="text-xs bg-[#3B82F6]/20 text-[#0F172A] px-3 py-1 rounded-full font-medium">مارکتینگ حرفه‌ای</span>
                  <h3 className="text-xl font-bold mt-4">پروژه‌های سفارشی اتوماسیون</h3>
                  <p className="text-sm text-[#F8FAFC]/70 mt-2">طراحی و پیاده‌سازی ربات‌های اختصاصی مارکتینگ و سئو</p>
                  <div className="my-6 text-3xl font-extrabold text-[#3B82F6]">از ۵,۰۰۰,۰۰۰ <span className="text-sm font-normal text-[#F8FAFC]/70">تومان</span></div>
                </div>
                <button
                  onClick={() => handleAddToCart({ id: 'proj-custom', title: 'پروژه سفارشی اتوماسیون مارکتینگ', price: 5000000, type: 'tool' })}
                  className="w-full py-3 bg-[#3B82F6] text-white rounded-xl font-medium hover:bg-blue-600 transition"
                >
                  ثبت سفارش پروژه
                </button>
              </div>

              <div className="bg-[#0F172A] border border-white/10 rounded-2xl p-6 space-y-6 flex flex-col justify-between">
                <div>
                  <span className="text-xs bg-[#3B82F6]/20 text-[#0F172A] px-3 py-1 rounded-full font-medium">مشاوره ۱ به ۱</span>
                  <h3 className="text-xl font-bold mt-4">مشاوره تخصصی هوشمندسازی</h3>
                  <p className="text-sm text-[#F8FAFC]/70 mt-2">جلسه اختصاصی با متخصصین ارشد هوش مصنوعی</p>
                  <div className="my-6 text-3xl font-extrabold text-[#3B82F6]">۱,۰۰۰,۰۰۰ <span className="text-sm font-normal text-[#F8FAFC]/70">تومان / ساعت</span></div>
                </div>
                <button
                  onClick={() => handleAddToCart({ id: 'consulting-1', title: 'مشاوره تخصصی هوش مصنوعی (۱ ساعت)', price: 1000000, type: 'consulting' })}
                  className="w-full py-3 bg-[#3B82F6] text-white rounded-xl font-medium hover:bg-blue-600 transition"
                >
                  رزرو مشاوره ساعتی
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveFromCart}
        totalPrice={totalCartPrice}
        onCheckout={() => {
          setIsCartOpen(false);
          showToast('پرداخت با موفقیت انجام شد! سفارش شما ثبت گردید.');
          setCartItems([]);
        }}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
