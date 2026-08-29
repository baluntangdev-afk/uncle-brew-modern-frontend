import DeliveryLinks from "../components/DeliveryLinks";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { fillSiteTemplate, phoneTelHref } from "../config/siteConfig";
import { venueFacts } from "../config/venueFacts";
import { useSiteConfig } from "../context/SiteConfigContext";

export default function LocationsPage() {
  const { config } = useSiteConfig();
  const facts = [
    { label: "Branches", value: config.branchesCount },
    { label: "Menu", value: "4 types" },
    { label: "Open daily", value: config.hoursLabel.replace(/ daily$/i, "") },
    { label: "Call", value: config.phoneDisplay },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900 overflow-x-hidden">
      <a
        href="#locations-main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#111111] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to content
      </a>
      <Header />
      <main id="locations-main" className="flex-1 pt-24 pb-16 px-4">
        <article className="max-w-4xl mx-auto">
          <header className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#6d50a8] mb-3">
              Locations
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-stone-900 mb-4 leading-tight">
              Uncle Brew in <span className="text-gradient">Cebu</span>
            </h1>
            <p className="text-stone-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {fillSiteTemplate(config.branchesBlurb, config)} Order on Grab or foodpanda, or visit in person.
            </p>
          </header>

          <section
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-12"
            aria-label="Uncle Brew quick facts"
          >
            {facts.map((item) => (
              <div
                key={item.label}
                className="glass border border-stone-200/80 rounded-2xl px-3 py-4 text-center"
              >
                <div className="text-lg sm:text-xl font-black text-stone-900 break-words">{item.value}</div>
                <div className="text-[10px] sm:text-xs text-stone-500 mt-1 uppercase tracking-wide">
                  {item.label}
                </div>
              </div>
            ))}
          </section>

          <section className="space-y-6 mb-14" aria-labelledby="locations-heading">
            <h2 id="locations-heading" className="text-2xl sm:text-3xl font-black text-stone-900">
              Uncle Brew branches across Cebu
            </h2>
            {config.locations.map((loc) => {
              const extra = venueFacts.locations.find((item) => item.id === loc.id);
              const details = extra?.details.map((line) => fillSiteTemplate(line, config)) ?? [
                loc.detail,
              ].filter(Boolean);
              return (
                <section
                  key={loc.id}
                  id={loc.id}
                  className="glass border border-stone-200/80 rounded-2xl p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-stone-900">{loc.name}</h3>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/10 text-stone-600">
                      {loc.status}
                    </span>
                  </div>
                  {extra?.city && <p className="text-sm text-stone-500 mb-3">{extra.city}</p>}
                  {loc.address && (
                    <p className="text-sm text-stone-700 mb-3 flex items-start gap-2">
                      <svg className="w-4 h-4 shrink-0 mt-0.5 text-[#6d50a8]" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <path d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" stroke="currentColor" strokeWidth="1.5" />
                        <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                      <span>{loc.address}</span>
                    </p>
                  )}
                  <p className="text-stone-500 leading-relaxed mb-5">
                    {extra?.summary
                      ? fillSiteTemplate(extra.summary, config)
                      : loc.detail}
                  </p>
                  {details.length > 0 && (
                    <ul className="space-y-2 mb-6">
                      {details.map((detail) => (
                        <li key={detail} className="flex gap-2 text-sm text-stone-700">
                          <span className="text-[#6d50a8] font-bold" aria-hidden>
                            •
                          </span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {loc.status === "Open" && (
                    <div className="flex flex-col gap-3">
                      <DeliveryLinks size="sm" layout="col" className="items-start" />
                      <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={phoneTelHref(config.phoneDisplay)}
                        className="inline-flex items-center justify-center glass border border-stone-200 hover:bg-stone-100 text-stone-900 font-semibold px-6 py-3 rounded-xl text-sm"
                      >
                        Call {config.phoneDisplay}
                      </a>
                      {loc.id === "minglanilla" && (
                        <a
                          href="/locations/minglanilla"
                          className="inline-flex items-center justify-center glass border border-stone-200 hover:bg-stone-100 text-white font-semibold px-6 py-3 rounded-xl text-sm"
                        >
                          Minglanilla branch guide
                        </a>
                      )}
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </section>

          <section className="glass border border-stone-200/80 rounded-2xl p-6 sm:p-8 mb-14" aria-labelledby="why-uncle-brew">
            <h2 id="why-uncle-brew" className="text-2xl font-black text-stone-900 mb-4">
              Why Uncle Brew?
            </h2>
            <p className="text-stone-500 leading-relaxed mb-4">
              {fillSiteTemplate(
                "Uncle Brew is Cebu's neighborhood specialty coffee brand, with {branchesCount} branches. Enjoy coffee, choco, milktea, and ice cream, {hoursLabel}, pastries, Wi-Fi, and a cozy space for work or catch-ups.",
                config
              )}
            </p>
            <p className="text-stone-500 leading-relaxed">
              Whether you’re in Cebu City, Minglanilla, or waiting for Compostela to open, Uncle Brew is
              expanding so more Cebuanos can grab great coffee closer to home.
            </p>
          </section>

          <section className="text-center">
            <h2 className="text-2xl font-black text-stone-900 mb-3">Ready to order?</h2>
            <p className="text-stone-500 mb-6 max-w-lg mx-auto">
              Order on Grab or foodpanda for delivery, walk in for dine-in or takeaway, or contact us for events and catering.
            </p>
            <div className="flex flex-col items-center gap-4">
              <DeliveryLinks />
              <a
                href="/#contact"
                className="inline-flex items-center justify-center glass border border-stone-200 hover:bg-stone-100 text-stone-900 font-semibold px-8 py-3.5 rounded-xl"
              >
                Contact Uncle Brew
              </a>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
