import { SignIn, SignUp } from './components/AuthMock';

import { PrivacyPolicyPage } from './pages/legal/PrivacyPolicyPage';
import { TermsAndConditionsPage } from './pages/legal/TermsAndConditionsPage';
import { ReturnPolicyPage } from './pages/legal/ReturnPolicyPage';
import { ContactPage } from './pages/legal/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { CookieConsent } from './components/CookieConsent';
import { useAuthSafe as useAuth } from './hooks/useAuthSafe';
import { RecoverCartPage } from './pages/store/RecoverCartPage';
import { VerifyEmailPage } from './pages/store/VerifyEmailPage';
import { WishlistPage } from './pages/store/WishlistPage';
import { ThemeProvider } from './components/ThemeProvider';
import { useValidateCoupon } from './hooks/useCoupon';
import { CouponsPage } from './pages/admin/CouponsPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ProductDetailPage } from './pages/store/ProductDetailPage';
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Routes, Route, Outlet, Link, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider, useQuery, useMutation, QueryCache, MutationCache } from '@tanstack/react-query';
import { SignedIn, SignedOut, RedirectToSignIn, UserButton, AuthModalProvider, SignInButton } from './components/AuthMock';
import { useUserSafe as useUser } from './hooks/useUserSafe';
import React, { useEffect, useState, Component, ErrorInfo, ReactNode } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { ProductsPage } from './pages/admin/ProductsPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminCustomersPage } from './pages/admin/AdminCustomersPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';
import { AdminCategoriesPage } from './pages/admin/AdminCategoriesPage';
import { HomePage } from './pages/store/HomePage';
import { EcommerceCorePage } from './pages/store/EcommerceCorePage';
import { ProfilePage } from './pages/store/ProfilePage';
import { TrackOrderPage } from './pages/store/TrackOrderPage';
import { MyOrdersPage } from './pages/store/MyOrdersPage';
import { CheckoutSuccessPage } from './pages/store/CheckoutSuccessPage';
import { ResetPasswordPage } from './pages/store/ResetPasswordPage';
import { useCheckout } from './hooks/useCheckout';
import { useApiClient } from './api/useApiClient';
import type { Product, StoreConfig } from './types';

const queryClient = new QueryClient({
  mutationCache: new MutationCache({
    onError: (error: any) => toast.error(error.message || 'Something went wrong'),
    onSuccess: () => toast.success('Action successful')
  }),
  queryCache: new QueryCache({
    onError: (error: any) => toast.error(error.message || 'Failed to fetch data')
  })
});
type CartItem = {
  id: string;
  productId?: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
};

type CartContextType = {
  items: CartItem[];
  addItem: (product: any) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
  total: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
};

const CartContext = React.createContext<CartContextType | null>(null);

function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addItem = (product: any) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1, image: i.image || product.image || product.images?.[0] } : i);
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, quantity: 1, image: product.image || product.images?.[0] }];
    });
    setIsCartOpen(true);
  };

  const removeItem = (id: string) => setItems(prev => prev.filter(i => i.id !== id));
  const updateQuantity = (id: string, qty: number) => {
    if (qty < 1) return removeItem(id);
    setItems(prev => prev.map(i => i.id === id ? { ...i, quantity: qty } : i));
  };
  const clearCart = () => setItems([]);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, total, isCartOpen, setIsCartOpen }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = React.useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
}

function StoreCreationForm({ onCreated }: { onCreated: () => void }) {
  const apiClient = useApiClient();
  const [name, setName] = useState('');
  const createStore = useMutation({
    mutationFn: (storeName: string) => apiClient.post('/stores', { name: storeName }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-store'] });
      onCreated();
    },
  });

  return (
    <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-8">
      <div className="bg-white p-10 rounded-[32px] border border-[#F0EFE9] text-center shadow-sm max-w-md w-full">
        <h1 className="font-serif text-3xl text-[var(--color-text)] mb-2">Crea tu Tienda</h1>
        <p className="text-[var(--color-secondary)] text-sm mb-8">Configura tu tienda para empezar a vender.</p>
        <form onSubmit={(e) => { e.preventDefault(); createStore.mutate(name); }}>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nombre de la Tienda"
            className="w-full mb-6 p-3 rounded-xl border border-[#E5E5E1] bg-[var(--color-background)] outline-none focus:border-[var(--color-primary)] transition-colors"
          />
          <button 
            type="submit" 
            disabled={createStore.isPending}
            className="w-full bg-[var(--color-primary)] text-white font-bold text-sm px-6 py-3 rounded-xl hover:bg-[#5a5e4d] transition-colors disabled:opacity-50"
          >
            {createStore.isPending ? 'Creating...' : 'Crear Tienda'}
          </button>
        </form>
      </div>
    </div>
  );
}

