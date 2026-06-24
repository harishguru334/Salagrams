export default function CartDrawer({ cart, isOpen, onClose, onRemove }) {
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0 animate-slide-in" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="bg-green-700 text-white px-5 py-4 flex items-center justify-between flex-shrink-0">
          <span className="font-black text-base">🛒 Cart ({totalItems} items)</span>
          <button
            onClick={onClose}
            className="text-white hover:text-green-200 transition text-xl font-bold"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 ? (
            <div className="text-center mt-20 text-gray-400">
              <div className="text-5xl mb-4">🛒</div>
              <p className="font-bold text-gray-500 mb-1">Your cart is empty</p>
              <p className="text-sm mb-5">Add some products to get started</p>
              <button
                onClick={onClose}
                className="text-green-700 font-bold text-sm hover:underline"
              >
                Browse Products →
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 bg-gray-50 rounded-xl p-3 animate-fade-in-up"
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    onError={(e) => { e.target.style.display = "none"; }}
                    className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold text-gray-800 line-clamp-2 leading-snug">
                      {item.name}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-0.5 font-medium">{item.id}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2.5 py-0.5 rounded-full">
                        Qty: {item.qty}
                      </span>
                      <button
                        onClick={() => onRemove(item.id)}
                        className="text-[10px] text-red-400 hover:text-red-600 transition font-bold"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-gray-100 p-4 flex-shrink-0">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-500">Total Items</span>
              <span className="font-black text-gray-800">{totalItems}</span>
            </div>
            <p className="text-[10px] text-gray-400 mb-4">
              Price on request — we'll send you a personalised quote
            </p>
            <button className="w-full bg-green-700 hover:bg-green-800 text-white font-black py-3 rounded-xl transition text-sm mb-2">
              Request Quote →
            </button>
            <button
              onClick={onClose}
              className="w-full border border-gray-200 hover:border-green-300 text-gray-500 py-2.5 rounded-xl text-sm transition font-semibold"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
