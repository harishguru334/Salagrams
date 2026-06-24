import { FEATURES } from "../data";

export function FeaturesBar() {
  return (
    <section className="bg-green-50 border-b border-green-100 py-5">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-3">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition"
          >
            <span className="text-2xl flex-shrink-0">{f.icon}</span>
            <div>
              <p className="text-[12px] font-bold text-gray-800">{f.title}</p>
              <p className="text-[10px] text-gray-500 mt-0.5">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const aboutImages = [
  "https://salagrams.com/wp-content/uploads/2025/05/POWER-HARROW.jpeg",
  "https://salagrams.com/wp-content/uploads/2025/05/RICE-TRANSPLANTER-320x256.jpeg",
  "https://salagrams.com/wp-content/uploads/2025/05/SEED-GRADER-320x320.jpeg",
  "https://salagrams.com/wp-content/uploads/2025/05/Agriculture-Harrow-Disc-Type-320x227.jpeg",
];

const stats = [
  { n: "20+",  l: "Product Models"   },
  { n: "2+",   l: "Categories"       },
  { n: "Raj.", l: "Offline Store"    },
  { n: "24×7", l: "Customer Support" },
];

export function AboutSection() {
  return (
    <section className="bg-lime-50 border-t border-lime-100 border-b">
      <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-[2] min-w-0">
          <span className="text-[10px] font-black text-green-600 uppercase tracking-widest">
            About Us
          </span>
          <h2 className="text-3xl font-black text-gray-800 mt-2 mb-4 leading-tight">
            Powering Indian Agriculture<br />Since Decades
          </h2>
          <p className="text-[14px] text-gray-600 leading-relaxed mb-3">
            Located near NH-62 Toll Plaza in Lunkaransar, Bikaner, our modern
            facility meets the rising needs of the agricultural and forestry
            sectors. At Joshi Agro Power, we drive progress through innovation,
            sustainability, and a strong focus on rural challenges.
          </p>
          <p className="text-[14px] text-gray-600 leading-relaxed mb-8">
            One of our notable offerings is the Multi-Speed Agriculture
            Rotavator — a tractor-driven rotary tillage machine that plows
            fields using a series of blades, preparing soil for planting with
            maximum efficiency.
          </p>
          <div className="flex flex-wrap gap-8">
            {stats.map((s) => (
              <div key={s.l} className="text-center">
                <div className="text-3xl font-black text-green-700">{s.n}</div>
                <div className="text-[11px] text-gray-500 mt-1 font-medium">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 grid grid-cols-2 gap-3 min-w-[240px] max-w-xs">
          {aboutImages.map((src, i) => (
            <div key={i} className="rounded-2xl overflow-hidden h-28 bg-gray-100 img-zoom">
              <img
                src={src}
                alt="product"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = "none"; }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="bg-gradient-to-br from-green-900 to-green-700 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-12 items-start">
        {/* Info */}
        <div className="flex-1 min-w-[260px]">
          <h2 className="text-3xl font-black mb-3">Get in Touch</h2>
          <p className="text-green-200 text-sm mb-7 leading-relaxed">
            Contact us for product queries, bulk orders, franchise
            opportunities, and dealer inquiries across India.
          </p>
          <div className="flex flex-col gap-4 text-[13px]">
            {[
              ["📍", "NH-62 Near Toll Plaza, Lunkaransar, Bikaner (Raj.) 334603"],
              ["📞", "+91 8290571849"],
              ["✉️", "JOSHIINDUSTRIESPVTLTD@GMAIL.COM"],
              ["🏬", "Offline Store: Rajasthan"],
            ].map(([icon, text]) => (
              <div key={text} className="flex items-start gap-3">
                <span className="text-lg flex-shrink-0">{icon}</span>
                <span className="text-green-100 break-all">{text}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-6">
            {["📘 Facebook", "📸 Instagram", "💬 WhatsApp", "🐦 Twitter"].map((s) => (
              <button
                key={s}
                className="bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold px-3 py-1.5 rounded-full border border-white/20 transition cursor-pointer"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="flex-1 min-w-[260px] bg-white/10 backdrop-blur-sm rounded-2xl p-7">
          <h3 className="text-lg font-black text-lime-300 mb-5">Request a Quote</h3>
          <div className="flex flex-col gap-3">
            {[
              { ph: "Your Full Name",    type: "text"  },
              { ph: "Phone Number",      type: "tel"   },
              { ph: "Email Address",     type: "email" },
            ].map(({ ph, type }) => (
              <input
                key={ph}
                type={type}
                placeholder={ph}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-[13px] text-white placeholder-green-300 outline-none focus:border-lime-400 transition"
              />
            ))}
            <textarea
              placeholder="Product name / Message / Quantity required"
              rows={3}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-[13px] text-white placeholder-green-300 outline-none focus:border-lime-400 transition resize-none"
            />
            <button className="w-full bg-lime-400 hover:bg-lime-300 text-green-900 font-black py-3 rounded-xl transition text-sm">
              Send Message ✉️
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

const footerSections = [
  {
    title: "Quick Links",
    items: ["Shop", "New Arrivals", "Best Sellers", "My Account", "Cart", "Checkout", "Request a Quote"],
  },
  {
    title: "Categories",
    items: ["Machinery & Equipment", "Soil Preparation", "Seeding", "Planting", "Spraying", "Post Harvest"],
  },
  {
    title: "Policies",
    items: ["Privacy Policy", "Refund Policy", "Terms & Conditions", "Multiple Branches", "Take Franchise"],
  },
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className="text-white font-black text-xl mb-1">🌿 Salagrams</div>
          <div className="text-[10px] text-gray-500 mb-3">
            Brand of Joshi Agro Power Pvt. Ltd.
          </div>
          <p className="text-[12px] leading-relaxed">
            Agricultural machinery e-commerce platform designed to enhance
            farming efficiency across India.
          </p>
        </div>
        {footerSections.map((sec) => (
          <div key={sec.title}>
            <p className="text-white font-bold text-[13px] mb-4">{sec.title}</p>
            <ul className="flex flex-col gap-2.5">
              {sec.items.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[12px] text-gray-500 hover:text-green-400 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-800 text-center py-4 text-[11px] text-gray-600">
        © 2026 Salagrams — Joshi Agro Power Pvt. Ltd. All rights reserved. |
        Built with React + Vite + Tailwind CSS
      </div>
    </footer>
  );
}
