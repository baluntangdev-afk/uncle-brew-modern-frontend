import { fillSiteTemplate, menuStatusBadgeClass, statusBadgeClass, statusDotClass } from "../config/siteConfig";
import { useSiteConfig } from "../context/SiteConfigContext";
import DeliveryLinks from "./DeliveryLinks";

export default function Sections() {
  const { config } = useSiteConfig();

  return (
    <section className="py-24 px-4 bg-[#faf8f5] text-stone-700" aria-labelledby="offer-heading">
      <div className="max-w-6xl mx-auto">

        {/* Section heading */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#6d50a8] mb-3">What We Offer</span>
          <h2 id="offer-heading" className="text-4xl md:text-5xl font-black text-stone-900 mb-4">
            Branches &amp; menu in <span className="text-gradient">Cebu</span>
          </h2>
          <p className="text-stone-500 max-w-xl mx-auto text-base">Coffee, choco, milktea, and ice cream across Cebu.</p>
          <div className="divider max-w-xs mx-auto mt-6" />
        </div>

        <div className="mb-12 rounded-2xl overflow-hidden border border-stone-200 shadow-lg bg-white">
          <img
            src="/assets/menu-showcase.jpg"
            alt="Uncle Brew menu: Spanish Latte, Iced Black Americano, Matcha Latte, Hot Choco, Caramel Macchiato, Iced Choco, Panda Pearl Milktea"
            className="w-full h-auto block"
            loading="lazy"
            width={1003}
            height={512}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="locations">
          {/* Locations Card */}
          <article className="group relative rounded-2xl overflow-hidden glass border border-stone-200/80 hover:border-[#111111]/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/10">
            {/* Glow accent */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#111111]/10 rounded-full blur-3xl group-hover:bg-[#111111]/20 transition-all duration-500" />

            <div className="relative p-8">
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#111111] to-[#111111] flex items-center justify-center mb-6 shadow-lg shadow-black/30 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <rect x="2" y="3" width="20" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M12 3v18M2 12h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="7" cy="7.5" r="1" fill="currentColor" />
                  <circle cx="17" cy="7.5" r="1" fill="currentColor" />
                </svg>
              </div>

              <h3 className="text-2xl font-bold text-stone-900 mb-2">Uncle Brew Coffee in Cebu</h3>
              <p className="text-sm text-stone-500 mb-8 leading-relaxed">
                {fillSiteTemplate(config.branchesBlurb, config)}
              </p>

              <ul className="space-y-3 mb-8">
                {config.locations.map((c) => (
                  <li key={c.id} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 bg-stone-100/80 rounded-xl px-4 py-3 border border-stone-200/80 group-hover:border-stone-200 transition-colors">
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <span className={`shrink-0 w-2.5 h-2.5 rounded-full mt-1.5 ${statusDotClass(c.status)}`} />
                      <div className="min-w-0">
                        <div className="font-semibold text-stone-900 text-sm break-words">{c.name}</div>
                        <div className="text-xs text-stone-500 mt-0.5 break-words">{c.detail}</div>
                        {c.address && (
                          <div className="text-xs text-stone-600 mt-1 break-words">{c.address}</div>
                        )}
                      </div>
                    </div>
                    <span className={`self-start sm:self-center text-xs font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${statusBadgeClass(c.status)}`}>
                      {c.status}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="text-sm text-stone-500 leading-relaxed mb-4">
                Order on Grab or foodpanda, or visit any open branch. See the full{" "}
                <a href="/locations" className="text-[#6d50a8] hover:text-[#111111] font-semibold underline underline-offset-2">
                  Uncle Brew locations in Cebu
                </a>{" "}
                guide for hours, menus, and directions.
              </p>
              <DeliveryLinks size="sm" layout="col" className="items-start" />
            </div>
          </article>

          {/* Menu Card */}
          <article className="group relative rounded-2xl overflow-hidden glass border border-stone-200/80 hover:border-[#111111]/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/10 flex flex-col" id="menu">
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#111111]/10 rounded-full blur-3xl group-hover:bg-[#111111]/20 transition-all duration-500" />

            <div className="relative p-8 flex flex-col flex-1">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#111111] to-[#111111] flex items-center justify-center mb-6 shadow-lg shadow-black/30 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M6 3h12v2H6V3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M8 5v12a2 2 0 002 2h4a2 2 0 002-2V5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M10 9h4M10 13h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>

              <h3 className="text-2xl font-bold text-stone-900 mb-2">{config.menuTitle}</h3>
              <p className="text-sm text-stone-500 mb-6 leading-relaxed">{config.menuDescription}</p>

              {config.menuBadge && (
                <div className="mb-4">
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-bold ${menuStatusBadgeClass(
                      config.menuBadge === "Available"
                        ? "Available"
                        : config.menuBadge === "Sold Out"
                          ? "Sold Out"
                          : "Coming Soon"
                    )}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                    {config.menuBadge}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-8 flex-1 content-start">
                {config.menuItems.map((item) => (
                  <div
                    key={item.id}
                    title={item.detail || item.status}
                    className="rounded-xl overflow-hidden border border-stone-200 bg-white/70"
                  >
                    <div className="h-24 sm:h-28 w-full bg-black/40 overflow-hidden">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#4b4b4b] text-[11px] px-2 text-center">
                          {item.name}
                        </div>
                      )}
                    </div>
                    <div className="px-2.5 py-2">
                      <div className="text-xs font-semibold text-stone-900 truncate">{item.name}</div>
                      <div
                        className={`text-[10px] font-medium mt-0.5 ${
                          item.status === "Available"
                            ? "text-emerald-400"
                            : item.status === "Sold Out"
                              ? "text-stone-500"
                              : "text-[#f59e0b]"
                        }`}
                      >
                        {item.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#order"
                  className="inline-flex items-center gap-2 bg-[#111111] hover:bg-[#333333] text-white text-sm font-bold px-6 py-3 rounded-xl shadow-lg shadow-black/20 hover:shadow-black/40 transition-all duration-300 hover:-translate-y-0.5"
                >
                  Order Now
                </a>
                <a
                  href="/locations"
                  className="inline-flex items-center gap-2 glass hover:bg-stone-100 text-stone-900 text-sm font-semibold px-5 py-3 rounded-xl border border-stone-200 transition-all duration-300 hover:-translate-y-0.5"
                >
                  View Locations
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
