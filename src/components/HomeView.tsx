import React from 'react';
import { Sparkles, ArrowLeft, Star, CheckCircle, ShieldCheck, Cpu, GraduationCap, Users, Zap } from 'lucide-react';
import { MOCK_TOOLS, MOCK_COURSES } from '../data/mockData';

interface HomeViewProps {
  onNavigate: (view: 'home' | 'studio' | 'academy' | 'consulting' | 'pricing') => void;
  onAddToCart: (item: { id: string; title: string; price: number; type: 'course' | 'tool' | 'consulting' | 'subscription'; image?: string }) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onAddToCart }) => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 px-4 bg-gradient-to-b from-[#0F172A] to-slate-900 border-b border-white/10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-start">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/30 text-[#3B82F6] text-xs font-bold">
              <Sparkles className="w-4 h-4" />
              <span>پلتفرم جامع هوش مصنوعی و آموزش پیشرفته</span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight">
              آینده کسب‌وکار و مهارت‌های خود را با <span className="text-[#3B82F6]">Danix.ai</span> متحول کنید
            </h1>
            
            <p className="text-slate-300 text-lg leading-relaxed max-w-xl">
              سهراب و الناز، با ابزارهای قدرتمند هوش مصنوعی، دوره‌های تخصصی پرامپت‌نویسی و راهکارهای سفارشی اتوماسیون، به سرعت پیشرفت کنید.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => onNavigate?.('pricing')}
                className="px-8 py-4 bg-[#3B82F6] hover:bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/25 transition flex items-center gap-2"
              >
                <span>شروع مسیر پیشرفت</span>
                <ArrowLeft className="w-5 h-5" />
              </button>

              <button
                onClick={() => onNavigate?.('academy')}
                className="px-8 py-4 bg-slate-800/80 hover:bg-slate-800 text-white font-bold rounded-2xl border border-white/10 transition"
              >
                مشاهده دوره‌های آکادمی
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div>
                <div className="text-2xl font-black text-white" dir="ltr">۱,۲۰۰+</div>
                <div className="text-xs text-slate-300 mt-1">دانشجوی فعال</div>
              </div>
              <div>
                <div className="text-2xl font-black text-white" dir="ltr">۹۸٪</div>
                <div className="text-xs text-slate-300 mt-1">رضایت کاربران</div>
              </div>
              <div>
                <div className="text-2xl font-black text-white" dir="ltr">۲۴/۷</div>
                <div className="text-xs text-slate-300 mt-1">پشتیبانی تخصصی</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 opacity-30 blur-2xl"></div>
            <div className="relative bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl space-y-6">
              <img 
                src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg" 
                alt="آموزش و هوش مصنوعی" 
                className="w-full h-64 object-cover rounded-2xl shadow-inner border border-white/10"
              />
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full font-bold">پرفروش‌ترین دوره</span>
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>۴.۹ از ۵</span>
                  </div>
                </div>
                <h3 className="font-bold text-lg text-white">صفر تا صد پرامپت‌نویسی پیشرفته</h3>
                <p className="text-xs text-slate-300">آموزش کاربردی ساخت چت‌بات‌ها و تسلط بر مدل‌های زبانی بزرگ</p>
                <button
                  onClick={() => onAddToCart?.({ id: 'course-1', title: 'صفر تا صد پرامپت‌نویسی پیشرفته', price: 490000, type: 'course', image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg' })}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm transition"
                >
                  افزودن دوره به سبد خرید
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tools */}
      <section className="max-w-6xl mx-auto px-4 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#3B82F6] uppercase tracking-wider">ابزارهای هوش مصنوعی</span>
            <h2 className="text-2xl lg:text-3xl font-black text-white">راهکارهای هوشمند برای کسب‌وکار شما</h2>
          </div>
          <button
            onClick={() => onNavigate?.('studio')}
            className="text-sm font-bold text-[#3B82F6] hover:underline flex items-center gap-1.5 self-start"
          >
            <span>مشاهده همه ابزارها و استودیو</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {MOCK_TOOLS.map(tool => (
            <div key={tool.id} className="bg-slate-900 border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#3B82F6]/50 transition shadow-lg">
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img src={tool.image} alt={tool.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 right-3 bg-blue-600/90 text-white px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm">
                    {tool.badge}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <div className="text-xs text-slate-300 font-medium">{tool.categoryLabel}</div>
                  <h3 className="font-bold text-lg text-white">{tool.title}</h3>
                  <p className="text-sm text-slate-300 line-clamp-2">{tool.description}</p>
                </div>
              </div>
              <div className="p-6 pt-0 flex items-center justify-between border-t border-white/10 mt-4">
                <div className="font-bold text-[#3B82F6]" dir="ltr">
                  {(tool.price ?? 0).toLocaleString('fa-IR')} تومان
                </div>
                <button
                  onClick={() => onAddToCart?.({ id: tool.id, title: tool.title, price: tool.price, type: 'tool', image: tool.image })}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold transition"
                >
                  افزودن به سبد
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-6xl mx-auto px-4 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#3B82F6] uppercase tracking-wider">آکادمی تخصصی</span>
            <h2 className="text-2xl lg:text-3xl font-black text-white">مسیرهای یادگیری مهارتی</h2>
          </div>
          <button
            onClick={() => onNavigate?.('academy')}
            className="text-sm font-bold text-[#3B82F6] hover:underline flex items-center gap-1.5 self-start"
          >
            <span>ورود به آکادمی</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {MOCK_COURSES.map(course => (
            <div key={course.id} className="bg-slate-900 border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#3B82F6]/50 transition shadow-lg">
              <div>
                <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                <div className="p-6 space-y-3">
                  <span className="text-xs bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full font-bold">
                    {course.categoryLabel}
                  </span>
                  <h3 className="font-bold text-lg text-white">{course.title}</h3>
                  <p className="text-sm text-slate-300 line-clamp-2">{course.description}</p>
                </div>
              </div>
              <div className="p-6 pt-0 flex items-center justify-between border-t border-white/10 mt-4">
                <div className="font-bold text-[#3B82F6]" dir="ltr">
                  {(course.price ?? 0).toLocaleString('fa-IR')} تومان
                </div>
                <button
                  onClick={() => onAddToCart?.({ id: course.id, title: course.title, price: course.price, type: 'course', image: course.image })}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold transition"
                >
                  ثبت‌نام در دوره
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Danix */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="bg-slate-900 border border-white/10 rounded-3xl p-8 lg:p-12 space-y-10">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="text-2xl lg:text-3xl font-black text-white">چرا Danix.ai را انتخاب کنیم؟</h2>
            <p className="text-slate-300 text-sm">ترکیبی بی‌نظیر از تخصص فنی سهراب و مهارت‌های بازاریابی الناز برای موفقیت شما</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-3 text-start">
              <div className="w-12 h-12 bg-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center border border-blue-500/30">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white">تکنولوژی پیشرفته AI</h3>
              <p className="text-sm text-slate-300 leading-relaxed">استفاده از آخرین مدل‌های هوش مصنوعی و بهینه‌سازی شده برای زبان فارسی و نیازهای بازار ایران.</p>
            </div>

            <div className="space-y-3 text-start">
              <div className="w-12 h-12 bg-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center border border-blue-500/30">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white">آموزش کاربردی و صفر تا صد</h3>
              <p className="text-sm text-slate-300 leading-relaxed">دوره‌های تخصصی از سطح مبتدی تا پیشرفته با پروژه‌های واقعی و پشتیبانی کامل اساتید.</p>
            </div>

            <div className="space-y-3 text-start">
              <div className="w-12 h-12 bg-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center border border-blue-500/30">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white">مشاوره و پشتیبانی اختصاصی</h3>
              <p className="text-sm text-slate-300 leading-relaxed">مشاوره مستقیم با متخصصین ارشد هوش مصنوعی جهت استقرار سیستم‌های اتوماسیون سازمانی.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
