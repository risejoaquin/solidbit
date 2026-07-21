const fs = require('fs');
let content = fs.readFileSync('src/pages/store/EcommerceCorePage.tsx', 'utf-8');

// We are going to completely rewrite the EcommerceCorePage to better separate Core Modules and Addons based ONLY on the user's provided features.
const newContent = `import React, { useState } from 'react';
import { StoreHeader } from '../../components/storefront/StoreHeader';
import { useQuery } from '@tanstack/react-query';
import { useApiClient } from '../../api/useApiClient';
import { SEO } from '../../components/SEO';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Monitor, Server, CreditCard, Lock, Database, Mail, X, ShieldCheck } from 'lucide-react';
import { useCart, CartDrawer } from '../../App';
import { useStoreConfig } from '../../hooks/useStoreConfig';

export function EcommerceCorePage() {
  const apiClient = useApiClient();
  const { data: store } = useStoreConfig();
  const { addItem } = useCart();
  
  const { data: product, isLoading } = useQuery({
    queryKey: ['product', '22222222-2222-2222-2222-222222222222'],
    queryFn: () => apiClient.get('/products/22222222-2222-2222-2222-222222222222')
  });

  const [addons, setAddons] = useState<Record<string, boolean>>({
    abandonedCarts: false,
    reviews: false,
    wishlist: false,
    refunds: false,
    coupons: false,
    advancedAnalytics: false
  });
  
  const [showModal, setShowModal] = useState(false);

  const basePrice = product?.price || 499.00;
  
  const addonPrices = {
    abandonedCarts: 89.00,
    reviews: 49.00,
    wishlist: 29.00,
    refunds: 99.00,
    coupons: 59.00,
    advancedAnalytics: 79.00
  };

  const calculateTotal = () => {
    let total = basePrice;
    if (addons.abandonedCarts) total += addonPrices.abandonedCarts;
    if (addons.reviews) total += addonPrices.reviews;
    if (addons.wishlist) total += addonPrices.wishlist;
    if (addons.refunds) total += addonPrices.refunds;
    if (addons.coupons) total += addonPrices.coupons;
    if (addons.advancedAnalytics) total += addonPrices.advancedAnalytics;
    return total;
  };

  const handleContinue = () => {
    setShowModal(true);
  };

  const generateJSON = () => {
    return JSON.stringify({
      product: "E-Commerce Full-Stack",
      basePrice: basePrice,
      addons: Object.entries(addons).filter(([_, v]) => v).map(([k, _]) => k),
      totalPrice: calculateTotal()
    }, null, 2);
  };

  if (isLoading) return <div className="min-h-screen bg-[#000] flex items-center justify-center text-white/50 font-mono text-sm">Cargando módulo...</div>;

  return (
    <>
      <SEO title="E-Commerce Core | Solidbit" description="Solución E-Commerce Full-Stack" />
      <div className="min-h-screen flex flex-col bg-[#000] text-[#ededed] font-sans">
        <StoreHeader backButton />
        
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-12">
          
          <div className="mb-8">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">E-Commerce Core</h1>
            <p className="text-white/60 text-lg max-w-3xl">Aplicación Full-Stack con frontend interactivo en React, backend en Express para pagos y correos, y base de datos relacional robusta en PostgreSQL (Supabase).</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* LADO IZQUIERDO */}
            <div className="lg:col-span-7 flex flex-col gap-12">
              
              {/* Preview / Mockup Live */}
              <div className="bg-[#050505] border border-white/10 rounded-2xl overflow-hidden group">
                <div className="bg-white/5 border-b border-white/10 p-3 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                  <div className="ml-4 font-mono text-xs text-white/30 flex-1 text-center">ecommerce-core-preview.solidbit.dev</div>
                </div>
                <div className="aspect-[16/9] relative overflow-hidden bg-black flex items-center justify-center p-8">
                  {/* Abstract Mockup Representation */}
                  <div className="w-full h-full border border-white/5 rounded-lg bg-[#0a0a0a] flex flex-col shadow-2xl relative">
                     <div className="h-12 border-b border-white/5 flex items-center px-6 justify-between">
                       <div className="text-white/80 font-bold text-sm">Storefront</div>
                       <div className="flex gap-4">
                         <div className="w-8 h-2 bg-white/10 rounded"></div>
                         <div className="w-8 h-2 bg-white/10 rounded"></div>
                         <div className="w-8 h-2 bg-white/10 rounded"></div>
                       </div>
                     </div>
                     <div className="flex-1 p-6 grid grid-cols-3 gap-4">
                       <div className="col-span-3 h-32 bg-white/5 rounded-lg flex items-center justify-center">
                         <div className="text-white/20 font-mono text-xs">Hero Section & Top Sellers</div>
                       </div>
                       <div className="col-span-1 h-24 bg-white/5 rounded-lg"></div>
                       <div className="col-span-1 h-24 bg-white/5 rounded-lg"></div>
                       <div className="col-span-1 h-24 bg-white/5 rounded-lg"></div>
                     </div>
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-center pb-8 opacity-0 group-hover:opacity-100 transition-opacity">
                     <a href="#" className="px-6 py-2 bg-white text-black rounded-full text-sm font-medium hover:bg-white/90">Abrir Demo Interactivo</a>
                  </div>
                </div>
              </div>

              {/* Módulos Core Incluidos */}
              <div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Server size={20} className="text-white/50" /> Módulos Core</h3>
                <p className="text-sm text-white/50 mb-6">Componentes esenciales incluidos por defecto. No pueden faltar en tu plataforma.</p>
                
                <div className="flex flex-col gap-4">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                    <h4 className="font-bold text-white mb-2 flex items-center gap-2"><Monitor size={16}/> Experiencia del Cliente (Storefront)</h4>
                    <p className="text-sm text-white/60">Hero banner, catálogo avanzado con filtros dinámicos, detalles del producto (PDP) con variantes, carrito de compras persistente, y checkout seguro con Stripe Sessions.</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                    <h4 className="font-bold text-white mb-2 flex items-center gap-2"><Lock size={16}/> Autenticación y Seguridad</h4>
                    <p className="text-sm text-white/60">Autenticación híbrida JWT, ventanas modales contextuales, verificación de identidad con enlaces mágicos por correo, y protección de rutas con roles.</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                    <h4 className="font-bold text-white mb-2 flex items-center gap-2"><Server size={16}/> Panel de Administración Base</h4>
                    <p className="text-sm text-white/60">Gestión de catálogo, control total de órdenes, gestión de categorías, perfiles de usuario, y personalización visual global del storefront.</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                    <h4 className="font-bold text-white mb-2 flex items-center gap-2"><Mail size={16}/> Correos y Notificaciones Base</h4>
                    <p className="text-sm text-white/60">Plantillas HTML para confirmación de registro, recibos de compra, actualizaciones logísticas y recuperación de contraseñas olvidadas.</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                    <h4 className="font-bold text-white mb-2 flex items-center gap-2"><Database size={16}/> Base de Datos y Arquitectura</h4>
                    <p className="text-sm text-white/60">Motor PostgreSQL (Supabase) con 8 tablas relacionales conectadas: usuarios, productos, órdenes, ítems, etc.</p>
                  </div>
                </div>
              </div>

            </div>

            {/* LADO DERECHO */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 bg-[#050505] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col gap-8 shadow-2xl">
                
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Configuración: Add-ons</h3>
                  <p className="text-sm text-white/50 mb-6">Módulos especializados que extienden las funcionalidades de tu tienda.</p>
                  
                  <div className="flex flex-col gap-3">
                    
                    <label className="flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                      <div className="pt-0.5">
                        <input type="checkbox" className="w-4 h-4 accent-white" checked={addons.abandonedCarts} onChange={(e) => setAddons({...addons, abandonedCarts: e.target.checked})} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-sm text-white">Recuperación de Carritos</span>
                          <span className="text-sm font-mono text-white/70">+${addonPrices.abandonedCarts}</span>
                        </div>
                        <div className="text-xs text-white/50">Cron-job que detecta carritos abandonados y envía correos automáticos para recuperar ventas.</div>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                      <div className="pt-0.5">
                        <input type="checkbox" className="w-4 h-4 accent-white" checked={addons.refunds} onChange={(e) => setAddons({...addons, refunds: e.target.checked})} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-sm text-white">Reembolsos Reales (Stripe)</span>
                          <span className="text-sm font-mono text-white/70">+${addonPrices.refunds}</span>
                        </div>
                        <div className="text-xs text-white/50">El administrador puede emitir un reembolso total o parcial directo a Stripe desde el Panel.</div>
                      </div>
                    </label>
                    
                    <label className="flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                      <div className="pt-0.5">
                        <input type="checkbox" className="w-4 h-4 accent-white" checked={addons.advancedAnalytics} onChange={(e) => setAddons({...addons, advancedAnalytics: e.target.checked})} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-sm text-white">Dashboard Analítico (Recharts)</span>
                          <span className="text-sm font-mono text-white/70">+${addonPrices.advancedAnalytics}</span>
                        </div>
                        <div className="text-xs text-white/50">Gráficos visuales avanzados, ingresos mensuales, ventas diarias y ticket promedio en tiempo real.</div>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                      <div className="pt-0.5">
                        <input type="checkbox" className="w-4 h-4 accent-white" checked={addons.coupons} onChange={(e) => setAddons({...addons, coupons: e.target.checked})} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-sm text-white">Marketing y Cupones</span>
                          <span className="text-sm font-mono text-white/70">+${addonPrices.coupons}</span>
                        </div>
                        <div className="text-xs text-white/50">Creación de códigos promocionales únicos, descuentos fijos o por porcentaje con límites de uso.</div>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                      <div className="pt-0.5">
                        <input type="checkbox" className="w-4 h-4 accent-white" checked={addons.reviews} onChange={(e) => setAddons({...addons, reviews: e.target.checked})} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-sm text-white">Sistema de Reseñas</span>
                          <span className="text-sm font-mono text-white/70">+${addonPrices.reviews}</span>
                        </div>
                        <div className="text-xs text-white/50">Calificaciones de estrellas y comentarios reales almacenados en la base de datos por producto.</div>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                      <div className="pt-0.5">
                        <input type="checkbox" className="w-4 h-4 accent-white" checked={addons.wishlist} onChange={(e) => setAddons({...addons, wishlist: e.target.checked})} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-sm text-white">Gestión de Lista de Deseos</span>
                          <span className="text-sm font-mono text-white/70">+${addonPrices.wishlist}</span>
                        </div>
                        <div className="text-xs text-white/50">Wishlist de usuarios persistente para separar productos preferidos en su perfil.</div>
                      </div>
                    </label>

                  </div>
                </div>

                {/* Calculadora en Vivo */}
                <div className="pt-6 border-t border-white/10">
                  <h3 className="text-sm font-mono text-white/50 mb-4 uppercase tracking-wider">Resumen de Inversión</h3>
                  <div className="flex flex-col gap-2 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Módulos Core (Licencia Base)</span>
                      <span className="font-mono">${basePrice.toFixed(2)}</span>
                    </div>
                    {addons.abandonedCarts && (
                      <div className="flex justify-between text-sm text-white/50">
                        <span>Recuperación de Carritos</span>
                        <span className="font-mono">${addonPrices.abandonedCarts.toFixed(2)}</span>
                      </div>
                    )}
                    {addons.refunds && (
                      <div className="flex justify-between text-sm text-white/50">
                        <span>Reembolsos Reales (Stripe)</span>
                        <span className="font-mono">${addonPrices.refunds.toFixed(2)}</span>
                      </div>
                    )}
                    {addons.advancedAnalytics && (
                      <div className="flex justify-between text-sm text-white/50">
                        <span>Dashboard Analítico (Recharts)</span>
                        <span className="font-mono">${addonPrices.advancedAnalytics.toFixed(2)}</span>
                      </div>
                    )}
                    {addons.coupons && (
                      <div className="flex justify-between text-sm text-white/50">
                        <span>Marketing y Cupones</span>
                        <span className="font-mono">${addonPrices.coupons.toFixed(2)}</span>
                      </div>
                    )}
                    {addons.reviews && (
                      <div className="flex justify-between text-sm text-white/50">
                        <span>Sistema de Reseñas</span>
                        <span className="font-mono">${addonPrices.reviews.toFixed(2)}</span>
                      </div>
                    )}
                    {addons.wishlist && (
                      <div className="flex justify-between text-sm text-white/50">
                        <span>Gestión de Lista de Deseos</span>
                        <span className="font-mono">${addonPrices.wishlist.toFixed(2)}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between items-end mb-6">
                    <span className="text-lg font-bold text-white">Total Estimado</span>
                    <span className="text-3xl font-bold font-mono tracking-tighter text-white">${calculateTotal().toFixed(2)}</span>
                  </div>
                  
                  <button 
                    onClick={handleContinue}
                    className="w-full py-4 bg-white text-black font-bold text-lg rounded-xl hover:bg-white/90 transition-transform active:scale-95 flex justify-center items-center gap-2"
                  >
                    Continuar con esta Configuración <ArrowRight size={20} />
                  </button>
                </div>

              </div>
            </div>

          </div>
        </main>
      </div>

      {/* Modal / Formulario con Desglose JSON */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-xl font-bold text-white">Cotización Generada</h2>
              <button onClick={() => setShowModal(false)} className="text-white/50 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1">
              <p className="text-white/70 mb-6">Esta es la configuración de tu módulo E-Commerce Core lista para ser enviada a nuestro equipo de ingeniería. Hemos empaquetado tus requerimientos en el siguiente payload:</p>
              
              <div className="bg-[#050505] p-4 rounded-xl border border-white/10 font-mono text-sm text-green-400 overflow-x-auto">
                <pre>{generateJSON()}</pre>
              </div>

              <div className="mt-8 flex flex-col gap-4">
                <p className="text-white font-medium">¿Listo para iniciar?</p>
                <div className="flex gap-4">
                  <button onClick={() => {
                    addItem({ 
                      id: 'ecommerce-core-custom', 
                      productId: '22222222-2222-2222-2222-222222222222', 
                      name: \`E-Commerce Core (Personalizado)\`, 
                      price: calculateTotal(), 
                      quantity: 1, 
                      image: product?.images?.[0] 
                    });
                    setShowModal(false);
                  }} className="flex-1 py-3 bg-white text-black rounded-lg font-semibold hover:bg-white/90 transition-colors text-center">
                    Añadir al Carrito de Soluciones
                  </button>
                  <Link to="/contact" className="flex-1 py-3 bg-transparent border border-white/20 text-white rounded-lg font-semibold hover:bg-white/10 transition-colors text-center">
                    Contactar a un Ingeniero
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <CartDrawer storeId={store?.id} themeColor="#ffffff" buttonColor="#ffffff" />
    </>
  );
}
`
fs.writeFileSync('src/pages/store/EcommerceCorePage.tsx', newContent);
console.log("Rewritten EcommerceCorePage.tsx");
