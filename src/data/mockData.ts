import React from 'react';

export const MOCK_TOOLS = [
  {
    id: 'tool-1',
    title: 'ربات هوشمند پاسخگویی تلگرام و اینستاگرام',
    category: 'automation',
    categoryLabel: 'اتوماسیون شبکه‌های اجتماعی',
    description: 'متصل به پایگاه دانش شما جهت پاسخگویی خودکار و دقیق به دایرکت‌ها و کامنت‌ها ۲۴ ساعته.',
    price: 3500000,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    rating: 4.9,
    badge: 'محبوب‌ترین',
    features: ['اتصال به اینستاگرام و تلگرام', 'پاسخ صوتی و متنی هوشمند', 'گزارش‌گیری پیشرفته']
  },
  {
    id: 'tool-2',
    title: 'تولیدکننده محتوای تخصصی سئو و بلاگ',
    category: 'marketing',
    categoryLabel: 'مارکتینگ و سئو',
    description: 'تولید مقالات بهینه‌شده برای موتورهای جستجو با لحن برند شما و تصاویر اختصاصی.',
    price: 1800000,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    rating: 4.8,
    badge: 'جدید',
    features: ['رعایت اصول سئو', 'انتحاب کلمات کلیدی هدفمند', 'سرعت بالای نگارش']
  },
  {
    id: 'tool-3',
    title: 'تحلیلگر هوشمند داده‌های فروش و مشتریان',
    category: 'analytics',
    categoryLabel: 'تحلیل داده و هوش تجاری',
    description: 'تبدیل فایل‌های اکسل و خروجی‌های حسابداری به نمودارها و پیش‌بینی‌های دقیق درآمدی.',
    price: 2900000,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    rating: 5.0,
    badge: 'پیشنهاد سهراب',
    features: ['داشبورد مدیریتی پویا', 'پیش‌بینی روند فروش', 'خروجی PDF و Excel']
  }
];

export const MOCK_COURSES = [
  {
    id: 'course-1',
    title: 'صفر تا صد پرامپت‌نویسی پیشرفته',
    instructor: 'سهراب مرادی',
    level: 'پیشرفته',
    duration: '۱۲ ساعت ویدیو',
    price: 490000,
    rating: 4.9,
    studentsCount: 840,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    description: 'تسلط کامل بر تکنیک‌های نوین پرامپت‌نویسی برای ChatGPT، Claude و مدل‌های متن‌باز.',
    category: 'prompt_engineering',
    categoryLabel: 'پرامپت‌نویسی',
    modules: ['مبانی مدل‌های زبانی', 'تکنیک‌های Chain of Thought', 'ساخت ایجنت‌های سفارشی']
  },
  {
    id: 'course-2',
    title: 'اتوماسیون بازاریابی با هوش مصنوعی',
    instructor: 'الناز کریمی',
    level: 'متوسط',
    duration: '۸ ساعت ویدیو',
    price: 650000,
    rating: 4.8,
    studentsCount: 520,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    description: 'افزایش فروش ۳ برابری با کمپین‌های خودکار هوش مصنوعی و قیف‌های فروش هوشمند.',
    category: 'marketing_automation',
    categoryLabel: 'اتوماسیون مارکتینگ',
    modules: ['طراحی قیف فروش AI', 'کمپین‌های ایمیلی و پیامکی', 'تحلیل نرخ تبدیل']
  },
  {
    id: 'course-3',
    title: 'ساخت چت‌بات‌های اختصاصی بدون کدنویسی',
    instructor: 'تیم فنی Danix',
    level: 'مبتدی تا پیشرفته',
    duration: '۱۰ ساعت ویدیو',
    price: 890000,
    rating: 4.9,
    studentsCount: 670,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    description: 'یادگیری اتصال اسناد شرکتی به پایگاه دانش ربات‌ها و راه‌اندازی دستیار هوشمند سازمانی.',
    category: 'chatbot_development',
    categoryLabel: 'توسعه چت‌بات',
    modules: ['پایه RAG و Vector DB', 'اتصال به تلگرام و وب‌سایت', 'مدیریت حافظه ربات']
  }
];
