const fs = require('fs');
let content = fs.readFileSync('src/pages/store/EcommerceCorePage.tsx', 'utf-8');

// Replace the query 
content = content.replace(
  "queryKey: ['product', 'ecommerce-core'],",
  "queryKey: ['product', '22222222-2222-2222-2222-222222222222'],"
);
content = content.replace(
  "queryFn: () => apiClient.get('/products/ecommerce-core')",
  "queryFn: () => apiClient.get('/products/22222222-2222-2222-2222-222222222222')"
);

// Replace the addItem productId
content = content.replace(
  "productId: 'ecommerce-core',",
  "productId: '22222222-2222-2222-2222-222222222222',"
);

fs.writeFileSync('src/pages/store/EcommerceCorePage.tsx', content);
console.log("Patched EcommerceCorePage.tsx");
