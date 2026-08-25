import { useEffect } from "react";
import DeliveryLinks from "../components/DeliveryLinks";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { fillSiteTemplate, phoneTelHref } from "../config/siteConfig";
import { venueFacts } from "../config/venueFacts";
import { useSiteConfig } from "../context/SiteConfigContext";

const PAGE_URL = "https://unclebrewcoffee.com/locations/minglanilla";

export default function MinglanillaPage() {
  const { config } = useSiteConfig();
  const facts = [
    { label: "Status", value: "Now Open" },
    { label: "Menu", value: "Full menu" },
    { label: "Hours", value: config.hoursLabel.replace(/ daily$/i, "") },
    { label: "Call", value: config.phoneDisplay },
  ];

  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "minglanilla-jsonld";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CafeOrCoffeeShop",
          "@id": `${PAGE_URL}#venue`,
          name: "Uncle Brew Coffee Minglanilla",
          alternateName: ["Uncle Brew Minglanilla", "Coffee Minglanilla"],
          description:
            "Specialty coffee in Minglanilla at Uncle Brew, now open. Order on Grab or foodpanda, or visit for dine-in and takeaway.",
          url: PAGE_URL,
          telephone: venueFacts.phoneTel,
          image: "https://unclebrewcoffee.com/assets/og-image.jpg",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Minglanilla",
            addressRegion: "Cebu",
            addressCountry: "PH",
          },
          areaServed: ["Minglanilla", "South Cebu", "Cebu"],
          openingHours: "Mo-Su 07:00-22:00",
          priceRange: "₱",
          parentOrganization: { "@id": "https://unclebrewcoffee.com/#business" },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://unclebrewcoffee.com/" },
            {
              "@type": "ListItem",
              position: 2,
              name: "Uncle Brew locations in Cebu",
              item: "https://unclebrewcoffee.com/locations",
            },
            { "@type": "ListItem", position: 3, name: "Uncle Brew Minglanilla", item: PAGE_URL },
          ],
        },
      ],
    });
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  const faqs = [
    {
      q: "Is there Uncle Brew in Minglanilla?",
      a: fillSiteTemplate(
        "Yes. Uncle Brew Coffee is now open in Minglanilla. Full menu available. Order on Grab or foodpanda, or call {phoneDisplay}.",
        config
      ),
    },
    {
      q: "How do I order from Uncle Brew Minglanilla?",
      a: "Order on Grab or foodpanda for delivery, or visit the branch for dine-in and takeaway.",
    },
    {
      q: "Is Uncle Brew Minglanilla open now?",
      a: `Yes. Our Minglanilla branch is open. Hours: ${config.hoursLabel}.`,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900 overflow-x-hidden">
      <Header />
      <main className="flex-1 pt-24 pb-16 px-4">
        <article className="max-w-4xl mx-auto">
          <header className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#6d50a8] mb-3">
              Now Open · South Cebu
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-stone-900 mb-4 leading-tight">
              Coffee in <span className="text-gradient">Minglanilla</span>
            </h1>
            <p className="text-stone-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Looking for specialty coffee in Minglanilla? Uncle Brew is now open in south Cebu with the same
              premium drinks and cozy vibe as our main branch. Order on Grab or foodpanda, or walk in anytime.
            </p>
          </header>

          <section className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-12" aria-label="Minglanilla Uncle Brew quick facts">
            {facts.map((item) => (
              <div key={item.label} className="glass border border-stone-200/80 rounded-2xl px-3 py-4 text-center">
                <div className="text-lg sm:text-xl font-black text-stone-900 break-words">{item.value}</div>
                <div className="text-[10px] sm:text-xs text-stone-500 mt-1 uppercase tracking-wide">{item.label}</div>
              </div>
            ))}
          </section>

          <section className="glass border border-stone-200/80 rounded-2xl p-6 sm:p-8 mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 mb-4">
              Uncle Brew Coffee in Minglanilla
            </h2>
            <p className="text-stone-500 leading-relaxed mb-4">
              Uncle Brew Minglanilla is south Cebu&apos;s spot for specialty espresso, cold brew, and pastries,
              now open for dine-in, takeaway, and delivery via Grab and foodpanda.
            </p>
            <p className="text-stone-500 leading-relaxed mb-6">
              {fillSiteTemplate(
                "Open {hoursLabel}. Order on Grab or foodpanda, or call {phoneDisplay}.",
                config
              )}
            </p>
            <ul className="space-y-2 mb-6">
              {[
                "Now open in Minglanilla, south Cebu",
                "Full Uncle Brew menu: espresso, cold brew, pastries",
                fillSiteTemplate("Hours: {hoursLabel}", config),
                "Delivery on Grab and foodpanda, or walk in",
                "Wi‑Fi, dine-in & takeaway",
              ].map((line) => (
                <li key={line} className="flex gap-2 text-sm text-stone-700">
                  <span className="text-[#6d50a8] font-bold" aria-hidden>
                    •
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <DeliveryLinks size="sm" layout="col" className="items-start mb-3" />
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={phoneTelHref(config.phoneDisplay)}
                className="inline-flex items-center justify-center glass border border-stone-200 hover:bg-stone-100 text-stone-900 font-semibold px-6 py-3 rounded-xl text-sm"
              >
                Call {config.phoneDisplay}
              </a>
            </div>
          </section>

          <section className="mb-10" aria-labelledby="minglanilla-faq">
            <h2 id="minglanilla-faq" className="text-2xl font-black text-stone-900 mb-4">
              Minglanilla FAQ
            </h2>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <details key={faq.q} className="glass border border-stone-200/80 rounded-2xl p-5">
                  <summary className="cursor-pointer font-bold text-stone-900">{faq.q}</summary>
                  <p className="text-sm text-stone-500 mt-3 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>

          <p className="text-center text-sm text-stone-500">
            See all{" "}
            <a href="/locations" className="text-[#6d50a8] font-semibold underline underline-offset-2">
              Uncle Brew branches in Cebu
            </a>
            .
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
