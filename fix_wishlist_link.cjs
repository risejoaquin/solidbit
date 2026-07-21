const fs = require('fs');

let content = fs.readFileSync('src/pages/store/WishlistPage.tsx', 'utf-8');

content = content.replace(
  '<h1 className="text-3xl font-bold font-bold tracking-tight text-white">Mi Lista de Deseos</h1>',
  '<h1 className="text-3xl font-bold tracking-tight text-white">Mi Lista de Deseos</h1>'
);

content = content.replace(
  /<Link to="\/" className="text-sm font-medium underline" style={{ color: themeColor }}>Seguir Comprando<\/Link>/,
  '<Link to="/" className="text-sm font-medium text-white hover:text-white/80 transition-colors underline decoration-white/30 hover:decoration-white">Seguir Comprando</Link>'
);

fs.writeFileSync('src/pages/store/WishlistPage.tsx', content);
console.log("Fixed Wishlist Seguir Comprando link");
