const fs = require('fs');

let content = fs.readFileSync('src/pages/store/MyOrdersPage.tsx', 'utf-8');

content = content.replace(
  /orders\?\.length === 0 \? \(/,
  '(!Array.isArray(orders) || orders.length === 0) ? ('
);

fs.writeFileSync('src/pages/store/MyOrdersPage.tsx', content);
console.log("Fixed MyOrdersPage crash");
