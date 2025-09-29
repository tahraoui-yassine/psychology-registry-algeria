# خطوات النشر على Cloudflare Pages

## 1. إعداد Cloudflare API Token (مطلوب أولاً)
- اذهب إلى تبويب Deploy في الشريط الجانبي
- أنشئ Cloudflare API Token وحفظه
- ثم ارجع لهنا لمتابعة النشر

## 2. إعداد قاعدة البيانات الإنتاجية
```bash
# إنشاء قاعدة البيانات الإنتاجية
cd /home/user/webapp && npx wrangler d1 create psychology-registry-algeria

# نسخ database_id من الناتج وتحديث wrangler.jsonc
```

## 3. تحديث إعدادات wrangler.jsonc
```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "psychology-registry-algeria",
  "compatibility_date": "2025-09-28",
  "pages_build_output_dir": "./dist",
  "compatibility_flags": ["nodejs_compat"],
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "psychology-registry-algeria",
      "database_id": "YOUR_ACTUAL_DATABASE_ID_HERE"
    }
  ]
}
```

## 4. تطبيق الترحيلات على قاعدة البيانات الإنتاجية
```bash
# تطبيق Schema
npx wrangler d1 execute psychology-registry-algeria --file=./migrations/0001_initial_schema.sql

# إدراج البيانات التجريبية
npx wrangler d1 execute psychology-registry-algeria --file=./seed.sql
```

## 5. إنشاء مشروع Cloudflare Pages
```bash
npx wrangler pages project create psychology-registry-algeria \
  --production-branch main \
  --compatibility-date 2024-01-01
```

## 6. نشر الموقع
```bash
# بناء المشروع
npm run build

# نشر على Cloudflare Pages
npx wrangler pages deploy dist --project-name psychology-registry-algeria
```

## 7. الحصول على رابط الموقع
بعد النشر ستحصل على روابط مثل:
- Production: https://psychology-registry-algeria.pages.dev
- Branch: https://main.psychology-registry-algeria.pages.dev

## ملاحظات مهمة:
- تأكد من إعداد API token أولاً في تبويب Deploy
- احفظ database_id من خطوة إنشاء قاعدة البيانات
- يمكن إعادة تشغيل خطوة النشر في أي وقت