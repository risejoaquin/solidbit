const fs = require('fs');
let content = fs.readFileSync('src/pages/store/HomePage.tsx', 'utf-8');
content = content.replace("customLink={p.name.toLowerCase().includes('e-commerce core') || p.name.toLowerCase().includes('ecommerce') ? '/soluciones/ecommerce-core' : undefined}", "customLink={(p.name.toLowerCase().includes('e-commerce core') || p.name.toLowerCase().includes('ecommerce')) ? '/soluciones/ecommerce-core' : undefined}");
fs.writeFileSync('src/pages/store/HomePage.tsx', content);
