import { fillSiteTemplate, phoneTelHref } from "../config/siteConfig";
import { venueFacts } from "../config/venueFacts";
import { useSiteConfig } from "../context/SiteConfigContext";
import DeliveryLinks from "./DeliveryLinks";

export default function Footer() {
  const { config } = useSiteConfig();
  const socialLinks = [
    {
      label: "Facebook",
      href: venueFacts.facebookUrl,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.99H7.898v-2.888h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.773-1.63 1.563v1.875h2.773l-.443 2.888h-2.33V21.878C18.343 21.128 22 16.991 22 12z" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      href: venueFacts.instagramUrl,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3h10zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-3a1.5 1.5 0 11.001 3.001A1.5 1.5 0 0116.5 6z" />
        </svg>
      ),
    },
  ];

  const footerLinks = [
    { label: "About", href: "/#about" },
    { label: "Locations in Cebu", href: "/locations" },
    { label: "Uncle Brew Minglanilla", href: "/locations/minglanilla" },
    { label: "Blog", href: "/blog" },
    { label: "Order", href: "/#order" },
    { label: "Merch", href: "/#merch" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <footer className="bg-[#ebe2d6] border-t border-stone-200/80">
      <div className="bg-[#111111] py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-white font-bold text-lg">Ready for your next cup?</h3>
            <p className="text-stone-300 text-sm">
              {config.hoursLabel}
            </p>
          </div>
          <DeliveryLinks size="sm" tone="dark" className="shrink-0" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="md:col-span-1">
            <img
              src="/assets/uncle-brew-logo.png"
              alt="Uncle Brew Coffee logo"
              className="w-full max-w-[200px] h-auto object-contain object-left mb-4 opacity-90"
              loading="lazy"
              width={731}
              height={142}
            />
            <p className="text-sm text-stone-500 leading-relaxed mb-5">
              {fillSiteTemplate(
                "Cebu's specialty coffee. {branchesCount} branches across Cebu.",
                config
              )}
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg glass border border-stone-200/80 flex items-center justify-center text-stone-500 hover:text-white hover:border-stone-300 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-5">Quick Links</h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-stone-500 hover:text-white transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-5">Find Us</h4>
            <div className="flex flex-col gap-4 text-sm text-stone-500">
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 mt-0.5 text-[#6d50a8] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{venueFacts.addressLine}</span>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 mt-0.5 text-[#6d50a8] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href={phoneTelHref(config.phoneDisplay)} className="hover:text-white transition-colors">
                  {config.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 mt-0.5 text-[#6d50a8] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <div className="text-white font-semibold text-xs mb-1">Hours</div>
                  <div>{config.hoursLabel}</div>
                  <div className="text-xs text-stone-500 mt-1">{venueFacts.hoursNote}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-stone-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4b4b4b]">
          <span>© {new Date().getFullYear()} Uncle Brew Coffee. All rights reserved.</span>
          <span>
            Developed by{" "}
            <a href="https://github.com/baluntangdev-afk" target="_blank" rel="noreferrer noopener" className="text-stone-500 hover:text-white transition-colors font-medium">
              Ryan Baluntang
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
