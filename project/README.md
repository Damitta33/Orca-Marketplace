# متجر أوركا | ORCA Marketplace

أوركا هو سوق إلكتروني فاخر (Multi-Vendor Marketplace) مستوحى من منصة Etsy، مخصص لدعم صغار الحرفيين وورش الأثاث اليدوي في مصر.

## نظرة عامة على المشروع (Project Overview)
يوفر "أوركا" منصة متكاملة تربط بين الحرفيين المهرة (Vendors) والعملاء الباحثين عن قطع خشبية فريدة وعالية الجودة. يتميز الموقع بتصميم "خلفية خشبية فاخرة" ويدعم اللغة العربية بشكل كامل (RTL).

## المميزات الرئيسية
- **لوحة تحكم التجار (Vendor Dashboard)**: إدارة كاملة للمنتجات، رفع صور وفيديوهات، وتخصيص هوية الورشة.
- **لوحة الإدارة الشاملة (Super Admin)**: مراقبة نشاط المنصة، توثيق اشتراكات فودافون كاش، وإدارة صلاحيات التجار.
- **الذكاء الاصطناعي (Genkit)**: مساعد ذكي لكتابة أوصاف تسويقية احترافية للمنتجات الخشبية.
- **تكامل واتساب**: زر "اطلب عبر واتساب" يفتح محادثة مباشرة مع التاجر برسالة معدة مسبقاً.
- **نظام تقييم ومفضلة**: إمكانية إضافة المنتجات للمفضلة وترك مراجعات من قبل العملاء.

## التقنيات المستخدمة (Tech Stack)
- **Framework**: Next.js 15 (App Router)
- **Frontend**: React 19, Tailwind CSS, Shadcn UI
- **Backend/Database**: Firebase Firestore (Spark Plan Friendly)
- **Authentication**: Firebase Auth
- **Generative AI**: Genkit (Gemini 1.5 Flash)
- **Icons**: Lucide React

## البدء في التشغيل (Local Development)

### 1. المتطلبات
- Node.js (إصدار 20 أو أحدث)
- npm

### 2. التثبيت
قم بتثبيت الحزم المطلوبة:
```bash
npm install
```

### 3. إعداد البيئة
تأكد من تحديث `src/firebase/config.ts` ببيانات مشروع Firebase الخاص بك.

### 4. التشغيل
ابدأ خادم التطوير:
```bash
npm run dev
```

## تعليمات النشر (Deployment Instructions)

### النشر على Vercel (Vercel Deployment)
1. قم برفع الكود إلى مستودع GitHub/GitLab.
2. اربط المستودع بـ Vercel.
3. سيقوم Vercel باكتشاف Next.js تلقائياً. 
4. **مهم**: أضف متغيرات البيئة (Environment Variables) الخاصة بـ Firebase و Genkit في إعدادات Vercel.

### النشر على Firebase Hosting
بما أن المشروع يستخدم Next.js App Router، يتطلب النشر على Firebase Hosting استخدام باقة **Blaze (Pay-as-you-go)** لدعم وظائف الـ SSR (Server-Side Rendering) عبر Cloud Functions. 
1. قم بتثبيت Firebase CLI: `npm install -g firebase-tools`
2. تسجيل الدخول: `firebase login`
3. تهيئة المشروع: `firebase init hosting`
4. النشر: `firebase deploy`

---
تم التطوير بواسطة Firebase Studio.