import { useState } from "react";
import { BADGE_STYLES } from "../data";

export default function ProductCard({ product, onAddToCart, onWishlist }) {
  const [wished,  setWished]  = useState(false);
  const [added,   setAdded]   = useState(false);
  const [imgErr,  setImgErr]  = useState(false);

  function handleAdd() {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  function handleWish() {
    if (!wished) onWishlist();
    setWished((w) => !w);
  }

  const badge = BADGE_STYLES[product.badge];

  return (
    <div className="card-hover bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col shadow-sm animate-fade-in-up">
      {/* Image */}
      <div className="relative img-zoom bg-gray-50" style={{ height: 190 }}>
        {!imgErr ? (
          <img
            src={product.img}
            alt={product.name}
            onError={() => setImgErr(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl bg-green-50">
            🌾
          </div>
        )}

        {/* Badge */}
        {product.badge && badge && (
          <span
            className="absolute top-2 left-2 text-[10px] font-black px-2.5 py-0.5 rounded-full"
            style={{ background: badge.bg, color: badge.color }}
          >
            {product.badge}
          </span>
        )}

        {/* Wish button */}
        <button
          onClick={handleWish}
          className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center text-base transition shadow-md ${
            wished
              ? "bg-red-50 text-red-500"
              : "bg-white/90 text-gray-300 hover:text-red-400"
          }`}
        >
          {wished ? "❤️" : "🤍"}
        </button>
      </div>

      {/* Info */}
      <div className="p-3.5 flex flex-col flex-1">
        <span className="text-[10px] text-green-600 font-bold mb-1 uppercase tracking-wide">
          {product.category}
        </span>
        <h3 className="text-[12px] font-bold text-gray-800 leading-snug mb-1 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-[10px] text-gray-400 mb-2 font-medium">
          Model: {product.id}
        </p>
        <p className="text-[11px] text-gray-500 leading-relaxed line-clamp-2 mb-3">
          {product.desc}
        </p>

        {/* Actions */}
        <div className="flex gap-2 mt-auto">
          <button
            onClick={handleAdd}
            className={`flex-1 py-2 rounded-xl text-[11px] font-bold transition ${
              added
                ? "bg-green-100 text-green-700"
                : "bg-green-700 hover:bg-green-800 text-white"
            }`}
          >
            {added ? "✓ Added!" : "Add to Cart"}
          </button>
          <button className="px-3 py-2 border border-gray-200 rounded-xl text-[11px] text-gray-600 hover:border-green-400 hover:text-green-700 transition font-semibold">
            Details
          </button>
        </div>
      </div>
    </div>
  );
}
