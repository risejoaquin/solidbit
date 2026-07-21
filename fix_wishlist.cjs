const fs = require('fs');

let content = fs.readFileSync('src/pages/store/WishlistPage.tsx', 'utf-8');

// Add StoreHeader to imports if not there
if (!content.includes('StoreHeader')) {
    content = content.replace("import { Link } from 'react-router-dom';", "import { Link } from 'react-router-dom';\nimport { StoreHeader } from '../../components/storefront/StoreHeader';");
}

// Wrap the main content
const oldJSX = `      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12 min-h-[60vh]">\n        <div className="flex items-center justify-between mb-8">`;
const newJSX = `      <div className="min-h-screen flex flex-col bg-[#000] text-[#ededed] font-sans">
        <StoreHeader backButton />
        <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-8 py-8 sm:py-12">
          <div className="flex items-center justify-between mb-8">`;

content = content.replace(oldJSX, newJSX);

// Make sure to close the div
content = content.replace(`      </div>\n    </>`, `        </div>\n      </div>\n    </>`);

fs.writeFileSync('src/pages/store/WishlistPage.tsx', content);
console.log("Fixed WishlistPage.tsx");
