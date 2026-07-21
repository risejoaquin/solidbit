const fs = require('fs');

let content = fs.readFileSync('src/pages/store/WishlistPage.tsx', 'utf-8');

if (!content.includes('useAuth')) {
    content = content.replace("import React from 'react';", "import React from 'react';\nimport { useAuthSafe as useAuth } from '../../hooks/useAuthSafe';");
}

if (!content.includes('const { isSignedIn } = useAuth();')) {
    content = content.replace(
      'const themeColor',
      'const { isSignedIn } = useAuth();\n  const themeColor'
    );
    
    const unauthenticatedJSX = `
        {!isSignedIn ? (
          <div className="py-20 text-center">
            <EmptyState title="Inicia sesión" description="Debes iniciar sesión para ver esta página." actionText="Volver al inicio" actionLink="/" />
          </div>
        ) :`;
        
    content = content.replace(
      /\{isLoading \? \(/,
      unauthenticatedJSX + ' isLoading ? ('
    );
}

fs.writeFileSync('src/pages/store/WishlistPage.tsx', content);
console.log("Fixed WishlistPage.tsx");
