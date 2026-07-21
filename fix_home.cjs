const fs = require('fs');
let content = fs.readFileSync('src/pages/store/HomePage.tsx', 'utf-8');

// Replace the lines for getting displayProducts
content = content.replace(
  /const posProduct = currentProducts\.find.*?;\n\s*const ecommProduct = currentProducts\.find.*?;\n\s*const displayProducts = \[posProduct, ecommProduct\]\.filter\(Boolean\);/,
  `const ecommProduct = currentProducts.find((p) => p.name.toLowerCase().includes('e-comm') || p.name.toLowerCase().includes('ecommerce') || p.name.toLowerCase().includes('commerce')) || currentProducts[0];
  const displayProducts = [ecommProduct].filter(Boolean);`
);

// We should also modify the rendering of the grid
content = content.replace(
  /grid-cols-1 md:grid-cols-2/g,
  'grid-cols-1 max-w-2xl'
);
content = content.replace(
  /{idx === 0 \? 'Módulo Core 1 \(POS\)' : 'Módulo Core 2 \(E-comm\)'}/g,
  "{'Módulo Core 1 (E-comm)'}"
);

fs.writeFileSync('src/pages/store/HomePage.tsx', content);
console.log("HomePage.tsx fixed");
