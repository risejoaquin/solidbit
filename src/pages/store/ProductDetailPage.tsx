import { StoreHeader } from '../../components/storefront/StoreHeader';
import { WishlistButton } from '../../components/storefront/WishlistButton';
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useCart, CartDrawer } from '../../App';
import { useApiClient } from '../../api/useApiClient';
import { useStoreConfig } from '../../hooks/useStoreConfig';
import { useSearchProducts } from '../../hooks/useSearchProducts';
import { SoftwareCard } from '../../pages/store/HomePage';
import { ReviewList } from '../../components/reviews/ReviewList';
import { ReviewForm } from '../../components/reviews/ReviewForm';
import { StarRating } from '../../components/reviews/StarRating';
import { useProductRating } from '../../hooks/useReviews';
import { useAuthSafe as useAuth } from '../../hooks/useAuthSafe';
import { SEO } from '../../components/SEO';
import { ShoppingBag, ArrowLeft, Terminal, Cpu } from 'lucide-react';
import { toast } from 'react-hot-toast';

export function ProductDetailPage() {
  const { id } = useParams();
  const apiClient = useApiClient();
  const { items, setIsCartOpen, addItem } = useCart();
  const { data: store, isLoading: isStoreLoading } = useStoreConfig();
  const { data: ratingData } = useProductRating(id || '');
  const { isSignedIn } = useAuth();
  
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);

  const { data: product, isLoading: isProductLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      if (!id) return null;
      const res = await apiClient.get(`/api/products/${id}`);
      return res.data;
    },
    enabled: !!id
  });

  const { data: searchResult } = useSearchProducts(store?.slug, { 
    category: product?.category, 
    pageSize: 4 
  });
  
  const similarProducts = searchResult?.data?.filter((p: any) => p.id !== product?.id).slice(0, 4) || [];

  if (isStoreLoading || isProductLoading) return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center font-mono text-sm">
      <div className="animate-pulse flex items-center gap-2">
        <span className="w-2 h-2 bg-white rounded-full"></span>
        obteniendo especificación del módulo...
      </div>
    </div>
  );

  if (!product) return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center font-mono">
      <div className="text-red-500 mb-4 border border-red-500/30 bg-red-500/10 px-4 py-2 rounded">ERR_MÓDULO_NO_ENCONTRADO</div>
      <Link to="/" className="text-white/50 hover:text-white underline decoration-white/30 hover:decoration-white transition-colors">Volver al registro</Link>
    </div>
  );

  const currentStore = store || { name: 'Solidbit', config: {}, description: '' };
  
  const hasVariants = product.variants && product.variants.length > 0;
  const inStock = hasVariants 
    ? (selectedVariant ? product.variants.find((v: any) => v.name === selectedVariant)?.stock > 0 : product.variants.some((v: any) => v.stock > 0))
    : product.stock > 0;

  const handleAddToCart = () => {
    if (hasVariants && !selectedVariant) {
      toast.error('Por favor configura las opciones de implementación primero', { style: { background: '#333', color: '#fff' }});
      return;
    }
    const itemName = hasVariants ? `${product.name} - ${selectedVariant}` : product.name;
    addItem({ id: hasVariants ? `${product.id}-${selectedVariant}` : product.id, productId: product.id, name: itemName, price: product.price, quantity: 1, image: product.images?.[0] });
    toast.success('Módulo puesto en cola para implementación', { style: { background: '#333', color: '#fff' }});
  };

  return (
    <>
      <SEO title={`${product.name} - ${currentStore.name}`} description={product.description} />
      <div className="min-h-screen flex flex-col bg-[#000] text-[#ededed] font-sans selection:bg-white/30 selection:text-white">
        
        <StoreHeader backButton />

        <main className="flex-1 p-6 max-w-6xl mx-auto w-full py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* Visual Preview */}
            <div className="flex flex-col gap-4">
              <div className="bg-[#0a0a0a] border border-white/10 aspect-video lg:aspect-square rounded-xl overflow-hidden flex items-center justify-center relative group">
                <WishlistButton productId={product.id} className="absolute top-4 right-4 z-10 p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-lg transition-colors border border-transparent hover:border-white/20" />
                
                {/* Tech background element */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0,transparent_50%)] pointer-events-none"></div>
                
                {product.images && product.images[selectedImageIndex] ? (
                  <img src={product.images[selectedImageIndex]} alt={product.name} className="w-full h-full object-cover shadow-2xl transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                ) : (
                  <div className="flex flex-col items-center gap-4 text-white/20 font-mono">
                    <Terminal size={48} strokeWidth={1} />
                    <span>&lt;Vista Previa No Disponible /&gt;</span>
                  </div>
                )}
              </div>
              
              {/* Thumbnails */}
              {product.images && product.images.length > 1 && (
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
                  {product.images.map((img: string, idx: number) => (
                    <button 
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border transition-all ${selectedImageIndex === idx ? 'border-white opacity-100 scale-100' : 'border-white/10 opacity-50 hover:opacity-100 scale-95 hover:scale-100'}`}
                    >
                      <img src={img} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details & Specs */}
            <div className="flex flex-col justify-start">
              
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {product.category && (
                  <span className="text-xs font-mono text-white/50 bg-white/5 border border-white/10 px-2 py-1 rounded uppercase tracking-wider">
                    {product.category}
                  </span>
                )}
                {product.brand && (
                  <span className="text-xs font-mono text-white/50 bg-white/5 border border-white/10 px-2 py-1 rounded uppercase tracking-wider">
                    {product.brand}
                  </span>
                )}
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight leading-tight">{product.name}</h1>
              
              {ratingData && ratingData.count > 0 && (
                <div className="flex items-center gap-3 mb-8 bg-white/5 self-start px-3 py-1.5 rounded-full border border-white/10">
                  <StarRating rating={ratingData.average} color="#ffffff" size={14} />
                  <span className="text-xs font-mono text-white/70">{ratingData.average.toFixed(1)} / {ratingData.count} reseña(s)</span>
                </div>
              )}

              <div className="font-mono text-3xl font-medium mb-8 flex items-baseline gap-2">
                <span className="text-white/40 text-lg">$</span>
                {Number(product.price).toFixed(2)}
                <span className="text-white/30 text-xs ml-2 tracking-wider">/ LICENCIA</span>
              </div>
              
              <div className="prose prose-invert prose-sm md:prose-base mb-10 max-w-none">
                <p className="text-white/70 leading-relaxed font-light">{product.description}</p>
              </div>
              
              {/* Variants Selector */}
              {hasVariants && (
                <div className="mb-10 p-6 rounded-xl border border-white/10 bg-[#050505]">
                  <label className="flex items-center gap-2 text-xs font-mono mb-4 uppercase tracking-widest text-white/50">
                    <Cpu size={14} /> Parámetros de configuración
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {product.variants.map((v: any, idx: number) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedVariant(v.name)}
                        disabled={v.stock <= 0}
                        className={`px-4 py-3 rounded-lg border text-sm font-medium transition-all
                          ${selectedVariant === v.name ? 'border-white bg-white text-black' : 'border-white/10 text-white/60 hover:border-white/30 hover:bg-white/5'}
                          ${v.stock <= 0 ? 'opacity-30 cursor-not-allowed line-through' : ''}
                        `}
                      >
                        {v.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {!inStock && (
                <div className="mb-8 p-4 bg-red-500/10 text-red-400 rounded-lg font-mono text-sm border border-red-500/20 flex items-center gap-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  RECURSO NO DISPONIBLE
                </div>
              )}
              
              <button 
                onClick={handleAddToCart}
                disabled={!inStock}
                className="group relative px-8 py-4 bg-white text-black text-lg font-medium rounded-xl transition-all hover:bg-white/90 active:scale-[0.98] disabled:opacity-50 disabled:bg-white/10 disabled:text-white disabled:cursor-not-allowed w-full overflow-hidden"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-black/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span className="relative flex items-center justify-center gap-2">
                  {inStock ? 'Implementar Solución' : 'Implementación Bloqueada'}
                </span>
              </button>
            </div>
          </div>

          {/* Similar Modules */}
          {similarProducts.length > 0 && (
            <div className="mt-32 pt-16 border-t border-white/10">
              <h2 className="text-2xl font-bold mb-8 tracking-tight flex items-center gap-3">
                Arquitectura Relacionada <span className="font-mono text-xs font-normal text-white/30 border border-white/10 px-2 py-1 rounded bg-white/5">{similarProducts.length} ENCONTRADOS</span>
              </h2>
              <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {similarProducts.map((p: any) => (
                  <SoftwareCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}

          {/* Reviews */}
          <div className="mt-32 pt-16 border-t border-white/10">
            <h2 className="text-2xl font-bold mb-8 tracking-tight">Comentarios del Sistema</h2>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-12 xl:gap-20">
              <div className="xl:col-span-2">
                <ReviewList productId={product.id} themeColor="#ffffff" />
              </div>
              <div className="xl:sticky xl:top-24 h-fit">
                {isSignedIn ? (
                  <ReviewForm productId={product.id} themeColor="#ffffff" />
                ) : (
                  <div className="p-8 rounded-xl border border-white/10 bg-[#050505] text-center flex flex-col items-center justify-center min-h-[200px]">
                    <Terminal size={32} className="text-white/20 mb-4" />
                    <p className="text-white/50 font-mono text-sm">Se requiere autenticación para enviar comentarios.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

        </main>
        
        <CartDrawer storeId={currentStore?.id} themeColor="#ffffff" buttonColor="#ffffff" />
      </div>
    </>
  );
}
