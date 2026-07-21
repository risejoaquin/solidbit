const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf-8');

// Add import for EcommerceCorePage
if (!content.includes('EcommerceCorePage')) {
  content = content.replace(
    "import { HomePage } from './pages/store/HomePage';",
    "import { HomePage } from './pages/store/HomePage';\nimport { EcommerceCorePage } from './pages/store/EcommerceCorePage';"
  );
  
  content = content.replace(
    /<Route path="\/product\/:id" element={<ProductDetailPage \/>} \/>/,
    `<Route path="/product/:id" element={<ProductDetailPage />} />\n        <Route path="/soluciones/ecommerce-core" element={<EcommerceCorePage />} />`
  );
}

fs.writeFileSync('src/App.tsx', content);
console.log("Patched App.tsx");
