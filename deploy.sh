#!/bin/bash

# سكريبت نشر موقع سجل الأخصائيين النفسانيين الجزائري
# Deploy script for Psychology Registry Algeria

echo "🚀 بدء عملية النشر على Cloudflare Pages"
echo "================================================"

# التحقق من وجود wrangler
if ! command -v npx &> /dev/null; then
    echo "❌ خطأ: npm غير مثبت"
    exit 1
fi

# التحقق من إعداد API token
echo "🔑 التحقق من Cloudflare API Token..."
if ! npx wrangler whoami &> /dev/null; then
    echo "❌ لم يتم العثور على Cloudflare API Token"
    echo ""
    echo "يرجى اتباع الخطوات التالية:"
    echo "1. اذهب إلى تبويب 'Deploy' في الشريط الجانبي"
    echo "2. أنشئ Cloudflare API Token من: https://dash.cloudflare.com/profile/api-tokens"
    echo "3. أدخل الـ Token وحفظه في تبويب Deploy"
    echo "4. ثم شغل هذا السكريبت مرة أخرى"
    echo ""
    exit 1
fi

echo "✅ تم العثور على API Token"

# عرض معلومات المستخدم
USER_INFO=$(npx wrangler whoami)
echo "👤 المستخدم: $USER_INFO"

# بناء المشروع
echo ""
echo "🔨 بناء المشروع..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ خطأ في بناء المشروع"
    exit 1
fi

echo "✅ تم بناء المشروع بنجاح"

# إنشاء قاعدة البيانات الإنتاجية
echo ""
echo "🗄️ إنشاء قاعدة البيانات الإنتاجية..."
DB_OUTPUT=$(npx wrangler d1 create psychology-registry-algeria 2>&1)

if [[ $DB_OUTPUT == *"already exists"* ]]; then
    echo "✅ قاعدة البيانات موجودة بالفعل"
elif [[ $DB_OUTPUT == *"database_id"* ]]; then
    echo "✅ تم إنشاء قاعدة البيانات"
    echo "📝 يرجى نسخ database_id من الناتج التالي وتحديث wrangler.jsonc:"
    echo "$DB_OUTPUT"
    echo ""
    read -p "اضغط Enter للمتابعة بعد تحديث database_id..."
else
    echo "❌ خطأ في إنشاء قاعدة البيانات:"
    echo "$DB_OUTPUT"
fi

# تطبيق Schema على قاعدة البيانات الإنتاجية
echo ""
echo "📋 تطبيق Schema على قاعدة البيانات الإنتاجية..."
npx wrangler d1 execute psychology-registry-algeria --file=./migrations/0001_initial_schema.sql

if [ $? -ne 0 ]; then
    echo "⚠️ تحذير: قد يكون Schema مطبق بالفعل"
fi

# إدراج البيانات التجريبية
echo ""
echo "📊 إدراج البيانات التجريبية..."
npx wrangler d1 execute psychology-registry-algeria --file=./seed.sql

if [ $? -ne 0 ]; then
    echo "⚠️ تحذير: قد تكون البيانات موجودة بالفعل"
fi

# إنشاء مشروع Cloudflare Pages
echo ""
echo "📄 إنشاء مشروع Cloudflare Pages..."
PROJECT_OUTPUT=$(npx wrangler pages project create psychology-registry-algeria --production-branch main --compatibility-date 2024-01-01 2>&1)

if [[ $PROJECT_OUTPUT == *"already exists"* ]]; then
    echo "✅ المشروع موجود بالفعل"
elif [[ $PROJECT_OUTPUT == *"Created"* ]]; then
    echo "✅ تم إنشاء المشروع بنجاح"
else
    echo "⚠️ تحذير: $PROJECT_OUTPUT"
fi

# نشر الموقع
echo ""
echo "🚀 نشر الموقع على Cloudflare Pages..."
DEPLOY_OUTPUT=$(npx wrangler pages deploy dist --project-name psychology-registry-algeria)

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 تم النشر بنجاح!"
    echo "================="
    echo ""
    echo "🌐 روابط الموقع:"
    echo "• Production: https://psychology-registry-algeria.pages.dev"
    echo "• Branch: https://main.psychology-registry-algeria.pages.dev"
    echo ""
    echo "🔍 API Endpoints:"
    echo "• الإحصائيات: https://psychology-registry-algeria.pages.dev/api/stats"
    echo "• البحث: https://psychology-registry-algeria.pages.dev/api/psychologists"
    echo ""
    echo "✅ الموقع جاهز ومتاح للاستخدام!"
else
    echo "❌ خطأ في النشر"
    echo "$DEPLOY_OUTPUT"
    exit 1
fi