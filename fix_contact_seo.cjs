const fs = require('fs');

let content = fs.readFileSync('src/pages/legal/ContactPage.tsx', 'utf-8');
content = content.replace(
  /<SEO title="Soporte \| Solidbit" \/>/g,
  '<SEO title="Soporte" />'
);

fs.writeFileSync('src/pages/legal/ContactPage.tsx', content);
console.log("Fixed ContactPage SEO");
