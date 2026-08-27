import { venueFacts } from "../config/venueFacts";
import DeliveryLinks from "./DeliveryLinks";

export default function Booking() {
  const features = [
    { icon: "☕", label: "Specialty Drinks" },
    { icon: "🥐", label: "Fresh Pastries" },
    { icon: "🛍️", label: "Dine-in & Takeaway" },
    { icon: "🛵", label: "Grab & foodpanda" },
  ];

  return (
    <section
      className="relative py-24 px-4 overflow-hidden bg-[#f3ece3]"
      id="order"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(109,80,168,0.08)_0%,transparent_70%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#111111]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#111111]/50 to-transparent" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#6d50a8] mb-3">Order Your Cup</span>
          <h2 className="text-4xl md:text-5xl font-black text-stone-900 mb-4">
            Order Uncle Brew <span className="text-gradient">coffee</span>
          </h2>
          <p className="text-stone-500 max-w-lg mx-auto">
            {venueFacts.orderBlurb}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {features.map((f) => (
            <div key={f.label} className="flex items-center gap-2 glass border border-stone-200/80 rounded-full px-4 py-2 text-sm font-medium text-stone-700">
              <span>{f.icon}</span>
              {f.label}
            </div>
          ))}
        </div>

        <div className="glass border-glow rounded-3xl p-5 sm:p-8 md:p-12 text-center">
          <h3 className="text-2xl font-bold text-stone-900 mb-3">How to order</h3>
          <p className="text-stone-500 mb-4 max-w-md mx-auto leading-relaxed">
            Online orders are handled through Grab and foodpanda. Choose your nearest Uncle Brew branch in the app.
          </p>

          <DeliveryLinks className="mb-6 justify-center" />

          <p className="text-xs text-stone-500">
            Prefer to visit? Check our{" "}
            <a href="/locations" className="text-[#6d50a8] hover:text-[#111111] font-semibold underline underline-offset-2">
              branch locations
            </a>{" "}
            for hours and directions.
          </p>
        </div>
      </div>
    </section>
  );
}
