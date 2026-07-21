const { createClient } = require('@supabase/supabase-js');

async function main() {
  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  
  const { data: store } = await supabase.from('stores').select('*').limit(1).single();
  if (!store) {
    console.log("No store found");
    return;
  }
  
  const { data, error } = await supabase
    .from('products')
    .update({ 
      price: 850,
      images: ['https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80']
    })
    .ilike('name', '%E-Commerce Core%');
    
  console.log("Updated E-Commerce core product", error || data);
}
main();
