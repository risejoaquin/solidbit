import React, { useEffect, useState } from 'react';
import { StoreHeader } from '../../components/storefront/StoreHeader';
import { Link } from 'react-router-dom';
import { useSearchProducts } from '../../hooks/useSearchProducts';
import { useStoreConfig } from '../../hooks/useStoreConfig';
import { useCart, CartDrawer } from '../../App';
import { ArrowRight, Code, Zap, Shield, ChevronRight } from 'lucide-react';
import { SEO } from '../../components/SEO';
import { toast } from 'react-hot-toast';

export function HomePage() {
  const { data: store, isLoading: isStoreLoading } = useStoreConfig();
  const [filters, setFilters] = useState({ search: '', page: 1, pageSize: 12 });
  const { data: searchResult, isLoading: isProductsLoading } = useSearchProducts(store?.slug, filters);
  const { items, setIsCartOpen } = useCart();

  const currentStore = store || { name: 'Solidbit', config: {}, description: 'Software Solutions' };
  const currentProducts = searchResult?.data || [];
  
  if (isStoreLoading) return (
    <div className="min-h-screen bg-[#000] text-white flex items-center justify-center font-mono text-sm">
      <div className="animate-pulse flex items-center gap-2">
        <span className="w-2 h-2 bg-white rounded-full"></span>
        inicializando espacio de trabajo...
      </div>
    </div>
  );

  const posProduct = currentProducts.find((p) => p.name.toLowerCase().includes('pos')) || currentProducts[0];
  const ecommProduct = currentProducts.find((p) => p.name.toLowerCase().includes('e-comm') || p.name.toLowerCase().includes('ecommerce') || p.name.toLowerCase().includes('commerce')) || currentProducts[1];
  
  const displayProducts = [posProduct, ecommProduct].filter(Boolean);

  return (
    <>
    <SEO title="Solidbit" description={currentStore.description} />
    <div className="min-h-screen flex flex-col bg-[#000] text-[#ededed] font-sans">
      <StoreHeader />
      
      {/* Hero Section */}
      <div className="relative w-full pt-32 pb-24 px-6 flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
            Aceleradores de Software de <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">Alto Rendimiento</span>
          </h1>
        </div>
      </div>

      {/* Main Content - Solutions */}
      <main id="solutions" className="flex-1 py-12 px-6 max-w-6xl mx-auto w-full flex flex-col gap-24">
        
        {/* Core Modules */}
        <div>
          <div className="w-full">
            {isProductsLoading ? (
              <div className="py-20 text-center text-white/50 font-mono text-sm">Obteniendo módulos...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {displayProducts.map((p, idx) => (
                  <div key={p.id} className="flex flex-col">
                    <div className="mb-4 text-center">
                      <span className="text-lg font-bold tracking-tight text-white/80">
                        {idx === 0 ? 'Módulo Core 1 (POS)' : 'Módulo Core 2 (E-comm)'}
                      </span>
                    </div>
                    <SoftwareCard product={p} customLink={(p.name.toLowerCase().includes('e-commerce core') || p.name.toLowerCase().includes('ecommerce')) ? '/soluciones/ecommerce-core' : undefined} />
                  </div>
                ))}
                {displayProducts.length === 0 && (
                  <div className="col-span-1 md:col-span-2 text-center py-20 text-white/50 font-mono text-sm border border-dashed border-white/10 rounded-lg">
                    No hay soluciones disponibles en el registro actual.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Pilar Técnico */}
        <div className="text-center border-t border-b border-white/10 py-16 w-full relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white/60 mb-2">Pilar Técnico</h2>
            <p className="text-2xl md:text-3xl text-white font-medium max-w-2xl mx-auto">
              Arquitectura limpia / Cero ORMs lentos
            </p>
          </div>
        </div>

        {/* Call to Action Final */}
        <div className="text-center pb-24 pt-12 flex flex-col items-center">
           <Link 
             to="/contact" 
             className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-xl font-bold text-lg hover:bg-white/90 transition-transform hover:scale-105 shadow-xl shadow-white/10"
           >
             Agendar llamada / Demo <ArrowRight size={20} />
           </Link>
        </div>

      </main>
      
      {/* Footer */}
      <footer className="mt-auto py-16 border-t border-white/10 text-sm bg-[#000] text-white/50">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <div className="font-semibold text-white tracking-tight mb-4 flex items-center gap-2">
              <img src="/solidbitlogoblack.png" alt="Solidbit Logo" className="h-6 object-contain" />
            </div>
            <p className="text-xs leading-relaxed mb-6">
              Soluciones de software de nivel empresarial, módulos y herramientas para escalar tu infraestructura.
            </p>
            <p className="text-xs font-mono">© {new Date().getFullYear()} Solidbit.<br/>Todos los derechos reservados.</p>
          </div>
          
          <div className="flex flex-col gap-3">
            <span className="text-white font-medium mb-1">Productos</span>
            <a href="#solutions" className="hover:text-white transition-colors">Módulos Core</a>
            <a href="#solutions" className="hover:text-white transition-colors">Infraestructura</a>
            <a href="#solutions" className="hover:text-white transition-colors">Herramientas Dev</a>
            <a href="#solutions" className="hover:text-white transition-colors">Precios</a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-white font-medium mb-1">Recursos</span>
            <a href="#" className="hover:text-white transition-colors">Documentación</a>
            <a href="#" className="hover:text-white transition-colors">Casos de Estudio</a>
            <a href="#" className="hover:text-white transition-colors">Blog</a>
            <Link to="/contact" className="hover:text-white transition-colors">Soporte Técnico</Link>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-white font-medium mb-1">Legal</span>
            <Link to="/privacy" className="hover:text-white transition-colors">Privacidad</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Términos de Servicio</Link>
            <Link to="/returns" className="hover:text-white transition-colors">Reembolsos</Link>
          </div>
        </div>
      </footer>
      
      {/* Cart Drawer */}
      <CartDrawer storeId={currentStore?.id} themeColor="#ffffff" buttonColor="#ffffff" />
    </div>
    </>
  );
}

export const SoftwareCard: React.FC<{ product: any, customLink?: string }> = ({ product, customLink }) => {
  const productLink = customLink || `/product/${product.id}`;
  const { addItem } = useCart();
  const hasVariants = product.variants && product.variants.length > 0;
  const inStock = hasVariants 
    ? product.variants.some((v: any) => v.stock > 0)
    : product.stock > 0;

  return (
    <div className="group flex flex-col bg-[#0a0a0a] border border-white/10 rounded-lg overflow-hidden transition-all hover:border-white/30 hover:bg-[#111]">
      <Link to={productLink} className="relative block aspect-[16/9] overflow-hidden bg-black/50 border-b border-white/10 p-6 flex items-center justify-center">
        {product.images && product.images[0] ? (
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover rounded shadow-2xl shadow-black/50 group-hover:scale-105 transition-transform duration-700" loading="lazy" />
        ) : (
          <div className="w-full h-full bg-white/5 rounded border border-white/10 flex items-center justify-center text-white/20 font-mono text-xs">
            &lt;SinVistaPrevia /&gt;
          </div>
        )}
        {!inStock && (
          <div className="absolute top-3 right-3 bg-red-500/20 text-red-400 text-[10px] uppercase font-mono tracking-wider px-2 py-1 rounded border border-red-500/30 backdrop-blur-md">
            OBSOLETO
          </div>
        )}
      </Link>
      
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-4 mb-2">
          <Link to={productLink}>
            <h3 className="font-semibold text-lg text-white hover:text-white/80 transition-colors tracking-tight">{product.name}</h3>
          </Link>
        </div>
        
        <div className="mb-4 flex flex-wrap gap-2">
          {product.category && (
            <span className="text-[10px] font-mono text-white/40 bg-white/5 px-2 py-1 rounded border border-white/10 uppercase">
              {product.category}
            </span>
          )}
          {product.brand && (
            <span className="text-[10px] font-mono text-white/40 bg-white/5 px-2 py-1 rounded border border-white/10 uppercase">
              {product.brand}
            </span>
          )}
        </div>
        
        <p className="text-white/50 text-sm line-clamp-2 mb-6 flex-1 leading-relaxed">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
          <div className="font-mono text-white">
            <span className="text-white/50 text-xs mr-1">$</span>
            {Number(product.price).toFixed(2)}
          </div>
          
          {hasVariants ? (
            <Link 
              to={productLink}
              className="flex items-center gap-1 px-4 py-2 bg-white text-black text-sm font-medium rounded hover:bg-white/90 transition-colors"
            >
              Configurar <ChevronRight size={16} />
            </Link>
          ) : (
            <button 
              disabled={!inStock}
              onClick={() => {
                addItem({ id: product.id, productId: product.id, name: product.name, price: product.price, quantity: 1, image: product.images?.[0] });
                toast.success('Módulo añadido al carrito', {
                  style: {
                    background: '#333',
                    color: '#fff',
                  }
                });
              }}
              className="flex items-center gap-1 px-4 py-2 bg-white text-black text-sm font-medium rounded hover:bg-white/90 transition-colors disabled:opacity-50 disabled:bg-white/10 disabled:text-white"
            >
              {inStock ? 'Implementar' : 'No Disponible'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
