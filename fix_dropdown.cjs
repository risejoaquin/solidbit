const fs = require('fs');

let content = fs.readFileSync('src/components/storefront/StoreHeader.tsx', 'utf-8');

const oldNav = `<Link to="/" className="flex items-center gap-1 hover:text-white transition-colors py-2">
                Productos
                <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
              </Link>`;

const newNav = `<button className="flex items-center gap-1 hover:text-white transition-colors py-2 cursor-pointer focus:outline-none">
                Productos
                <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
              </button>`;

content = content.replace(oldNav, newNav);

fs.writeFileSync('src/components/storefront/StoreHeader.tsx', content);
console.log("Fixed StoreHeader dropdown");
