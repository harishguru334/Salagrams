const heroProducts = [
  { img: "https://salagrams.com/wp-content/uploads/2025/05/CULTIVATOR-320x312.jpeg",         label: "Cultivator SL-500"         },
  { img: "https://salagrams.com/wp-content/uploads/2025/05/POST-HOLE-DIGGER-231x320.jpeg",   label: "Post Hole Digger SL-2700"  },
  { img: "https://salagrams.com/wp-content/uploads/2025/05/POTATO-PLANTER-320x299.jpeg",     label: "Potato Planter SL-1600"    },
  { img: "https://salagrams.com/wp-content/uploads/2025/05/PAPER-CUP-DONA-CUM-PAPER-DISC-MACHINE-KIT-230x320.jpeg", label: "Paper Cup Machine SL-4700" },
];

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-600 text-white overflow-hidden">
      {/* BG decoration */}
      <div className="absolute inset-0 pointer-events-none select-none opacity-[0.06] text-[140px] leading-none">
        <span className="absolute top-4 left-6">🌾</span>
        <span className="absolute bottom-4 right-8">🚜</span>
        <span className="absolute top-1/2 left-1/3">🌱</span>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12">
        {/* Left text */}
        <div className="flex-1 text-center md:text-left animate-fade-in-up">
          <span className="inline-block bg-lime-400 text-green-900 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-5">
            Joshi Agro Power Pvt. Ltd. — Est. Bikaner, Rajasthan
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] mb-5">
            Modern Farming<br />
            <span className="text-lime-300">Machinery</span> &<br />
            <span className="text-lime-300">Equipment</span>
          </h1>

          <p className="text-green-100 text-base md:text-lg mb-8 max-w-lg leading-relaxed">
            Quality agricultural tools built for Indian farmers — from soil
            preparation to post-harvest processing. Trusted nationwide from
            Lunkaransar, Bikaner.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <a
              href="#products"
              className="bg-lime-400 hover:bg-lime-300 text-green-900 font-black px-8 py-3.5 rounded-xl transition text-sm shadow-xl shadow-black/20"
            >
              Shop Now 🛒
            </a>
            <a
              href="#contact"
              className="border-2 border-white/30 hover:bg-white/10 text-white font-bold px-8 py-3.5 rounded-xl transition text-sm"
            >
              Request a Quote →
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 mt-8 justify-center md:justify-start text-xs text-green-300 font-semibold">
            <span>✅ 20+ Product Models</span>
            <span>✅ Pan India Delivery</span>
            <span>✅ 30-Day Refund</span>
          </div>
        </div>

        {/* Right product grid */}
        <div className="flex-1 grid grid-cols-2 gap-3 max-w-sm w-full">
          {heroProducts.map((item) => (
            <div
              key={item.label}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-2xl overflow-hidden cursor-pointer transition group"
            >
              <div className="h-28 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-400"
                  onError={(e) => { e.target.style.display = "none"; }}
                />
              </div>
              <p className="text-[10px] font-semibold text-green-100 text-center py-2 px-2 leading-tight">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 40L60 33.3C120 27 240 13 360 10C480 7 600 13 720 18.3C840 23 960 27 1080 25C1200 23 1320 17 1380 13.7L1440 10V40H0Z" fill="#f9fafb"/>
        </svg>
      </div>
    </section>
  );
}
