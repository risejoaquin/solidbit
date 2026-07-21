import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowLeft, ChevronDown } from 'lucide-react';
import { useAuthSafe as useAuth } from '../../hooks/useAuthSafe';
import { SignInButton, SignUpButton, UserButton } from '../AuthMock';
import { useCart } from '../../App';
import { useStoreConfig } from '../../hooks/useStoreConfig';

export function StoreHeader({ backButton }: { backButton?: boolean }) {
  const { data: store } = useStoreConfig();
  const { isSignedIn } = useAuth();
  const { setIsCartOpen, items } = useCart();
  
  const currentStore = store || { name: 'Solidbit', id: '1' };
  const cartItemCount = items.reduce((acc: number, item: any) => acc + item.quantity, 0);

  return (
    <div className="sticky top-0 z-50 w-full transition-all duration-300 bg-black/80 backdrop-blur-md border-b border-white/10">
      <header className="min-h-16 py-3 px-6 max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
        
        {/* Logo Section */}
        <div className="flex items-center min-w-[150px]">
          {backButton ? (
            <Link to="/" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm font-mono">
              <ArrowLeft size={16} />
              <span>&lt; Volver</span>
            </Link>
          ) : (
            <Link to="/" className="flex items-center gap-2">
              <img src="/solidbitlogoblack.png" alt="Solidbit Logo" className="h-7 hover:opacity-80 transition-opacity object-contain" />
            </Link>
          )}
        </div>

        {/* Navigation Links */}
        {!backButton && (
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-white transition-colors py-2 cursor-pointer focus:outline-none">
                Productos
                <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300">
                <div className="bg-[#111] border border-white/10 rounded-xl shadow-2xl p-2 w-48 flex flex-col">
                  <Link to="/" className="px-4 py-2 hover:bg-white/5 rounded-lg transition-colors text-white">Todas las Soluciones</Link>
                  <Link to="/" className="px-4 py-2 hover:bg-white/5 rounded-lg transition-colors text-white">Infraestructura</Link>
                  <Link to="/" className="px-4 py-2 hover:bg-white/5 rounded-lg transition-colors text-white">Seguridad</Link>
                  <Link to="/" className="px-4 py-2 hover:bg-white/5 rounded-lg transition-colors text-white">Analítica</Link>
                </div>
              </div>
            </div>
            <a href="/#about" className="hover:text-white transition-colors py-2">Empresa</a>
            <Link to="/contact" className="hover:text-white transition-colors py-2">Soporte</Link>
          </nav>
        )}

        {/* Actions */}
        <div className="flex items-center gap-4 min-w-[150px] justify-end">
          {!isSignedIn ? (
            <div className="hidden sm:flex items-center gap-2">
              <SignInButton mode="modal">
                <button className="px-4 py-2 text-sm text-white/70 hover:text-white font-medium transition-colors">
                  Iniciar Sesión
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="px-4 py-2 text-sm bg-white text-black font-medium rounded hover:bg-white/90 transition-colors">
                  Comenzar
                </button>
              </SignUpButton>
            </div>
          ) : (
            <UserButton />
          )}
          
          <div className="flex items-center gap-2 sm:ml-2 sm:border-l border-white/10 sm:pl-4">
            <Link 
              to="/wishlist" 
              className="w-9 h-9 rounded flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Heart size={18} />
            </Link>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="w-9 h-9 rounded flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-colors relative"
            >
              <ShoppingBag size={18} />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-mono font-bold bg-white text-black">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
