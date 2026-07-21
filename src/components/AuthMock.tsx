import React, { useState, useRef, useEffect } from 'react';
import { useAuthSafe } from '../hooks/useAuthSafe';
import { LogOut, User, Package, Heart, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

// Un simple store global para el modal de auth
let openAuthModal: ((mode: 'signin' | 'signup' | 'forgot-password') => void) | null = null;

export const AuthModalProvider = ({ children }: { children?: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot-password'>('signin');
  const [email, setEmail] = useState('');
  const [password, setContraseña] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  openAuthModal = (newMode) => {
    setMode(newMode);
    setIsOpen(true);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (mode === 'forgot-password') {
      try {
        const API_URL = import.meta.env.VITE_API_URL || '/api';
        const res = await fetch(`${API_URL}/forgot-password`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Error enviando el correo');
        }
        alert(data.message || 'Se ha enviado un enlace para restablecer tu contraseña.');
        setMode('signin');
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
      return;
    }

    const endpoint = mode === 'signin' ? '/api/login' : '/api/register';
    const body = mode === 'signin' 
      ? { email, password } 
      : { email, password, full_name: fullName };

    try {
      // Usamos fetch directamente para evitar dependencias circulares con apiClient
      // o problemas si no está inicializado
      const API_URL = import.meta.env.VITE_API_URL || '/api';
      const res = await fetch(`${API_URL}${endpoint.replace('/api', '')}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Error en la autenticación');
      }

      localStorage.setItem('auth_token', data.token);
      if (mode === 'signup' && data.message) {
        alert(data.message);
      }
      window.location.reload(); // Recargamos para que toda la app tome el nuevo estado
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {children}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-xl shadow-2xl w-full max-w-md relative text-[#ededed]">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
            >
              ✕
            </button>
            
            <div className="flex justify-center mb-6">
              <img src="/solidbitlogoblack.png" alt="Solidbit Logo" className="h-8 object-contain" />
            </div>

            <h2 className="text-2xl font-bold tracking-tight mb-2 text-center text-white">
              {mode === 'signin' ? 'Iniciar Sesión' : mode === 'signup' ? 'Crear Cuenta' : 'Recuperar Contraseña'}
            </h2>
            <p className="text-center text-white/50 text-sm mb-6 font-light">
              {mode === 'signin' ? 'Accede a tu panel de control y recursos.' : mode === 'signup' ? 'Únete a nuestra plataforma de infraestructura.' : 'Ingresa tu correo para recuperar el acceso.'}
            </p>
            
            {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded mb-4 text-sm font-mono">{error}</div>}
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-mono text-white/50 mb-1 uppercase tracking-wider">Nombre Completo</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full bg-[#111] border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all placeholder:text-white/20"
                    placeholder="Ingresa tu nombre completo"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-mono text-white/50 mb-1 uppercase tracking-wider">Correo Electrónico</label>
                <input 
                  type="email" 
                  required 
                  className="w-full bg-[#111] border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all placeholder:text-white/20"
                  placeholder="nombre@empresa.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              {mode !== 'forgot-password' && (
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-mono text-white/50 uppercase tracking-wider">Contraseña</label>
                    {mode === 'signin' && (
                      <button 
                        type="button" 
                        onClick={() => { setMode('forgot-password'); setError(''); }} 
                        className="text-xs text-white/50 hover:text-white transition-colors"
                      >
                        ¿Olvidaste tu contraseña?
                      </button>
                    )}
                  </div>
                  <input 
                    type="password" 
                    required 
                    className="w-full bg-[#111] border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all placeholder:text-white/20"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setContraseña(e.target.value)}
                  />
                </div>
              )}
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-white text-black font-medium py-3 rounded-lg hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mt-2"
              >
                {loading ? 'Procesando...' : (mode === 'signin' ? 'Iniciar Sesión' : mode === 'signup' ? 'Crear Cuenta' : 'Enviar Enlace')}
              </button>
            </form>
            
            <div className="mt-6 text-center text-sm text-white/50">
              {mode === 'signin' ? (
                <p>¿No tienes una cuenta? <button onClick={() => { setMode('signup'); setError(''); }} className="text-white hover:underline transition-all">Regístrate</button></p>
              ) : mode === 'signup' ? (
                <p>¿Ya tienes una cuenta? <button onClick={() => { setMode('signin'); setError(''); }} className="text-white hover:underline transition-all">Inicia sesión</button></p>
              ) : (
                <p><button onClick={() => { setMode('signin'); setError(''); }} className="text-white hover:underline transition-all">Volver a Iniciar Sesión</button></p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};


export const SignedIn = ({ children }: { children: React.ReactNode }) => {
  const { isSignedIn } = useAuthSafe();
  return isSignedIn ? <>{children}</> : null;
};

export const SignedOut = ({ children }: { children: React.ReactNode }) => {
  const { isSignedIn } = useAuthSafe();
  return !isSignedIn ? <>{children}</> : null;
};

export const UserButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { role } = useAuthSafe();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem('auth_token');
    window.location.reload();
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
      >
        <User size={20} className="text-gray-600" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-100">
          <div className="px-4 py-2 border-b border-gray-100">
            <p className="text-sm font-medium text-gray-900 truncate">Mi Cuenta</p>
          </div>
          
          <div className="py-1 border-b border-gray-100">
            {role === 'admin' && (
              <Link 
                to="/admin" 
                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <Shield size={16} className="text-gray-400" />
                <span>Panel de Administración</span>
              </Link>
            )}
            <Link 
              to="/profile" 
              className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <User size={16} className="text-gray-400" />
              <span>Mi Perfil</span>
            </Link>
            <Link 
              to="/my-orders" 
              className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <Package size={16} className="text-gray-400" />
              <span>Mis Pedidos</span>
            </Link>
            <Link 
              to="/wishlist" 
              className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <Heart size={16} className="text-gray-400" />
              <span>Lista de Deseos</span>
            </Link>
          </div>

          <button
            onClick={handleSignOut}
            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 flex items-center gap-2 transition-colors"
          >
            <LogOut size={16} />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      )}
    </div>
  );
};

export const RedirectToSignIn = () => {
  // Cuando se monta este componente, podríamos abrir el modal, pero por ahora mostramos un mensaje
  React.useEffect(() => {
    if (openAuthModal) openAuthModal('signin');
  }, []);
  return <div>Por favor, inicia sesión...</div>;
};

export const SignInButton = ({ children, mode }: { children: React.ReactNode, mode?: string }) => {
  return <div className="cursor-pointer" onClick={() => {
    if (openAuthModal) openAuthModal('signin');
  }}>{children}</div>;
};

export const SignUpButton = ({ children, mode }: { children: React.ReactNode, mode?: string }) => {
  return <div className="cursor-pointer" onClick={() => {
    if (openAuthModal) openAuthModal('signup');
  }}>{children}</div>;
};

export const SignIn = () => {
  return <div>Iniciar Sesión Page</div>;
};

export const SignUp = () => {
  return <div>Registrarse Page</div>;
};
