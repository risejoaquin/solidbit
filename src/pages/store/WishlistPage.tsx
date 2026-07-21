import { EmptyState } from '../../components/EmptyState';
import React from 'react';
import { useAuthSafe as useAuth } from '../../hooks/useAuthSafe';
import { useWishlist } from '../../hooks/useWishlist';
import { useCart, CartDrawer } from '../../App';
import { Link } from 'react-router-dom';
import { StoreHeader } from '../../components/storefront/StoreHeader';
import { Trash2, ShoppingBag } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { SEO } from '../../components/SEO';
import { useStoreConfig } from '../../hooks/useStoreConfig';

export function WishlistPage() {
  const { data: wishlistItems, isLoading, removeFromWishlist } = useWishlist();
  const { addItem } = useCart();
  const { data: store } = useStoreConfig();

  const { isSignedIn } = useAuth();
  const themeColor = store?.config?.themeColor || '#6B705C';

  return (
    <>
      <SEO title="Lista de Deseos" />
      <div className="min-h-screen flex flex-col bg-[#000] text-[#ededed] font-sans">
        <StoreHeader backButton />
        <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-8 py-8 sm:py-12">
          <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white">Mi Lista de Deseos</h1>
          <Link to="/" className="text-sm font-medium text-white hover:text-white/80 transition-colors underline decoration-white/30 hover:decoration-white">Seguir Comprando</Link>
        </div>

        
        {!isSignedIn ? (
          <div className="py-20 text-center">
            <EmptyState title="Inicia sesión" description="Debes iniciar sesión para ver esta página." actionText="Volver al inicio" actionLink="/" />
          </div>
        ) : isLoading ? (
          <div className="py-20 text-center opacity-50">Cargando lista de deseos...</div>
        ) : (!Array.isArray(wishlistItems) || wishlistItems.length === 0) ? (
          <EmptyState title="Tu lista de deseos está vacía" description="Guarda los artículos que te gustan y aparecerán aquí." actionText="Explorar Productos" actionLink="/" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {wishlistItems.map((product: any) => (
              <div key={product.id} className="group overflow-hidden flex flex-col bg-[#0a0a0a] border border-white/5 rounded-xl transition-shadow hover:shadow-lg">
                <Link to={`/product/${product.id}`} className="aspect-square bg-[#050505] overflow-hidden relative block">
                  {product.images && product.images[0] ? (
                    <img src={product.images[0]} alt={product.name}  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-300">Sin Imagen</div>
                  )}
                </Link>
                <div className="p-4 flex flex-col flex-1">
                  <Link to={`/product/${product.id}`}><h3 className="font-bold text-base mb-1 line-clamp-1 hover:underline text-white">{product.name}</h3></Link>
                  <p className="font-semibold text-lg mb-4" style={{ color: themeColor }}>MXN ${Number(product.price).toFixed(2)}</p>
                  
                  <div className="flex gap-2 mt-auto">
                    <button 
                      onClick={() => {
                        addItem({ id: product.id, productId: product.id, name: product.name, price: product.price, quantity: 1, image: product.images?.[0] });
                        toast.success('Añadido al carrito');
                      }}
                      className="flex-1 flex items-center justify-center gap-2 py-2 text-white text-sm font-medium rounded-lg transition-opacity hover:opacity-90 active:scale-95" 
                      style={{ backgroundColor: themeColor }}
                    >
                      <ShoppingBag size={16} /> Añadir al Carrito
                    </button>
                    <button 
                      onClick={() => {
                        removeFromWishlist(product.id);
                        toast.success('Eliminado de la lista de deseos');
                      }}
                      className="p-2 border border-white/10 rounded-lg text-white/40 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-colors"
                      title="Remove"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        </div>
        <CartDrawer storeId={store?.id} themeColor="#ffffff" buttonColor="#ffffff" />
      </div>
    </>
  );
}
