const { createClient } = require('@supabase/supabase-js');

async function main() {
  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  
  const { data, error } = await supabase
    .from('products')
    .delete()
    .ilike('name', '%POS Core%');
    
  console.log("Deleted POS Core product", error || data);
}
main();
