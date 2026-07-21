const fs = require('fs');

let content = fs.readFileSync('server.ts', 'utf-8');

const targetStr = `      const { id } = req.params;
      const { data, error } = await supabase.from('products').select('*').eq('id', id).single();`;
      
const replaceStr = `      const { id } = req.params;
      let data, error;
      if (id === 'ecommerce-core' || id === 'pos-core') {
        error = { code: 'PGRST205' }; // Mock error to trigger fallback
      } else {
        const result = await supabase.from('products').select('*').eq('id', id).single();
        data = result.data;
        error = result.error;
      }`;

content = content.replace(targetStr, replaceStr);

fs.writeFileSync('server.ts', content);
console.log("Patched server.ts to intercept hardcoded IDs");
