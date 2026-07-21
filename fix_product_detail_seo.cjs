const fs = require('fs');

let content = fs.readFileSync('src/pages/store/ProductDetailPage.tsx', 'utf-8');
content = content.replace(
  /<SEO title=\{`\$\{product\.name\} - \$\{currentStore\.name\}`\} description=\{product\.description\} \/>/g,
  '<SEO title={product.name} description={product.description} />'
);

fs.writeFileSync('src/pages/store/ProductDetailPage.tsx', content);
console.log("Fixed ProductDetailPage SEO");
