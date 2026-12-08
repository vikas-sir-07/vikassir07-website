# Vikas Sir Ki Class — SEO Study Website & PDF Store

Yeh poori static SEO website Next.js par bani hai — ismein **0 Firebase reads** lagte hain aur **Vercel par ₹0 monthly hosting** mein live hoti hai.

## 1. GitHub Par Upload Kaise Karein (2 Minute)
1. Is ZIP file ko apne laptop par **Extract / Unzip** karein.
2. `vikas-sir-website` folder ke andar ki saari files aur folders (`app`, `content`, `package.json`, `next.config.mjs`, `.gitignore`, `README.md`) select karein.
3. Apne GitHub repo (`vikas-sir-website`) mein **`uploading an existing file`** par click karke unhe drag-and-drop kar dein aur **Commit changes** dabayein.

## 2. Vercel Par Live Kaise Karein (1 Minute)
1. `vercel.com` par GitHub se login karein.
2. **Add New → Project** → apni `vikas-sir-website` repo ke saamne **Import** aur phir **Deploy** dabayein.
3. 30–60 second mein aapki website live ho jayegi!

## 3. Apna App Link, Domain Aur PDF Links Kaise Badlein
- **App Link & Domain:** GitHub par `content/site-config.json` khol kar Edit (✏️) dabayein aur `appUrl`, `siteUrl`, `youtubeUrl`, `whatsappUrl` mein apne asli links daal kar Commit karein.
- **PDF Buy Links:** `content/pdfs.json` khol kar har PDF ke `buyUrl` mein apna Cosmofeed / SuperProfile / Razorpay Payment Page link daal dein.

## 4. Naya Chapter Kaise Jodein (2 Minute)
1. `content/chapters/` folder mein koi bhi naya `.json` file (jaise `class-12-arts-history-ch2.json`) upload karke Commit kar dein.
2. Vercel 30 second mein apne aap Home Page, Class Page, Search Bar aur `sitemap.xml` update kar dega!
