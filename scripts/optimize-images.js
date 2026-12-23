'use strict';

// Add browser-native lazy loading to images written in Markdown/HTML posts.
// This runs at build time, so there is no runtime Worker or JavaScript cost.
hexo.extend.helper.register('defer_images', function deferImages(html) {
  if (!html) return html;

  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    let result = tag;

    if (!/\bloading\s*=/i.test(result)) {
      result = result.replace(/^<img\b/i, '<img loading="lazy"');
    }
    if (!/\bdecoding\s*=/i.test(result)) {
      result = result.replace(/^<img\b/i, '<img decoding="async"');
    }
    if (!/\bfetchpriority\s*=/i.test(result)) {
      result = result.replace(/^<img\b/i, '<img fetchpriority="low"');
    }

    return result;
  });
});

// Hexo ignores files whose names begin with an underscore in source/. Generate
// Cloudflare's special _headers file explicitly so it is always deployed.
hexo.extend.generator.register('cloudflare-headers', function cloudflareHeaders() {
  return {
    path: '_headers',
    data: `# Browser cache policy for immutable, versioned post images.\n# When replacing an image, publish it under a new filename (for example, coffee-v2.webp).\n/images/posts/*\n  Cache-Control: public, max-age=31536000, immutable\n\n# Theme resources can be cached briefly without making a theme update linger.\n/images/*\n  Cache-Control: public, max-age=604800\n/css/*\n  Cache-Control: public, max-age=86400\n/js/*\n  Cache-Control: public, max-age=86400\n`
  };
});
