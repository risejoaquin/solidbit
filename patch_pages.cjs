const fs = require('fs');

const pages = [
  'src/pages/store/WishlistPage.tsx',
  'src/pages/store/MyOrdersPage.tsx',
  'src/pages/store/ProfilePage.tsx'
];

for (const file of pages) {
  let content = fs.readFileSync(file, 'utf-8');
  
  if (!content.includes('const { isSignedIn } = useAuth();') && content.includes('useAuth')) {
    content = content.replace(
      'const themeColor',
      'const { isSignedIn } = useAuth();\n  const themeColor'
    );
    // Profile page doesn't have themeColor necessarily
    if (!content.includes('const { isSignedIn } = useAuth();')) {
      content = content.replace(
        'return (',
        'const { isSignedIn } = useAuth();\n\n  return ('
      );
    }
    
    // Now insert the check right after the StoreHeader or before the main content
    const unauthenticatedJSX = `
        {!isSignedIn ? (
          <div className="py-20 text-center">
            <EmptyState title="Inicia sesión" description="Debes iniciar sesión para ver esta página." actionText="Volver al inicio" actionLink="/" />
          </div>
        ) :`;
        
    // In WishlistPage
    if (file.includes('WishlistPage')) {
        content = content.replace(
          /\{isLoading \? \(/,
          unauthenticatedJSX + ' isLoading ? ('
        );
    }
    
    // In MyOrdersPage
    if (file.includes('MyOrdersPage')) {
        content = content.replace(
          /\{isLoading \? <p className="text-white\/50">Loading your orders\.\.\.<\/p> : \(/,
          unauthenticatedJSX + ' isLoading ? <p className="text-white/50">Cargando tus pedidos...</p> : ('
        );
    }
    
    // In ProfilePage
    if (file.includes('ProfilePage')) {
        content = content.replace(
          /\{isLoading \? <div className="text-center py-20 opacity-50">Cargando perfil\.\.\.<\/div> : \(/,
          unauthenticatedJSX + ' isLoading ? <div className="text-center py-20 opacity-50">Cargando perfil...</div> : ('
        );
        if (!content.includes('import { EmptyState }')) {
          content = content.replace("import React", "import { EmptyState } from '../../components/EmptyState';\nimport React");
        }
    }
    
    fs.writeFileSync(file, content);
    console.log("Patched " + file);
  }
}
