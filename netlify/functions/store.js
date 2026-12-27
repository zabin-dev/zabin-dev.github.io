exports.handler = async (event) => {
  const id = event.queryStringParameters?.id || "";
  const PROJECT_ID = "prelovedjo-27a2f";
  const API_KEY = process.env.FIREBASE_API_KEY;
  const base = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

  let title = "دكان - بيع واشتري من مكان واحد";
  let description = "شوف المتجر في تطبيق دكان - بيع واشتري من مكان واحد";
  let image = "https://dokan-links.netlify.app/dokan-logo.png";

  if (id) {
    try {
      // اسم المتجر باللينك -> رقم صاحبه من مجموعة stores
      let sellerId = id;
      if (!id.startsWith("user_")) {
        const sRes = await fetch(`${base}/stores/${encodeURIComponent(id)}?key=${API_KEY}`);
        const sData = await sRes.json();
        sellerId = sData.fields?.sellerId?.stringValue || "";
      }

      if (sellerId) {
        const res = await fetch(`${base}/users/${encodeURIComponent(sellerId)}?key=${API_KEY}`);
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
        if (f.storeImageUrl?.stringValue) {
          image = f.storeImageUrl.stringValue;
        } else if (f.storeLogoUrl?.stringValue) {
          image = f.storeLogoUrl.stringValue;
        } else if (f.photoUrl?.stringValue) {
          image = f.photoUrl.stringValue;
        }
      }
    } catch (e) {}
  }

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
