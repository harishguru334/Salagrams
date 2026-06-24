import { useState } from "react";

export default function Navbar({ cartCount, wishCount, onCartOpen }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");

  const navLinks = ["Shop", "Machinery & Equipment", "New Arrivals", "Best Sellers", "Contact Us", "Request a Quote"];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      {/* Top info bar */}
      <div className="bg-green-900 text-green-200 text-xs py-1.5 px-4 flex justify-between items-center">
        <span>📍 NH-62 Near Toll Plaza, Lunkaransar, Bikaner (Raj.) 334603</span>
        <span className="hidden sm:flex gap-6">
          <span>📞 +91 8290571849</span>
          <span>✉️ JOSHIINDUSTRIESPVTLTD@GMAIL.COM</span>
        </span>
      </div>

      {/* Main navbar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Logo */}
        <div className="flex-shrink-0">
          <div className="text-2xl font-black text-green-700 tracking-tight leading-none">
            🌿 Salagrams
          </div>
          <div className="text-[9px] text-gray-400 font-medium mt-0.5">
            Brand of Joshi Agro Power Pvt. Ltd.
          </div>
        </div>

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-xl mx-6 border-2 border-green-200 rounded-xl overflow-hidden focus-within:border-green-500 transition-colors">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Search machinery, model number..."
            className="flex-1 px-4 py-2.5 text-sm outline-none bg-white"
          />
          <button className="bg-green-700 hover:bg-green-800 transition text-white px-5 text-sm font-bold">
            🔍
          </button>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-2 ml-auto">
          <IconBtn icon="🤍" label="Wishlist" count={wishCount} />
          <IconBtn icon="🛒" label="Cart" count={cartCount} onClick={onCartOpen} />
          <IconBtn icon="👤" label="Login" />
          <button
            className="md:hidden p-2 text-gray-600 hover:text-green-700 transition text-xl"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Desktop nav links */}
      <div className="hidden md:block border-t border-green-50 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 flex gap-0 overflow-x-auto">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="nav-link px-4 py-2.5 text-[12px] font-semibold text-gray-600 hover:text-green-700 transition whitespace-nowrap"
            >
              {link}
            </a>
          ))}
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white animate-fade-in-up">
          <div className="px-4 py-3">
            <div className="flex border border-green-200 rounded-xl overflow-hidden mb-3">
              <input
                type="text"
                placeholder="Search products..."
                className="flex-1 px-3 py-2 text-sm outline-none"
              />
              <button className="bg-green-700 text-white px-4 text-sm">🔍</button>
            </div>
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="block py-2.5 text-sm font-semibold text-gray-700 border-b border-gray-50 hover:text-green-700 transition"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

function IconBtn({ icon, label, count = 0, onClick }) {
  return (
    <button
      onClick={onClick}
      className="relative flex flex-col items-center px-2 py-1 text-gray-500 hover:text-green-700 transition"
    >
      <span className="text-xl">{icon}</span>
      <span className="text-[9px] font-semibold hidden sm:block">{label}</span>
      {count > 0 && (
        <span className="absolute -top-1 -right-0.5 bg-red-500 text-white text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
}
