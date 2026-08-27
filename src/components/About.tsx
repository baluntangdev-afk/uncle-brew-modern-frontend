import { fillSiteTemplate, phoneTelHref } from "../config/siteConfig";
import { useSiteConfig } from "../context/SiteConfigContext";

export default function About() {
  const { config } = useSiteConfig();
  const facts = [
    { label: "Branches", value: config.branchesCount },
    { label: "Menu", value: "4 types" },
    { label: "Daily hours", value: config.hoursLabel.replace(/ daily$/i, "") },
    { label: "Hotline", value: config.phoneDisplay },
  ];

  return (
    <section
      className="relative py-20 px-4 bg-[#f3ece3] overflow-hidden"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(109,80,168,0.08)_0%,transparent_60%)]" />
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#6d50a8] mb-3">
            About Uncle Brew
          </span>
          <h2 id="about-heading" className="text-4xl md:text-5xl font-black text-stone-900 mb-5">
            Cebu&apos;s <span className="text-gradient">specialty drink</span> spot
          </h2>
          <p className="text-stone-500 text-base sm:text-lg leading-relaxed mb-4 max-w-3xl mx-auto">
            Uncle Brew serves coffee, choco, milktea, and ice cream across Cebu.
            {fillSiteTemplate(" " + config.branchesBlurb, config)}
          </p>
          <p className="text-stone-500 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
            Hours: {config.hoursLabel}. Order on Grab or foodpanda, or call{" "}
            <a
              href={phoneTelHref(config.phoneDisplay)}
              className="text-stone-900 hover:text-[#6d50a8] font-semibold"
            >
              {config.phoneDisplay}
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {facts.map((f) => (
            <div
              key={f.label}
              className="glass border border-stone-200/80 rounded-2xl px-3 py-4 text-center"
            >
              <div className="text-base sm:text-lg font-black text-stone-900 break-words">{f.value}</div>
              <div className="text-[10px] sm:text-xs text-stone-500 mt-1 uppercase tracking-wide">
                {f.label}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="/locations"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#6d50a8] hover:text-[#111111] underline underline-offset-4"
          >
            Full guide: Uncle Brew locations in Cebu
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
