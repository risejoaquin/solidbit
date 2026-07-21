const fs = require('fs');
let content = fs.readFileSync('src/components/storefront/StoreHeader.tsx', 'utf-8');

// Replace the nav section
const oldNav = `        {!backButton && (
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#solutions" className="hover:text-white transition-colors">Productos</a>
            <a href="#about" className="hover:text-white transition-colors">Empresa</a>
            <a href="/contact" className="hover:text-white transition-colors">Soporte</a>
          </nav>
        )}`;

const newNav = `        {!backButton && (
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <div className="relative group">
              <Link to="/" className="flex items-center gap-1 hover:text-white transition-colors py-2">
                Productos
                <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
              </Link>
              <div className="absolute top-full left-0 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300">
                <div className="bg-[#111] border border-white/10 rounded-xl shadow-2xl p-2 w-48 flex flex-col">
                  <Link to="/" className="px-4 py-2 hover:bg-white/5 rounded-lg transition-colors text-white">Todas las Soluciones</Link>
                  <Link to="/" className="px-4 py-2 hover:bg-white/5 rounded-lg transition-colors text-white">Infraestructura</Link>
                  <Link to="/" className="px-4 py-2 hover:bg-white/5 rounded-lg transition-colors text-white">Seguridad</Link>
                  <Link to="/" className="px-4 py-2 hover:bg-white/5 rounded-lg transition-colors text-white">Analítica</Link>
                </div>
              </div>
            </div>
            <a href="#about" className="hover:text-white transition-colors py-2">Empresa</a>
            <Link to="/contact" className="hover:text-white transition-colors py-2">Soporte</Link>
          </nav>
        )}`;

content = content.replace(oldNav, newNav);

// Add ChevronDown to imports
if (!content.includes('ChevronDown')) {
    content = content.replace('Heart, ShoppingBag, ArrowLeft', 'Heart, ShoppingBag, ArrowLeft, ChevronDown');
}

fs.writeFileSync('src/components/storefront/StoreHeader.tsx', content);
console.log("Fixed StoreHeader.tsx");
