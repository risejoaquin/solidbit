const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');

// Replace the part with dummyPOS
content = content.replace(
  /const dummyPOS = \{\s*id: 'pos-core',[\s\S]*?images: \['https:\/\/images\.unsplash\.com\/photo-1556740738-b6a63e27c4df\?auto=format&fit=crop&w=800&q=80'\]\s*\};\s*return res\.json\(\{ data: \[dummyPOS, dummyECommerce\], total: 2, page: 1, pageSize: 20 \}\);/,
  `return res.json({ data: [dummyECommerce], total: 1, page: 1, pageSize: 20 });`
);

fs.writeFileSync('server.ts', content);
console.log("server.ts fixed");
