# منظومة السيادة الإدارية - دليل النشر والتشغيل
## Official Letter System - Deployment Guide

---

## 📋 نظرة عامة | Overview

هذا المشروع عبارة عن نظام متقدم لإنشاء وإدارة الخطابات الرسمية باستخدام تقنيات حديثة:

**This is an advanced system for creating and managing official letters using modern technologies:**

- **React 19** - واجهة مستخدم تفاعلية
- **Vite** - بناء سريع وفعال
- **Tailwind CSS 4** - تصميم احترافي
- **TypeScript** - كود آمن وموثوق

---

## 🚀 البدء السريع | Quick Start

### المتطلبات | Requirements

```bash
Node.js >= 18.0.0
npm أو pnpm أو yarn
```

### التثبيت والتشغيل المحلي | Local Installation

```bash
# 1. استخراج المشروع
unzip official-letter-system.zip
cd official-letter-system

# 2. تثبيت المكتبات
pnpm install
# أو
npm install

# 3. تشغيل خادم التطوير
pnpm dev
# أو
npm run dev

# سيفتح المشروع على: http://localhost:3000
```

---

## 📦 البناء للإنتاج | Production Build

```bash
# بناء المشروع
pnpm build
# أو
npm run build

# اختبار البناء محلياً
pnpm preview
# أو
npm run preview
```

---

## 🌐 النشر على منصات الاستضافة | Deployment Platforms

### 1️⃣ **Netlify** (الأسهل والأسرع)

#### الطريقة الأولى: عبر الواجهة الرسومية

1. اذهب إلى [netlify.com](https://netlify.com) وسجل دخول
2. اختر **"Add new site"** → **"Import an existing project"**
3. اختر GitHub/GitLab/Bitbucket (بعد رفع المشروع)
4. اختر الفرع الرئيسي (main/master)
5. في **Build settings**:
   - Build command: `pnpm build` أو `npm run build`
   - Publish directory: `dist`
6. انقر **"Deploy site"**

#### الطريقة الثانية: عبر CLI

```bash
# تثبيت Netlify CLI
npm install -g netlify-cli

# تسجيل الدخول
netlify login

# نشر المشروع
netlify deploy --prod --dir=dist
```

---

### 2️⃣ **Vercel** (متخصصة في React)

#### الطريقة الأولى: عبر الواجهة الرسومية

1. اذهب إلى [vercel.com](https://vercel.com) وسجل دخول
2. اختر **"New Project"**
3. استورد المشروع من GitHub
4. Vercel ستكتشف تلقائياً أنه مشروع Vite
5. انقر **"Deploy"**

#### الطريقة الثانية: عبر CLI

```bash
# تثبيت Vercel CLI
npm install -g vercel

# نشر المشروع
vercel --prod
```

---

### 3️⃣ **GitHub Pages** (مجاني)

```bash
# 1. إنشاء مستودع على GitHub

# 2. إضافة المشروع
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/official-letter-system.git
git push -u origin main

# 3. في إعدادات المستودع:
# - اذهب إلى Settings → Pages
# - اختر "Deploy from a branch"
# - اختر الفرع: main والمجلد: /root (أو /docs بعد البناء)

# 4. بناء وتحديث
pnpm build
git add dist
git commit -m "Build update"
git push
```

---

### 4️⃣ **Railway** (سهل وموثوق)

1. اذهب إلى [railway.app](https://railway.app)
2. اختر **"New Project"**
3. اختر **"Deploy from GitHub"**
4. اختر المستودع
5. في **Variables**:
   - لا تحتاج متغيرات إضافية للمشروع الثابت
6. Railway ستبني وتنشر تلقائياً

---

### 5️⃣ **Render** (موثوقة وسريعة)

1. اذهب إلى [render.com](https://render.com)
2. اختر **"New"** → **"Static Site"**
3. اختر المستودع من GitHub
4. في **Build Command**: `pnpm build`
5. في **Publish Directory**: `dist`
6. انقر **"Create Static Site"**

---

## 🔧 متغيرات البيئة | Environment Variables

المشروع الحالي لا يحتاج متغيرات بيئة. لكن إذا أردت إضافة ميزات متقدمة:

```bash
# .env.local (لا تنشر هذا الملف)
VITE_API_URL=https://api.example.com
VITE_APP_NAME=Official Letter System
```

---

## 📝 ملاحظات مهمة | Important Notes

### ✅ ما يعمل بشكل مثالي:
- ✓ إنشاء وتحرير الخطابات الرسمية
- ✓ حفظ المستندات محلياً (localStorage)
- ✓ طباعة وتصدير PDF
- ✓ 10 تصاميم إطارات مختلفة
- ✓ دعم اللغة العربية الكامل
- ✓ واجهة مستخدم احترافية

### ⚠️ التحذيرات:
- البيانات تُحفظ محلياً في المتصفح (localStorage)
- إذا مسحت بيانات المتصفح، ستفقد الملفات المحفوظة
- للحفظ الدائم، استخدم قاعدة بيانات (نسخة متقدمة)

---

## 🎯 خطوات ما بعد النشر | Post-Deployment

### 1. اختبر الموقع
```bash
# تحقق من أن جميع الميزات تعمل:
- ✓ إنشاء خطاب جديد
- ✓ تحرير البيانات
- ✓ تغيير الإطارات
- ✓ طباعة PDF
- ✓ حفظ في الأرشيف
```

### 2. أضف نطاق مخصص (اختياري)
```bash
# Netlify: Settings → Domain management
# Vercel: Settings → Domains
# GitHub Pages: Settings → Pages → Custom domain
```

### 3. فعّل HTTPS (تلقائي على معظم المنصات)

### 4. راقب الأداء
```bash
# استخدم أدوات مثل:
- Google PageSpeed Insights
- GTmetrix
- WebPageTest
```

---

## 🐛 استكشاف الأخطاء | Troubleshooting

### المشكلة: الموقع لا يحمل
```bash
# الحل:
1. تحقق من أن البناء نجح: npm run build
2. تحقق من أن dist/ موجود
3. تحقق من إعدادات النشر
```

### المشكلة: الخطوط العربية لا تظهر
```bash
# الحل:
1. تحقق من اتصالك بالإنترنت (الخطوط من Google Fonts)
2. امسح ذاكرة التخزين المؤقتة: Ctrl+Shift+Delete
3. أعد تحميل الصفحة: Ctrl+F5
```

### المشكلة: البيانات المحفوظة تختفي
```bash
# السبب: localStorage محدود (عادة 5-10MB)
# الحل: استخدم نسخة متقدمة مع قاعدة بيانات
```

---

## 📞 الدعم والمساعدة | Support

إذا واجهت مشاكل:

1. **تحقق من وحدة التحكم** (F12 → Console)
2. **ابحث عن الخطأ** على Google
3. **اطلب المساعدة** من فريق الدعم

---

## 📚 موارد إضافية | Additional Resources

- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Netlify Docs](https://docs.netlify.com)
- [Vercel Docs](https://vercel.com/docs)

---

## 📄 الترخيص | License

هذا المشروع مفتوح المصدر ومتاح للاستخدام الحر.

---

**تم إنشاء هذا المشروع بواسطة Manus AI**  
**Created with ❤️ by Manus AI**

آخر تحديث: مارس 2026  
Last Updated: March 2026
