const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const replacement = `  return (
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
                <p className="text-white/50 text-xs mt-1 font-mono">MXN $\${item.price.toFixed(2)}</p>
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
                <span className="font-mono">MXN $\${total.toFixed(2)}</span>
              </div>
              {isCouponActive && appliedCoupon && (
                <div className="flex justify-between text-green-400 text-sm">
                  <span>Descuento (\${appliedCoupon.code})</span>
                  <span className="font-mono">-MXN $\${currentDiscount.toFixed(2)}</span>
                </div>
              )}
            </div>
            <div className="flex justify-between items-center font-bold text-lg text-white">
              <span>Total</span>
              <span className="font-mono">MXN $\${finalTotal.toFixed(2)}</span>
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
  );`;

const targetStartStr = `  return (
    <div className="fixed inset-0 z-50 flex justify-end">`;
const targetEndStr = `    </div>
  );`;

const startIndex = code.indexOf(targetStartStr);
const endIndex = code.indexOf(targetEndStr, startIndex) + targetEndStr.length;

if (startIndex > -1 && endIndex > targetEndStr.length) {
  code = code.substring(0, startIndex) + replacement + code.substring(endIndex);
  fs.writeFileSync('src/App.tsx', code);
  console.log("Patched successfully!");
} else {
  console.log("Could not find block to patch");
}
