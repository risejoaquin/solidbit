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
  const config = currentStore.config || {};

  if (isStoreLoading) return (
    <div className="min-h-screen bg-[#000] text-white flex items-center justify-center font-mono text-sm">
      <div className="animate-pulse flex items-center gap-2">
        <span className="w-2 h-2 bg-white rounded-full"></span>
        inicializando espacio de trabajo...
      </div>
    </div>
  );

  return (
    <>
    <SEO title={currentStore.name} description={currentStore.description} />
    <div className="min-h-screen flex flex-col bg-[#000] text-[#ededed] font-sans">
      <StoreHeader />
      
      {/* Hero Section */}
      <div className="relative w-full pt-32 pb-24 px-6 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs font-mono text-white/70 mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Solidbit Core v2.0 ya está disponible
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
            Soluciones prefabricadas <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">listas para personalizarse.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mb-10 font-light leading-relaxed">
            Adquiere componentes de software sólidos y prefabricados que adaptamos a tus necesidades específicas. Acelera tu tiempo de comercialización sin sacrificar calidad ni escalabilidad.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button 
              onClick={() => {
                const el = document.getElementById('solutions');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-3 bg-white text-black rounded-md font-medium flex items-center gap-2 hover:bg-white/90 transition-colors"
            >
              Explorar Soluciones <ArrowRight size={18} />
            </button>
            <Link 
              to="/contact"
              className="px-8 py-3 bg-transparent border border-white/20 text-white rounded-md font-medium hover:bg-white/5 transition-colors"
            >
              Contactar Ventas
            </Link>
          </div>
        </div>
      </div>

      {/* About Us Section */}
      <section id="about" className="py-24 px-6 border-t border-white/10 bg-[#000]">
        <div className="max-w-6xl mx-auto flex flex-col gap-20">
          
          <div className="flex flex-col md:flex-row gap-12 md:items-center justify-between">
            <div className="md:w-1/2 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 w-fit text-xs font-mono text-white/70">
                ¿Quiénes Somos?
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                Ingeniería de software que impulsa el futuro.
              </h2>
              <p className="text-lg text-white/60 leading-relaxed font-light">
                En Solidbit, desarrollamos y proveemos soluciones de software prefabricadas de grado empresarial. Nuestro enfoque te permite adquirir una base tecnológica probada y robusta, que luego personalizamos para que se ajuste exactamente a las necesidades de tu modelo de negocio.
              </p>
            </div>
            <div className="md:w-5/12 bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-[50px] rounded-full -mr-10 -mt-10 pointer-events-none"></div>
               <h3 className="text-xl font-semibold mb-4 tracking-tight">¿Qué hacemos?</h3>
               <p className="text-white/60 text-sm leading-relaxed">
                 Creamos productos de software base que actúan como aceleradores para tu empresa. En lugar de empezar desde cero, adquieres una solución madura que nuestro equipo adapta, configura y extiende para que quede lista para usarse en producción.
               </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-4 p-8 rounded-2xl border border-white/10 bg-[#050505] relative overflow-hidden group hover:border-white/30 transition-colors">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <h3 className="text-2xl font-bold tracking-tight relative z-10">Nuestra Misión</h3>
              <p className="text-white/60 leading-relaxed relative z-10 font-light">
                Proveer a las organizaciones con componentes de software sólidos como una roca, que les permitan iterar más rápido y 
                operar con total confianza, eliminando la complejidad innecesaria de sus ecosistemas tecnológicos.
              </p>
            </div>
            <div className="flex flex-col gap-4 p-8 rounded-2xl border border-white/10 bg-[#050505] relative overflow-hidden group hover:border-white/30 transition-colors">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <h3 className="text-2xl font-bold tracking-tight relative z-10">Nuestra Visión</h3>
              <p className="text-white/60 leading-relaxed relative z-10 font-light">
                Convertirnos en el estándar global de excelencia en infraestructura de software, donde "Construido por Solidbit" 
                sea sinónimo universal de calidad indiscutible y resiliencia técnica a largo plazo.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Main Content - Solutions */}
      <main id="solutions" className="flex-1 py-24 px-6 max-w-6xl mx-auto w-full">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">Soluciones Disponibles</h2>
            <p className="text-white/50">Implementa nuestra infraestructura central y herramientas especializadas.</p>
          </div>
          <div className="font-mono text-xs text-white/30 border border-white/10 px-3 py-1 rounded bg-white/5">
            // ESTADO: {currentProducts.length} MÓDULOS EN LÍNEA
          </div>
        </div>
        
        <div className="w-full">
          {isProductsLoading ? (
            <div className="py-20 text-center text-white/50 font-mono text-sm">Obteniendo módulos...</div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentProducts.map((p: any) => (
                  <SoftwareCard key={p.id} product={p} />
                ))}
              </div>
              {currentProducts.length === 0 && (
                <div className="text-center py-20 text-white/50 font-mono text-sm border border-dashed border-white/10 rounded-lg">
                  No hay soluciones disponibles en el registro actual.
                </div>
              )}
            </>
          )}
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
            <p className="text-xs font-mono">© {new Date().getFullYear()} {currentStore.name}.<br/>Todos los derechos reservados.</p>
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

export const SoftwareCard: React.FC<{ product: any }> = ({ product }) => {
  const { addItem } = useCart();
  const hasVariants = product.variants && product.variants.length > 0;
  const inStock = hasVariants 
    ? product.variants.some((v: any) => v.stock > 0)
    : product.stock > 0;

  return (
    <div className="group flex flex-col bg-[#0a0a0a] border border-white/10 rounded-lg overflow-hidden transition-all hover:border-white/30 hover:bg-[#111]">
      <Link to={`/product/${product.id}`} className="relative block aspect-[16/9] overflow-hidden bg-black/50 border-b border-white/10 p-6 flex items-center justify-center">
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
          <Link to={`/product/${product.id}`}>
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
              to={`/product/${product.id}`}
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
