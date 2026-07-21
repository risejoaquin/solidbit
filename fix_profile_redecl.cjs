const fs = require('fs');
let content = fs.readFileSync('src/pages/store/ProfilePage.tsx', 'utf-8');
content = content.replace('const { isSignedIn } = useAuth();', '');
fs.writeFileSync('src/pages/store/ProfilePage.tsx', content);
console.log("Removed extra isSignedIn declaration in ProfilePage.tsx");
