import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function StickyCart() {
  const { itemCount, setIsCartOpen, total } = useCart();

  if (itemCount === 0) return null;

  return (
    <button
      onClick={() => setIsCartOpen(true)}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-2xl shadow-purple-500/40 hover:shadow-purple-500/60 transition-all hover:scale-105 active:scale-95 animate-fadeInUp"
    >
      <div className="relative">
        <ShoppingCart className="w-5 h-5 text-white" />
        <span className="absolute -top-2 -right-2 w-5 h-5 bg-white text-purple-600 text-xs font-black rounded-full flex items-center justify-center">
          {itemCount}
        </span>
      </div>
      <span className="text-white font-bold">${total}</span>
    </button>
  );
}