function AdminProtectedRoute({ children }: { children: React.ReactNode }) {
  const apiClient = useApiClient();
  const { role } = useAuth();
  const { data, isLoading, error } = useQuery({
    queryKey: ['admin-store'],
    queryFn: () => apiClient.get('/admin/store'),
    enabled: role === 'admin'
  });

  if (role !== 'admin') {
    return <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center text-red-500">Acceso Denegado. Solo administradores.</div>;
  }

  if (isLoading) return <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">Cargando administración...</div>;
  if (error) return <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center text-red-500">Error al cargar la información de la tienda.</div>;

  if (data && !data.hasStore) {
    return <StoreCreationForm onCreated={() => queryClient.invalidateQueries({ queryKey: ['admin-store'] })} />;
  }

  return <>{children}</>;
}

// --- Placeholders for Pages ---

export function CartDrawer({ storeId, themeColor, buttonColor }: { storeId?: string, themeColor: string, buttonColor?: string }) {
  const { items, removeItem, updateQuantity, total, isCartOpen, setIsCartOpen } = useCart();
  const { isSignedIn } = useAuth();
  
  const [couponCode, setCouponCode] = React.useState('');
  const [appliedCoupon, setAppliedCoupon] = React.useState<any | null>(null);
  
  const checkout = useCheckout(storeId);

  if (!isCartOpen) return null;

    let currentDiscount = 0;
  let isCouponActive = false;
  if (appliedCoupon) {
    if (!appliedCoupon.min_order_amount || total >= appliedCoupon.min_order_amount) {
      isCouponActive = true;
      if (appliedCoupon.discount_type === 'percentage') {
        currentDiscount = (total * appliedCoupon.discount_value) / 100;
      } else {
        currentDiscount = appliedCoupon.discount_value;
      }
    }
  }
  const finalTotal = Math.max(0, total - currentDiscount);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)}></div>
      <div className="relative w-full max-w-md bg-[#050505] border-l border-white/10 h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300 text-[#ededed]">
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <h2 className="font-mono text-xl font-bold tracking-tight">Tu Carrito</h2>
          <button onClick={() => setIsCartOpen(false)} className="text-white/50 hover:text-white transition-colors text-xl">&times;</button>
        </div>
        <div className="flex-1 overflow-auto p-6 flex flex-col gap-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 opacity-50">
              <span className="material-symbols-outlined text-4xl font-light">shopping_bag</span>
              <p className="font-mono text-sm">Tu carrito está vacío.</p>
            </div>
          ) : items.map(item => (
            <div key={item.id} className="flex gap-4 items-center group">
              {item.image ? (
                <img src={item.image} alt={item.name}  className="w-16 h-16 object-cover rounded-lg border border-white/10" loading="lazy" />
              ) : (
                <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-white/20">terminal</span>
                </div>
              )}
              <div className="flex-1">
                <h4 className="font-semibold text-sm text-white">{item.name}</h4>
                <p className="text-white/50 text-xs mt-1 font-mono">MXN $${item.price.toFixed(2)}</p>
                <div className="flex items-center gap-3 mt-3">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 flex items-center justify-center border border-white/20 rounded text-white/70 hover:bg-white/10 transition-colors hover:text-white">-</button>
                  <span className="text-xs font-mono font-medium w-4 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 flex items-center justify-center border border-white/20 rounded text-white/70 hover:bg-white/10 transition-colors hover:text-white">+</button>
                </div>
              </div>
              <button onClick={() => removeItem(item.id)} className="text-white/20 hover:text-red-400 transition-colors p-2">
                <span className="material-symbols-outlined text-xl">delete</span>
              </button>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-black flex flex-col gap-4">
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="CÓDIGO_PROMOCIONAL" 
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                className="flex-1 bg-[#111] border border-white/20 text-white rounded-lg px-3 py-2 text-xs font-mono focus:outline-none focus:border-white/50"
                id="coupon-input"
              />
              <button 
                onClick={async () => {
                  if (!couponCode) return;
                  try {
                    const res = await fetch('/api/coupons/validate', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ code: couponCode, storeId, orderTotal: total })
                    });
                    const data = await res.json();
                    if (data.error) {
                      alert(data.error);
                      setAppliedCoupon(null);
                    } else {
                      setAppliedCoupon(data.coupon);
                    }
                  } catch (e) {
                    alert('Error al validar el cupón');
                  }
                }}
                className="px-4 py-2 bg-white/10 text-white rounded-lg text-xs font-medium hover:bg-white/20 transition-colors"
              >
                Aplicar
              </button>
            </div>
            
            <div className="flex flex-col gap-1 border-b border-white/10 pb-4">
              <div className="flex justify-between text-white/60 text-sm">
                <span>Subtotal</span>
                <span className="font-mono">MXN $${total.toFixed(2)}</span>
              </div>
              {isCouponActive && appliedCoupon && (
                <div className="flex justify-between text-green-400 text-sm">
                  <span>Descuento (${appliedCoupon.code})</span>
                  <span className="font-mono">-MXN $${currentDiscount.toFixed(2)}</span>
                </div>
              )}
            </div>
            <div className="flex justify-between items-center font-bold text-lg text-white">
              <span>Total</span>
              <span className="font-mono">MXN $${finalTotal.toFixed(2)}</span>
            </div>
            
            <div className="mt-2">
              {!isSignedIn ? (
                <SignInButton mode="modal">
                  <button className="w-full bg-white text-black font-medium py-3 rounded-lg hover:bg-white/90 transition-colors">
                    Iniciar Sesión para Continuar
                  </button>
                </SignInButton>
              ) : (
                <button 
                  onClick={() => checkout.mutate(items)}
                  disabled={checkout.isPending}
                  className="w-full bg-white text-black font-medium py-3 rounded-lg hover:bg-white/90 disabled:opacity-50 transition-colors"
                >
                  {checkout.isPending ? 'Procesando...' : 'Proceder al Pago'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function AdminLayout() { 
  const { user } = useUser();
  const location = useLocation();

  const navItemClass = (path: string) => {
    const isActive = location.pathname === path;
    return `px-4 py-3 rounded-xl text-sm font-medium md:mb-1 whitespace-nowrap transition-all cursor-pointer block ${isActive ? 'bg-[var(--color-primary)] text-white' : 'text-[var(--color-primary)] hover:bg-gray-50'}`;
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[var(--color-background)] font-sans text-[var(--color-text)]">
      <aside className="w-full md:w-[260px] md:min-h-screen bg-white border-b md:border-b-0 md:border-r border-[#E5E5E1] py-6 md:py-10 px-6 flex flex-col shrink-0">
        <div className="mb-12">
          <h1 className="font-serif text-2xl font-bold text-[var(--color-primary)]">Terra & Tide</h1>
          <p className="text-[10px] uppercase tracking-widest opacity-50 font-bold mt-1">Store Management v.1.0</p>
        </div>
        <nav className="flex-1 flex flex-row overflow-x-auto md:flex-col md:overflow-visible gap-2 md:gap-0 pb-2 md:pb-0">
          <Link to="/admin" className={navItemClass('/admin')}>Dashboard</Link>
          <Link to="/admin/products" className={navItemClass('/admin/products')}>Productos</Link>
          <Link to="/admin/categories" className={navItemClass('/admin/categories')}>Categorías</Link>
          <Link to="/admin/coupons" className={navItemClass('/admin/coupons')}>Cupones</Link>
          <Link to="/admin/orders" className={navItemClass('/admin/orders')}>Pedidos</Link>
          <Link to="/admin/customers" className={navItemClass('/admin/customers')}>Clientes</Link>
          <Link to="/admin/settings" className={navItemClass('/admin/settings')}>Configuración</Link>
        </nav>
        <div className="mt-auto pt-6 border-t border-[#E5E5E1]">
          <div className="flex items-center gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--color-secondary)]"></div>
                <div>
                  <p className="text-sm font-bold">{user?.fullName || 'Elena Moss'}</p>
                  <p className="text-[11px] opacity-60">Store Owner • {user?.id?.slice(0,8) || 'Admin'}</p>
                </div>
              </div>
          </div>
        </div>
      </aside>
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-auto min-h-[5rem] px-4 sm:px-10 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E1] bg-white/30 shrink-0">
          <h2 className="font-serif text-xl">Dashboard Overview</h2>
          <div className="flex gap-4">
            <button onClick={() => {
              toast.promise(queryClient.invalidateQueries(), {
                loading: 'Syncing catalog...',
                success: 'Catalog synced successfully!',
                error: 'Failed to sync catalog'
              });
            }} className="px-4 py-2 bg-white border border-[#E5E5E1] rounded-full text-xs font-bold hover:bg-gray-50 transition-colors">Sync Catalog</button>
            <button onClick={() => window.open('/', '_blank')} className="px-6 py-2 bg-[var(--color-primary)] text-white rounded-full text-xs font-bold shadow-lg shadow-[var(--color-primary)]/20 hover:bg-[#5a5e4d] transition-colors">View Live Store</button>
          </div>
        </header>
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}


export default function App() {
  const routerContent = (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          {/* Public Storefront */}
          <Route path="/" element={<HomePage />} />
          <Route path="/recover" element={<RecoverCartPage />} />
          <Route path="/verify-email" element={<VerifyEmailPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsAndConditionsPage />} />
          <Route path="/returns" element={<ReturnPolicyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/sign-in/*" element={<SignIn />} />
          <Route path="/sign-up/*" element={<SignUp />} />
          <Route path="*" element={<NotFoundPage />} />
  
          <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/soluciones/ecommerce-core" element={<EcommerceCorePage />} />
          <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/track" element={<TrackOrderPage />} />
          <Route path="/my-orders" element={<MyOrdersPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          
          {/* Admin Panel */}
          <Route path="/admin" element={
            <>
              <SignedIn>
                <AdminProtectedRoute>
                  <AdminLayout />
                </AdminProtectedRoute>
              </SignedIn>
              <SignedOut><RedirectToSignIn /></SignedOut>
            </>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="categories" element={<AdminCategoriesPage />} />
            <Route path="coupons" element={<CouponsPage />} />
            <Route path="orders" element={<AdminOrdersPage />} />
            <Route path="customers" element={<AdminCustomersPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>
        </Routes>
      </CartProvider>
      <CookieConsent />
    </BrowserRouter>
  );

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          {routerContent}
          <Toaster position="bottom-right" />
          <AuthModalProvider>{null}</AuthModalProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}
