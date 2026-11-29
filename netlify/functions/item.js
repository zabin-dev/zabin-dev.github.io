exports.handler = async (event) => {
  const id = event.queryStringParameters?.id || "";
  const PROJECT_ID = "prelovedjo-27a2f";
  const API_KEY = process.env.FIREBASE_API_KEY;

  let title = "دكان - بيع واشتري من مكان واحد";
  let image = "https://dokan-links.netlify.app/dokan-logo.png";

  if (id) {
    try {
      const url = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/items/${id}?key=${API_KEY}`;
      const res = await fetch(url);
      const data = await res.json();
      const f = data.fields || {};
      if (f.title?.stringValue) title = f.title.stringValue + " - دكان";

      // Item image - your real fields: photos[] first, then thumbnailUrl
      if (f.photos?.arrayValue?.values?.[0]?.stringValue) {
        image = f.photos.arrayValue.values[0].stringValue;
      } else if (f.thumbnailUrl?.stringValue) {
        image = f.thumbnailUrl.stringValue;
      }
    } catch (e) {}
  }

  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="شوف المنتج في تطبيق دكان - بيع واشتري من مكان واحد">
<meta property="og:site_name" content="دكان">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="شوف المنتج في تطبيق دكان - بيع واشتري من مكان واحد">
<meta name="twitter:image" content="${image}">
<title>${title} - دكان</title>
<script>
  setTimeout(() => {
    window.location.href = 'https://play.google.com/store/apps/details?id=com.orcaes.prelovedjo';
  }, 1200);
</script>
</head>
<body><p>جاري فتح المنتج في تطبيق دكان...</p></body>
</html>`;

  return {
    statusCode: 200,
    headers: { "Content-Type": "text/html; charset=utf-8" },
    body: html
  };
};
