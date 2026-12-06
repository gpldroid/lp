# Lixus Products — Hugo

موقع Lixus Products مبني باستخدام Hugo ويُنشر عبر GitHub Pages على النطاق `https://larache.xyz/`.

## المتطلبات

- Hugo Extended (إصدار حديث)
- Git

## التشغيل محلياً

```bash
hugo server -D
```

## بناء نسخة الإنتاج

```bash
hugo --gc --minify
```

ينتج الموقع الثابت داخل مجلد `public/`.

## بنية المشروع

- `content/`: محتوى الصفحات المستقلة بصيغة Markdown.
- `layouts/index.html`: الصفحة الرئيسية.
- `layouts/_default/baseof.html`: الهيكل العام للصفحات.
- `layouts/partials/`: الرأس، الترويسة، التذييل، شريط الهاتف، وبيانات SEO المنظمة.
- `static/`: الأصول الثابتة مثل الشعار وملفات CSS.
- `hugo.toml`: إعدادات الموقع والقائمة والبيانات العامة.

## SEO

تُنشأ تلقائياً الروابط canonical ووسوم Open Graph وTwitter وبيانات Schema.org وملف Sitemap وRobots.txt. راجع أوصاف الصفحات في Front Matter قبل النشر، وأرسل خريطة الموقع إلى Google Search Console بعد النشر.
