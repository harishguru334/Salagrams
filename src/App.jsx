import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import { FeaturesBar, AboutSection, ContactSection, Footer } from "./components/Sections";
import { PRODUCTS, CATEGORIES } from "./data";

function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="fixed top-20 right-4 z-50 bg-green-700 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-xl animate-toast max-w-xs">
      ✅ {message}
    </div>
  );
}

export default function App() {
  const [activeCat,  setActiveCat]  = useState("All");
  const [search,     setSearch]     = useState("");
  const [cart,       setCart]       = useState([]);
  const [cartOpen,   setCartOpen]   = useState(false);
  const [wishCount,  setWishCount]  = useState(0);
  const [toast,      setToast]      = useState(null);

  const filtered = PRODUCTS.filter((p) => {
    const matchCat    = activeCat === "All" || p.category === activeCat;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
      || p.id.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  }

  function addToCart(product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.name.slice(0, 32)}… added to cart!`);
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  const totalCartItems = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Toast message={toast} />

      <Navbar
        cartCount={totalCartItems}
        wishCount={wishCount}
        onCartOpen={() => setCartOpen(true)}
      />

      <Hero />
      <FeaturesBar />

      {/* ── Products Section ── */}
      <section id="products" className="max-w-7xl mx-auto px-4 py-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-black text-gray-800">Our Products</h2>
            <p className="text-sm text-gray-500 mt-1">
              Showing{" "}
              <strong className="text-green-700">{filtered.length}</strong>{" "}
              products
              {activeCat !== "All" && (
                <> in <strong className="text-green-700">{activeCat}</strong></>
              )}
            </p>
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍  Search by name or model number..."
            className="border-2 border-gray-200 focus:border-green-400 rounded-xl px-4 py-2.5 text-sm outline-none transition w-full md:w-72"
          />
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold border-2 transition ${
                activeCat === cat
                  ? "bg-green-700 text-white border-green-700"
                  : "bg-white text-gray-600 border-gray-200 hover:border-green-400 hover:text-green-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAddToCart={addToCart}
                onWishlist={() => setWishCount((c) => c + 1)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 text-gray-400">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-lg font-bold text-gray-500 mb-2">No products found</p>
            <p className="text-sm mb-5">Try a different keyword or category</p>
            <button
              onClick={() => { setSearch(""); setActiveCat("All"); }}
              className="text-green-700 font-bold text-sm hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>

      <AboutSection />
      <ContactSection />
      <Footer />

      <CartDrawer
        cart={cart}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
      />
    </div>
  );
}
