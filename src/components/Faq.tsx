import { fillSiteTemplate, phoneTelHref } from "../config/siteConfig";
import { useSiteConfig } from "../context/SiteConfigContext";

export default function Faq() {
  const { config } = useSiteConfig();

  const faqs = config.faqs.map((faq) => ({
    id: faq.id,
    question: faq.question,
    answer: fillSiteTemplate(faq.answer, config),
  }));

  return (
    <section className="relative py-24 px-4 bg-[#faf8f5] overflow-hidden" id="faq" aria-labelledby="faq-heading">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(161,26,26,0.06)_0%,transparent_65%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#111111]/50 to-transparent" />

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#6d50a8] mb-3">
            FAQ
          </span>
          <h2 id="faq-heading" className="text-4xl md:text-5xl font-black text-stone-900 mb-4">
            Coffee in <span className="text-gradient">Cebu</span>
          </h2>
          <p className="text-stone-500 max-w-lg mx-auto">
            Hours, ordering, and branches at Uncle Brew. Edit these answers anytime in Admin.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.id}
              className="group glass border border-stone-200/80 rounded-2xl open:border-[#111111]/30 transition-colors"
            >
              <summary className="cursor-pointer list-none flex items-start justify-between gap-4 px-5 sm:px-6 py-5 text-left">
                <h3 className="text-base sm:text-lg font-bold text-stone-900 pr-2">{faq.question}</h3>
                <span
                  className="shrink-0 mt-1 w-6 h-6 rounded-full border border-white/15 flex items-center justify-center text-stone-500 group-open:rotate-45 group-open:border-[#111111]/50 group-open:text-white transition-transform"
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <p className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-stone-500 leading-relaxed -mt-1">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-stone-500">
          More detail:{" "}
          <a
            href="/locations"
            className="text-[#6d50a8] hover:text-[#111111] font-semibold underline underline-offset-2"
          >
            Uncle Brew locations in Cebu guide
          </a>
          {" · "}
          <a
            href="/locations/minglanilla"
            className="text-[#6d50a8] hover:text-[#111111] font-semibold underline underline-offset-2"
          >
            Uncle Brew Minglanilla
          </a>
          {" · "}
          <a
            href="/blog"
            className="text-[#6d50a8] hover:text-[#111111] font-semibold underline underline-offset-2"
          >
            blog
          </a>
          {" · "}
          <a
            href={phoneTelHref(config.phoneDisplay)}
            className="text-[#6d50a8] hover:text-[#111111] font-semibold underline underline-offset-2"
          >
            {config.phoneDisplay}
          </a>
        </p>
      </div>
    </section>
  );
}
