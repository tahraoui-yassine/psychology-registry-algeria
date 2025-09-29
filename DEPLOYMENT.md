# دليل النشر - موقع سجل الأخصائيين النفسانيين الجزائري
# Deployment Guide - Psychology Registry Algeria

## 🚀 خيارات النشر

### الخيار الأول: النشر التلقائي (مُستحسن) ⭐

**1. إعداد Cloudflare API Token:**
```
اذهب إلى تبويب "Deploy" في الشريط الجانبي
أنشئ Token من: https://dash.cloudflare.com/profile/api-tokens
احفظه في النظام
```

**2. تشغيل السكريبت التلقائي:**
```bash
cd /home/user/webapp
./deploy.sh
```

### الخيار الثاني: النشر اليدوي خطوة بخطوة

#### الخطوة 1: إعداد البيئة
```bash
cd /home/user/webapp

# التحقق من API token
npx wrangler whoami
```

#### الخطوة 2: بناء المشروع
```bash
npm run build
```

#### الخطوة 3: إنشاء قاعدة البيانات الإنتاجية
```bash
npx wrangler d1 create psychology-registry-algeria
```
**⚠️ مهم:** انسخ `database_id` من الناتج وحديث `wrangler.jsonc`

#### الخطوة 4: تحديث wrangler.jsonc
```jsonc
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "psychology-registry-algeria",
      "database_id": "YOUR_ACTUAL_DATABASE_ID"
    }
  ]
}
```

#### الخطوة 5: إعداد قاعدة البيانات
```bash
# تطبيق Schema
npx wrangler d1 execute psychology-registry-algeria --file=./migrations/0001_initial_schema.sql

# إدراج البيانات التجريبية
npx wrangler d1 execute psychology-registry-algeria --file=./seed.sql
```

#### الخطوة 6: إنشاء مشروع Pages
```bash
npx wrangler pages project create psychology-registry-algeria \
  --production-branch main \
  --compatibility-date 2024-01-01
```

#### الخطوة 7: النشر
```bash
npx wrangler pages deploy dist --project-name psychology-registry-algeria
```

## 📊 التحقق من النشر الناجح

بعد النشر، تحقق من الروابط التالية:

### 🌐 الموقع الأساسي
- **Production**: `https://psychology-registry-algeria.pages.dev`
- **Branch**: `https://main.psychology-registry-algeria.pages.dev`

### 🔍 API Endpoints
```bash
# اختبار الإحصائيات
curl https://psychology-registry-algeria.pages.dev/api/stats

# اختبار البحث
curl "https://psychology-registry-algeria.pages.dev/api/psychologists?wilaya=الجزائر"
```

### 📱 الوظائف المتوقعة
- ✅ عرض الصفحة الرئيسية باللغة العربية
- ✅ عمل نظام البحث
- ✅ إحصائيات حية: 5 أخصائيين، 4 معتمدين
- ✅ تسجيل أخصائيين جدد
- ✅ عرض التفاصيل الكاملة

## 🔧 إعدادات إضافية

### Domain مخصص (اختياري)
```bash
npx wrangler pages domain add yourdomain.com --project-name psychology-registry-algeria
```

### متغيرات البيئة (إذا احتجتها)
```bash
npx wrangler pages secret put API_KEY --project-name psychology-registry-algeria
```

### مراقبة السجلات
```bash
npx wrangler pages logs --project-name psychology-registry-algeria
```

## 🐛 حل المشاكل الشائعة

### مشكلة: خطأ في API Token
```
الحل: تأكد من إنشاء Token بالصلاحيات الصحيحة:
- Zone: Zone Settings:Read, Zone:Read  
- Account: Cloudflare Pages:Edit, Account Settings:Read
```

### مشكلة: خطأ في قاعدة البيانات
```bash
# إعادة تطبيق Schema
npx wrangler d1 execute psychology-registry-algeria --file=./migrations/0001_initial_schema.sql

# التحقق من الجداول
npx wrangler d1 execute psychology-registry-algeria --command="SELECT name FROM sqlite_master WHERE type='table'"
```

### مشكلة: خطأ في النشر
```bash
# حذف المشروع وإعادة إنشاؤه
npx wrangler pages project delete psychology-registry-algeria
./deploy.sh
```

## 📋 قائمة مراجعة النشر

- [ ] إعداد Cloudflare API Token
- [ ] بناء المشروع بنجاح (`npm run build`)
- [ ] إنشاء قاعدة البيانات الإنتاجية
- [ ] تحديث `database_id` في `wrangler.jsonc`
- [ ] تطبيق Schema وإدراج البيانات
- [ ] إنشاء مشروع Cloudflare Pages
- [ ] نشر الملفات على Cloudflare
- [ ] اختبار الموقع والAPI
- [ ] التحقق من عمل جميع الوظائف

## 🎯 النتائج المتوقعة بعد النشر الناجح

1. **موقع متاح عالمياً** على CDN سريع
2. **قاعدة بيانات منتشرة** في مراكز البيانات العالمية
3. **5 أخصائيين تجريبيين** جاهزين للاختبار
4. **نظام بحث فعال** باللغة العربية
5. **تسجيل أخصائيين جدد** مع أرقام تعريف تلقائية
6. **أداء ممتاز** مع استجابة سريعة
7. **دعم عربي كامل** مع RTL

---

🚀 **جاهز للنشر؟** شغل `./deploy.sh` بعد إعداد API Token!