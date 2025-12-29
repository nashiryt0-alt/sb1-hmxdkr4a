import { Check, ShoppingCart, Sparkles } from 'lucide-react';
import { useCart, CartItem } from '../../context/CartContext';

interface BundleCardProps {
  id: string;
  emoji: string;
  title: string;
  price: number;
  description: string;
  includes: string[];
  isFree?: boolean;
  isBestValue?: boolean;
  delay?: number;
}

export default function BundleCard({
  id,
  emoji,
  title,
  price,
  description,
  includes,
  isFree = false,
  isBestValue = false,
  delay = 0
}: BundleCardProps) {
  const { addToCart, isInCart, showAddedFeedback } = useCart();
  const inCart = isInCart(id);
  const justAdded = showAddedFeedback === id;

  const handleAddToCart = () => {
    if (!inCart) {
      const item: CartItem = { id, name: title, price, emoji };
      addToCart(item);
    }
  };

  return (
    <div
      className={`
        relative group rounded-3xl p-6 sm:p-8 transition-all duration-500 ease-out
        ${isBestValue
          ? 'bg-gradient-to-br from-purple-900/60 via-purple-800/40 to-black border-2 border-purple-500/50'
          : 'bg-gradient-to-br from-zinc-900/80 to-black border border-zinc-800/50'
        }
        hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20
        hover:border-purple-500/30
        animate-fadeInUp
      `}
      style={{ animationDelay: `${delay}ms` }}
    >
      {isBestValue && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-sm font-bold text-white flex items-center gap-1.5 shadow-lg shadow-purple-500/30">
          <Sparkles className="w-4 h-4" />
          Best Value
        </div>
      )}

      {isFree && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full text-sm font-bold text-white shadow-lg shadow-emerald-500/30">
          FREE
        </div>
      )}

      <div className="text-5xl mb-4">{emoji}</div>

      <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
        {title}
      </h3>

      <p className="text-zinc-400 text-sm sm:text-base mb-4 leading-relaxed">
        {description}
      </p>

      <div className="mb-6">
        <p className="text-xs uppercase tracking-wider text-zinc-500 mb-2 font-semibold">Includes:</p>
        <ul className="space-y-2">
          {includes.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
              <Check className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-800/50">
        <div className="text-2xl sm:text-3xl font-black text-white">
          {isFree ? (
            <span className="text-emerald-400">$0</span>
          ) : (
            <span>${price}</span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          disabled={inCart}
          className={`
            relative overflow-hidden px-5 py-3 rounded-xl font-bold text-sm sm:text-base
            transition-all duration-300 ease-out
            ${inCart
              ? 'bg-zinc-800 text-zinc-400 cursor-default'
              : isFree
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-500 hover:to-teal-500 hover:shadow-lg hover:shadow-emerald-500/30 active:scale-95'
                : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-500 hover:to-pink-500 hover:shadow-lg hover:shadow-purple-500/30 active:scale-95'
            }
          `}
        >
          <span className={`flex items-center gap-2 transition-all duration-300 ${justAdded ? 'opacity-0 scale-75' : 'opacity-100 scale-100'}`}>
            {inCart ? (
              <>
                <Check className="w-4 h-4" />
                In Cart
              </>
            ) : isFree ? (
              'Get Free Bundle'
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </>
            )}
          </span>

          {justAdded && (
            <span className="absolute inset-0 flex items-center justify-center text-white font-bold animate-bounce">
              Added!
            </span>
          )}
        </button>
      </div>

      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
}
