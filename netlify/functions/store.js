exports.handler = async (event) => {
  const id = event.queryStringParameters?.id || "";
  const PROJECT_ID = "prelovedjo-27a2f";
  const API_KEY = process.env.FIREBASE_API_KEY;

  let title = "دكان - بيع واشتري من مكان واحد";
  let description = "شوف المتجر في تطبيق دكان - بيع واشتري من مكان واحد";
  let image = "https://dokan-links.netlify.app/dokan-logo.png";

  if (id) {
    try {
      const url = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/users/${id}?key=${API_KEY}`;
      const res = await fetch(url);
      const data = await res.json();
      const f = data.fields || {};

      const storeName =
        f.shopName?.stringValue ||
        f.storeName?.stringValue ||
        f.name?.stringValue ||
        "";

      if (storeName) {
        title = storeName + " - دكان";
        description = "شوف كل أغراض " + storeName + " في تطبيق دكان";
      }

      if (f.storeDescription?.stringValue) {
        description = f.storeDescription.stringValue;
      } else if (f.storeDesc?.stringValue) {
        description = f.storeDesc.stringValue;
      }

      // Store image, then profile photo as fallback
      if (f.storeImageUrl?.stringValue) {
        image = f.storeImageUrl.stringValue;
      } else if (f.storeLogoUrl?.stringValue) {
        image = f.storeLogoUrl.stringValue;
      } else if (f.photoUrl?.stringValue) {
        image = f.photoUrl.stringValue;
      }
    } catch (e) {}
  }

  // حماية من علامات التنصيص اللي ممكن تخرب الـ HTML
  const safe = (s) => String(s).replace(/"/g, "&quot;");

  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta property="og:type" content="website">
<meta property="og:title" content="${safe(title)}">
<meta property="og:description" content="${safe(description)}">
<meta property="og:site_name" content="دكان">
<meta property="og:image" content="${safe(image)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${safe(title)}">
<meta name="twitter:description" content="${safe(description)}">
<meta name="twitter:image" content="${safe(image)}">
<title>${safe(title)}</title>
<script>
  setTimeout(() => {
    window.location.href = 'https://play.google.com/store/apps/details?id=com.orcaes.prelovedjo';
  }, 1200);
</script>
</head>
<body><p>جاري فتح المتجر في تطبيق دكان...</p></body>
</html>`;

  return {
    statusCode: 200,
    headers: { "Content-Type": "text/html; charset=utf-8" },
    body: html
  };
};
