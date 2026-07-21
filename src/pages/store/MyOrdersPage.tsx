import { StoreHeader } from '../../components/storefront/StoreHeader';
import { EmptyState } from '../../components/EmptyState';
import { CartDrawer } from '../../App';
import React from 'react';
import { useAuthSafe as useAuth } from '../../hooks/useAuthSafe';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useApiClient } from '../../api/useApiClient';
import { SEO } from '../../components/SEO';
import { useStoreConfig } from '../../hooks/useStoreConfig';
import { Package } from 'lucide-react';

export function MyOrdersPage() {
  const apiClient = useApiClient();
  const { isSignedIn } = useAuth();
  const { data: store } = useStoreConfig();

  const { data: orders, isLoading } = useQuery({
    queryKey: ['my-orders'],
    queryFn: () => apiClient.get('/orders/my'),
  });

  const resumeCheckout = useMutation({
    mutationFn: async (orderId: string) => {
      const res = await apiClient.post("/checkout", { orderId });
      return res.url;
    },
    onSuccess: (url) => {
      window.location.href = url;
    }
  });

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pagado': return 'bg-emerald-100 text-emerald-800';
      case 'empacado': return 'bg-purple-100 text-purple-800';
      case 'enviado': return 'bg-blue-100 text-blue-800';
      case 'entregado': return 'bg-teal-100 text-teal-800';
      case 'cancelado': return 'bg-red-100 text-red-800';
      case 'pendiente':
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  const themeColor = store?.config?.themeColor || '#6B705C';

  return (
    <div className="min-h-screen bg-[#000] flex flex-col font-sans">
      <SEO title="Mis Pedidos" />
      <StoreHeader />
      
      <div className="flex-1 max-w-5xl mx-auto w-full p-4 sm:p-8 flex flex-col">
        <h1 className="font-bold tracking-tight text-3xl mb-8 text-white">Mis Pedidos</h1>
        
        
        {!isSignedIn ? (
          <div className="py-20 text-center">
            <EmptyState title="Inicia sesión" description="Debes iniciar sesión para ver esta página." actionText="Volver al inicio" actionLink="/" />
          </div>
        ) : isLoading ? <p className="text-white/50">Cargando tus pedidos...</p> : (
          (!Array.isArray(orders) || orders.length === 0) ? (
            <div className="text-center py-20">
              <Package size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-white/50 text-lg">No has realizado ningún pedido todavía.</p>
              <a href="/" className="mt-4 inline-block text-white hover:underline font-medium">Continue Shopping</a>
            </div>
          ) : (
            <div className="grid gap-6">
              {orders?.map((order: any) => (
                <div key={order.id} className="bg-[#0a0a0a] p-6 rounded-2xl border border-white/10">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6 pb-4 border-b border-white/5">
                    <div>
                      <h2 className="text-lg font-bold">Pedido #{order.id.split('-')[0]}</h2>
                      <p className="text-sm text-white/50">{new Date(order.created_at).toLocaleString()}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(order.status)}`}>
                      {order.status.replace('_', ' ')}
                    </span>
                  </div>

                  {order.tracking_number && (
                    <div className="mb-6 bg-[#050505] p-4 rounded-lg border border-white/5">
                      <p className="text-sm font-bold text-white/80 mb-1">Tracking Number</p>
                      <p className="font-mono text-white/60">{order.tracking_number}</p>
                    </div>
                  )}

                  <div className="space-y-4">
                    {order.order_items?.map((item: any) => (
                      <div key={item.id} className="flex items-center gap-4">
                        {item.products?.images?.[0] ? (
                          <img src={item.products.images[0]} alt="" className="w-12 h-12 rounded object-cover border" />
                        ) : (
                          <div className="w-12 h-12 rounded bg-[#111] flex items-center justify-center text-white/40"><Package size={20}/></div>
                        )}
                        <div className="flex-1">
                          <p className="font-medium text-sm">{item.products?.name || 'Product'}</p>
                          <p className="text-xs text-white/50">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-medium text-sm">MXN ${(item.unit_price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center gap-6 font-bold text-lg">
                    {order.status === 'pendiente' ? (
                      <button 
                        onClick={() => resumeCheckout.mutate(order.id)}
                        disabled={resumeCheckout.isPending && resumeCheckout.variables === order.id}
                        className="bg-black text-white px-6 py-2 rounded-xl text-sm hover:bg-gray-800 disabled:opacity-50 transition-colors"
                      >
                        {resumeCheckout.isPending && resumeCheckout.variables === order.id ? 'Processing...' : 'Complete Payment'}
                      </button>
                    ) : <div />}
                    <div className="flex gap-6">
                      <span className="text-white/50">Total</span>
                      <span>MXN ${Number(order.total).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
      <CartDrawer storeId={store?.id} themeColor="#ffffff" buttonColor="#ffffff" />
      </div>
  );
}
