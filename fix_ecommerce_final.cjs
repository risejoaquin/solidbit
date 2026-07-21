const fs = require('fs');

const content = `import React, { useState } from 'react';
import { StoreHeader } from '../../components/storefront/StoreHeader';
import { SEO } from '../../components/SEO';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingCart, User, CreditCard, Settings, Ticket, ShieldAlert, X } from 'lucide-react';
import { useCart, CartDrawer } from '../../App';
import { useStoreConfig } from '../../hooks/useStoreConfig';

export function EcommerceCorePage() {
  const { data: store } = useStoreConfig();
  const { addItem } = useCart();
  
  const [design, setDesign] = useState<'standard' | 'custom'>('standard');
  const [addons, setAddons] = useState({
    coupons: false,
    legal: false
  });
  
  const [showModal, setShowModal] = useState(false);

  const basePrice = 850.00;
  const designPrice = design === 'custom' ? 500.00 : 0;
  
  const addonPrices = {
    coupons: 150.00,
    legal: 100.00
  };

  const calculateTotal = () => {
    let total = basePrice + designPrice;
    if (addons.coupons) total += addonPrices.coupons;
    if (addons.legal) total += addonPrices.legal;
    return total;
  };

  const handleContinue = () => {
    setShowModal(true);
  };

  const generateJSON = () => {
    return JSON.stringify({
      product: "Plataforma Base E-Commerce Core",
      basePrice: basePrice,
      design: design === 'custom' ? "Diseño Personalizado a Medida" : "Plantilla Estándar Limpia",
      designPrice: designPrice,
      addons: Object.entries(addons).filter(([_, v]) => v).map(([k, _]) => k),
      totalPrice: calculateTotal()
    }, null, 2);
  };

  return (
    <>
      <SEO title="E-Commerce Core | Solidbit" description="Plataforma Base E-Commerce" />
      <div className="min-h-screen flex flex-col bg-[#000] text-[#ededed] font-sans">
        <StoreHeader backButton />
        
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-12">
          
          <div className="mb-8">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">1. Plataforma Base E-Commerce <br/><span className="text-white/50 text-2xl md:text-4xl">(Features de la Solución)</span></h1>
            <p className="text-white/60 text-lg max-w-3xl">Incluye todo lo necesario para que tu tienda esté operando y vendiendo al instante. Inversión de la Licencia Base: $850 – $1,000 USD.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* LADO IZQUIERDO: LO QUE INCLUYE (CORE) */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              
              <div className="flex flex-col gap-6">
                
                {/* Storefront */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><ShoppingCart size={20} className="text-white/70" /> Tienda y Experiencia de Compra (Storefront)</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-white text-sm">Navegación Rápida y Buscador</h4>
                      <p className="text-sm text-white/60">Búsqueda en tiempo real de productos, filtros por categorías y paginación fluida.</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Detalle del Producto</h4>
                      <p className="text-sm text-white/60">Galería de imágenes, descripción, selector de variantes (tallas, colores, tipos) y estado de disponibilidad en stock.</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Sistema de Reseñas y Calificaciones</h4>
                      <p className="text-sm text-white/60">Los clientes pueden dejar comentarios e idicadores de estrellas (1 a 5) en cada producto.</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Lista de Deseos (Wishlist)</h4>
                      <p className="text-sm text-white/60">Botón para que los usuarios guarden sus productos favoritos para comprar después.</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Carrito y Recuperación de Carrito</h4>
                      <p className="text-sm text-white/60">Carrito persistente con enlace especial para recuperar carritos abandonados.</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Rastreo de Pedidos Público</h4>
                      <p className="text-sm text-white/60">Vista donde cualquier comprador puede rastrear el estado de su orden introduciendo su número de pedido.</p>
                    </div>
                  </div>
                </div>

                {/* Autenticación */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><User size={20} className="text-white/70" /> Cuentas y Autenticación de Clientes</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-white text-sm">Registro e Inicio de Sesión Seguro</h4>
                      <p className="text-sm text-white/60">Cuentas con verificación de correo electrónico y restablecimiento de contraseña.</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Perfil de Usuario</h4>
                      <p className="text-sm text-white/60">Historial de compras personal, consulta del estatus de pedidos y actualización de datos personales.</p>
                    </div>
                  </div>
                </div>

                {/* Procesamiento de Pagos */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><CreditCard size={20} className="text-white/70" /> Procesamiento de Pagos</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-white text-sm">Checkout Integrado con Stripe</h4>
                      <p className="text-sm text-white/60">Pagos procesados de forma segura con tarjeta de crédito o débito.</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Confirmación de Orden</h4>
                      <p className="text-sm text-white/60">Pantalla de éxito con resumen detallado del pedido y confirmación vía webhooks.</p>
                    </div>
                  </div>
                </div>

                {/* Backoffice */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><Settings size={20} className="text-white/70" /> Panel de Administración (Backoffice)</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-white text-sm">Dashboard Estadístico</h4>
                      <p className="text-sm text-white/60">Vista general de métricas principales (total de ventas, órdenes recientes, clientes y rendimiento).</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Gestión de Catálogo</h4>
                      <p className="text-sm text-white/60">Creación, edición y eliminación de productos y categorías.</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Gestor de Pedidos</h4>
                      <p className="text-sm text-white/60">Listado completo de órdenes con opciones para actualizar el estado del envío.</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Directorio de Clientes</h4>
                      <p className="text-sm text-white/60">Administración y consulta de usuarios registrados.</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Personalización del Sitio (Store Settings)</h4>
                      <p className="text-sm text-white/60">Control desde el panel para modificar tipografías, esquema de colores principales, forma de los botones y diseño del Banner Principal (Hero).</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* LADO DERECHO: CONFIGURACIÓN Y ADDONS */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 bg-[#050505] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col gap-8 shadow-2xl">
                
                {/* 2. DISEÑO */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">2. Opciones de Personalización de Diseño</h3>
                  
                  <div className="flex flex-col gap-3 mt-4">
                    <label className={\`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors \${design === 'standard' ? 'border-white bg-white/10' : 'border-white/10 bg-white/5 hover:border-white/30'}\`}>
                      <div className="pt-0.5">
                        <input type="radio" name="design" className="w-4 h-4 accent-white" checked={design === 'standard'} onChange={() => setDesign('standard')} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-sm text-white">Diseño Estándar (Predeterminado)</span>
                          <span className="text-sm font-mono text-green-400">\$0 USD</span>
                        </div>
                        <div className="text-xs text-white/60">Tu tienda se entrega con el diseño nativo del software. Tú nos proporcionas tu logo, paleta de colores y catálogo.</div>
                      </div>
                    </label>
                    <label className={\`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors \${design === 'custom' ? 'border-white bg-white/10' : 'border-white/10 bg-white/5 hover:border-white/30'}\`}>
                      <div className="pt-0.5">
                        <input type="radio" name="design" className="w-4 h-4 accent-white" checked={design === 'custom'} onChange={() => setDesign('custom')} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-sm text-white">Diseño Personalizado a Medida</span>
                          <span className="text-sm font-mono text-white/70">+\$500 USD</span>
                        </div>
                        <div className="text-xs text-white/60">Adaptación completa de la estructura visual y maquetación de componentes para coincidir al 100% con tu manual de marca.</div>
                      </div>
                    </label>
                  </div>
                </div>

                {/* 3. ADDONS */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">3. Módulos Adicionales Incluidos en tu Código (Add-ons)</h3>
                  <p className="text-sm text-white/50 mb-4">Estos son los componentes adicionales que ya tienes construidos en el código y que puedes ofrecer como extras para incrementar el valor de la venta.</p>
                  
                  <div className="flex flex-col gap-3">
                    
                    <label className="flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                      <div className="pt-0.5">
                        <input type="checkbox" className="w-4 h-4 accent-white" checked={addons.coupons} onChange={(e) => setAddons({...addons, coupons: e.target.checked})} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-sm text-white flex items-center gap-2"><Ticket size={14}/> Motor de Cupones y Descuentos</span>
                          <span className="text-sm font-mono text-white/70">+\${addonPrices.coupons}</span>
                        </div>
                        <div className="text-xs text-white/50">Permite al administrador crear códigos promocionales, definir límites de uso y fechas de expiración.</div>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                      <div className="pt-0.5">
                        <input type="checkbox" className="w-4 h-4 accent-white" checked={addons.legal} onChange={(e) => setAddons({...addons, legal: e.target.checked})} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-sm text-white flex items-center gap-2"><ShieldAlert size={14}/> Banner Consentimiento Cookies & Legal</span>
                          <span className="text-sm font-mono text-white/70">+\${addonPrices.legal}</span>
                        </div>
                        <div className="text-xs text-white/50">Notificación integrada de privacidad de cookies y plantillas legales completas.</div>
                      </div>
                    </label>

                  </div>
                </div>

                {/* Calculadora en Vivo */}
                <div className="pt-6 border-t border-white/10">
                  <h3 className="text-sm font-mono text-white/50 mb-4 uppercase tracking-wider">Resumen Comercial (Cotizador)</h3>
                  <div className="flex flex-col gap-2 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">1. Plataforma Base E-Commerce Core</span>
                      <span className="font-mono">\${basePrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-white/50">
                      <span>2. Diseño ({design === 'custom' ? 'A Medida' : 'Estándar Limpia'})</span>
                      <span className="font-mono">\${designPrice.toFixed(2)}</span>
                    </div>
                    {addons.coupons && (
                      <div className="flex justify-between text-sm text-white/50">
                        <span>3. Motor de Cupones y Promociones</span>
                        <span className="font-mono">+\${addonPrices.coupons.toFixed(2)}</span>
                      </div>
                    )}
                    {addons.legal && (
                      <div className="flex justify-between text-sm text-white/50">
                        <span>3. Paquete Legal & Consentimiento Cookies</span>
                        <span className="font-mono">+\${addonPrices.legal.toFixed(2)}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between items-end mb-6">
                    <span className="text-lg font-bold text-white">Total Estimado</span>
                    <span className="text-3xl font-bold font-mono tracking-tighter text-white">\${calculateTotal().toFixed(2)} <span className="text-sm font-sans font-normal text-white/50">USD</span></span>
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
              <p className="text-white/70 mb-6">Esta es la configuración de tu tienda en línea lista para ser enviada a nuestro equipo de ingeniería. Hemos empaquetado tus requerimientos en el siguiente payload:</p>
              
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
                      name: \`E-Commerce (\${design === 'custom' ? 'A Medida' : 'Estándar'})\`, 
                      price: calculateTotal(), 
                      quantity: 1, 
                      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80'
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
`;

fs.writeFileSync('src/pages/store/EcommerceCorePage.tsx', content);
console.log("Rewrote EcommerceCorePage.tsx");
