const fs = require('fs');

let content = fs.readFileSync('src/pages/store/ProfilePage.tsx', 'utf-8');

// Also modify the early return so it doesn't block the unauthenticated state
content = content.replace(
  /if \(isLoading\) return <div className="min-h-screen bg-\[#050505\] flex items-center justify-center">Cargando\.\.\.<\/div>;/,
  'if (isLoading && isSignedIn) return <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white/50">Cargando...</div>;'
);

fs.writeFileSync('src/pages/store/ProfilePage.tsx', content);
console.log("Fixed ProfilePage isLoading");
