const fs = require('fs');

let content = fs.readFileSync('src/pages/store/WishlistPage.tsx', 'utf-8');

content = content.replace(
  /\) : wishlistItems\.length === 0 \? \(/,
  ') : (!Array.isArray(wishlistItems) || wishlistItems.length === 0) ? ('
);

fs.writeFileSync('src/pages/store/WishlistPage.tsx', content);
console.log("Fixed WishlistPage crash");
