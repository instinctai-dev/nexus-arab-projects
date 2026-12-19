# Nexus Arab — Projects (PWA)

موقع ثابت (Static) بدون build — HTML/CSS/JS فقط. ينفع على Vercel / Netlify / GitHub Pages / أي استضافة.

## التعديل (كله من ملف واحد)
`js/data.js` → ضيف/عدّل المشاريع، اللينكات (live / github / store)، بيانات الشركة، الفريق، التقنيات.
- صورة مشروع جديد: حط `name.webp` (900×600) و `name-full.webp` (1536×1024) داخل `projects/` وحط `img: "name"`.
- زر "Live demo / Source / Get the app" بيظهر تلقائياً لما تكتب اللينك.
- بعد أي تعديل غيّر `const V = "nexus-v1"` في `sw.js` إلى `nexus-v2` عشان المتصفحات تاخد النسخة الجديدة.
- لو الدومين فيه مسار فرعي (مش root) عدّل المسارات `/` في index.html و manifest و sw.js.

## الرفع
Vercel: `vercel --prod` من داخل المجلد (Framework: Other، Output: .).  أو اسحب المجلد على Netlify.
تجربة محلية: `npx serve .`  أو  `python3 -m http.server 8000`

## الميزات
بحث + فلاتر + ترتيب + عرض شبكة/قائمة · مفضلة (محفوظة في المتصفح) · تفاصيل المشروع بلينك مباشر (#/p/id) ومشاركة · EN/عربي مع RTL · PWA (تثبيت + أوفلاين + تحديث تلقائي).
