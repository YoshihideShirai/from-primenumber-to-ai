import fs from 'node:fs';

// Marp generates the slide HTML; add share metadata before asset fingerprinting.
const pages = {
  "en.html": "<link rel=\"canonical\" href=\"https://yoshihideshirai.github.io/from-primenumber-to-ai/en.html\">\n  <meta property=\"og:type\" content=\"website\">\n  <meta property=\"og:title\" content=\"From Prime Numbers to Artificial Intelligence\">\n  <meta property=\"og:description\" content=\"Explore prime numbers, the Riemann hypothesis and AI-assisted mathematical research. English presentation.\">\n  <meta property=\"og:url\" content=\"https://yoshihideshirai.github.io/from-primenumber-to-ai/en.html\">\n  <meta property=\"og:site_name\" content=\"From Prime Numbers to Artificial Intelligence\">\n  <meta property=\"og:locale\" content=\"en_US\">\n  <meta property=\"og:image\" content=\"https://yoshihideshirai.github.io/from-primenumber-to-ai/assets/social-preview.png\">\n  <meta property=\"og:image:type\" content=\"image/png\">\n  <meta property=\"og:image:width\" content=\"1200\">\n  <meta property=\"og:image:height\" content=\"630\">\n  <meta property=\"og:image:alt\" content=\"From Prime Numbers to Artificial Intelligence — 素数から人工知能へ\">\n  <meta name=\"twitter:card\" content=\"summary_large_image\">\n  <meta name=\"twitter:title\" content=\"From Prime Numbers to Artificial Intelligence\">\n  <meta name=\"twitter:description\" content=\"Explore prime numbers, the Riemann hypothesis and AI-assisted mathematical research. English presentation.\">\n  <meta name=\"twitter:image\" content=\"https://yoshihideshirai.github.io/from-primenumber-to-ai/assets/social-preview.png\">\n  <meta name=\"twitter:image:alt\" content=\"From Prime Numbers to Artificial Intelligence — 素数から人工知能へ\">",
  "ja.html": "<link rel=\"canonical\" href=\"https://yoshihideshirai.github.io/from-primenumber-to-ai/ja.html\">\n  <meta property=\"og:type\" content=\"website\">\n  <meta property=\"og:title\" content=\"素数から人工知能へ\">\n  <meta property=\"og:description\" content=\"素数、リーマン予想、そしてAIによる数学研究へ。日本語版スライド。\">\n  <meta property=\"og:url\" content=\"https://yoshihideshirai.github.io/from-primenumber-to-ai/ja.html\">\n  <meta property=\"og:site_name\" content=\"From Prime Numbers to Artificial Intelligence\">\n  <meta property=\"og:locale\" content=\"ja_JP\">\n  <meta property=\"og:image\" content=\"https://yoshihideshirai.github.io/from-primenumber-to-ai/assets/social-preview.png\">\n  <meta property=\"og:image:type\" content=\"image/png\">\n  <meta property=\"og:image:width\" content=\"1200\">\n  <meta property=\"og:image:height\" content=\"630\">\n  <meta property=\"og:image:alt\" content=\"From Prime Numbers to Artificial Intelligence — 素数から人工知能へ\">\n  <meta name=\"twitter:card\" content=\"summary_large_image\">\n  <meta name=\"twitter:title\" content=\"素数から人工知能へ\">\n  <meta name=\"twitter:description\" content=\"素数、リーマン予想、そしてAIによる数学研究へ。日本語版スライド。\">\n  <meta name=\"twitter:image\" content=\"https://yoshihideshirai.github.io/from-primenumber-to-ai/assets/social-preview.png\">\n  <meta name=\"twitter:image:alt\" content=\"From Prime Numbers to Artificial Intelligence — 素数から人工知能へ\">"
};

pages["en-80min.html"] = pages["en.html"]
  .replaceAll("/en.html", "/en-80min.html")
  .replaceAll('title" content="From Prime Numbers to Artificial Intelligence"', 'title" content="From Prime Numbers to Artificial Intelligence (80 min)"')
  .replaceAll("English presentation.", "English presentation, two 40-minute lessons.");
pages["ja-80min.html"] = pages["ja.html"]
  .replaceAll("/ja.html", "/ja-80min.html")
  .replaceAll('title" content="素数から人工知能へ"', 'title" content="素数から人工知能へ（80分版）"')
  .replaceAll("日本語版スライド。", "日本語版スライド、40分×2コマ。");

for (const [name, metadata] of Object.entries(pages)) {
  const file = `dist/${name}`;
  const html = fs.readFileSync(file, 'utf8');
  if (!/<\/head>/i.test(html)) throw new Error(`Missing head in ${file}`);
  // Replace Marp's built-in Open Graph tags and summary card, rather than duplicating them.
  const updated = html.replace(/<head\b[^>]*>[\s\S]*?<\/head>/i, head => {
    const clean = head.replace(/<meta\b[^>]*(?:name|property)="(?:og:|twitter:)[^"]*"[^>]*>/gi, '')
      .replace(/<link\b[^>]*rel="canonical"[^>]*>/gi, '');
    return clean.replace(/<\/head>/i, `\n  ${metadata}\n</head>`);
  });
  fs.writeFileSync(file, updated);
}
