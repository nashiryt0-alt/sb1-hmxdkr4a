import { X, Trash2, ShoppingBag, Zap, Lock } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useState } from 'react';

export default function CartDrawer() {
  const { items, removeFromCart, total, isCartOpen, setIsCartOpen, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsCheckingOut(false);
    setCheckoutComplete(true);
    setTimeout(() => {
      clearCart();
      setCheckoutComplete(false);
      setIsCartOpen(false);
    }, 3000);
  };

  if (!isCartOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-zinc-950 border-l border-zinc-800 z-50 shadow-2xl shadow-purple-500/10 animate-slideInRight">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 text-purple-400" />
              <h2 className="text-xl font-bold text-white">Your Cart</h2>
              {items.length > 0 && (
                <span className="px-2 py-0.5 bg-purple-600 text-white text-xs font-bold rounded-full">
                  {items.length}
                </span>
              )}
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-lg hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5 text-zinc-400" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {checkoutComplete ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 flex items-center justify-center mb-6 animate-bounce">
                  <Zap className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">You're In!</h3>
                <p className="text-zinc-400">Check your email for instant access.</p>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingBag className="w-16 h-16 text-zinc-700 mb-4" />
                <p className="text-zinc-500 text-lg">Your cart is empty</p>
                <p className="text-zinc-600 text-sm mt-2">Add some bundles to get started</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item, index) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800/50 group hover:border-zinc-700 transition-all"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="text-3xl">{item.emoji}</div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-semibold truncate">{item.name}</h4>
                      <p className="text-purple-400 font-bold">
                        {item.price === 0 ? 'FREE' : `$${item.price}`}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && !checkoutComplete && (
            <div className="p-6 border-t border-zinc-800 space-y-4">
              <div className="flex items-center justify-between text-lg">
                <span className="text-zinc-400">Total</span>
                <span className="text-2xl font-black text-white">${total}</span>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg hover:from-purple-500 hover:to-pink-500 transition-all hover:shadow-lg hover:shadow-purple-500/30 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isCheckingOut ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Zap className="w-5 h-5" />
                    Checkout - ${total}
                  </span>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-zinc-500 text-sm">
                <Lock className="w-4 h-4" />
                Instant digital delivery
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
