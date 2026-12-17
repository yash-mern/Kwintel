// Writes dist/sitemap.xml after the build. Netlify sets URL to the site's main address.
import fs from 'node:fs';
const base = (process.env.SITE_URL || process.env.URL || 'https://kwintel.netlify.app').replace(/\/$/, '');
const routes = ['/', '/services', '/salesforce', '/solutions', '/industries', '/expertise', '/about', '/contact', '/privacy'];
const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(r => `  <url><loc>${base}${r}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync('dist/sitemap.xml', xml);
fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
console.log('sitemap.xml written for', base);
