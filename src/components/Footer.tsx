import React from 'react';
import { Sparkles, Heart, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0F172A] border-t border-blue-900/40 text-slate-300 pt-16 pb-12" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-black text-white">
                Danix<span className="text-blue-400">.ai</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              اکوسیستم جامع خدمات هوش مصنوعی؛ شامل استودیوی راهکارهای سفارشی، آکادمی آموزشی تخصصی و مشاوره هوشمندسازی برای کسب‌وکارها و محتوانويسان.
            </p>
            <div className="flex items-center gap-2 text-xs text-blue-400 bg-blue-950/50 py-1.5 px-3 rounded-lg border border-blue-800/50 w-fit">
              <ShieldCheck className="w-4 h-4" />
              <span>دارای نماد اعتماد و پشتیبانی ۲۴ ساعته</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-base mb-4">بخش‌های اصلی</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#home" className="hover:text-blue-400 transition">صفحه اصلی پلتفرم</a></li>
              <li><a href="#studio" className="hover:text-blue-400 transition">استودیوی راهکارهای سفارشی</a></li>
              <li><a href="#academy" className="hover:text-blue-400 transition">آکادمی Danix (دوره‌ها)</a></li>
              <li><a href="#consulting" className="hover:text-blue-400 transition">رزرو مشاوره تخصصی ۱ به ۱</a></li>
              <li><a href="#pricing" className="hover:text-blue-400 transition">تعرفه‌ها و اشتراک ماهانه</a></li>
            </ul>
          </div>

          {/* Personas Dedicated */}
          <div>
            <h4 className="text-white font-bold text-base mb-4">مسیرهای پیشنهادی</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="bg-slate-800/50 p-2 rounded-lg border border-slate-700/50">
                <span className="text-white font-medium block">مسیریابی سهراب (مدیر مارکتینگ)</span>
                <span className="text-xs text-slate-400">کاهش هزینه تولید محتوا با ربات‌های پایتون</span>
              </li>
              <li className="bg-slate-800/50 p-2 rounded-lg border border-slate-700/50">
                <span className="text-white font-medium block">مسیریابی الناز (محتوانویس)</span>
                <span className="text-xs text-slate-400">یادگیری سریع پرامپت‌نویسی بدون سردرگمی</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-base mb-4">ارتباط با ما</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span>تهران، خیابان ولیعصر، برج فناوری Danix.ai</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span dir="ltr">۰۲۱-۸۸۷۷۶۶۵۵</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>support@danix.ai</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© ۱۴۰۳ Danix.ai. تمامی حقوق محفوظ است.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition">حریم خصوصی</a>
            <a href="#" className="hover:text-white transition">قوانین و مقررات</a>
            <a href="#" className="hover:text-white transition">گزارش باگ</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
