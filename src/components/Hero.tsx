import { FormEvent, useState } from "react";
import { hasNewsletterApi, subscribeNewsletter } from "../config/newsletterApi";
import { useSiteConfig } from "../context/SiteConfigContext";

export default function Hero() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { config } = useSiteConfig();

  async function handleNewsletterSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (website.trim()) {
        setSubmitted(true);
        setEmail("");
        return;
      }

      if (hasNewsletterApi()) {
        await subscribeNewsletter(email, website);
        setSubmitted(true);
        setEmail("");
        return;
      }

      const accessKey = (
        import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined
      )?.trim();
      if (!accessKey) {
        setError("Signup is not configured yet. Please message us on Facebook.");
        return;
      }
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          email,
          subject: `Uncle Brew newsletter signup: ${email}`,
          from_name: "Uncle Brew Newsletter",
          replyto: email,
          message: `New newsletter signup from the Uncle Brew website.\n\nEmail: ${email}`,
          form_type: "newsletter",
          botcheck: website,
        }),
      });
      const payload = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };
      if (res.ok && payload.success !== false) {
        setSubmitted(true);
        setEmail("");
      } else {
        setError(payload.message ?? "Signup failed. Please try again.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative flex flex-col items-center justify-center min-h-[100svh] text-center px-4 pt-24 pb-36 sm:pb-44 overflow-hidden bg-[#faf8f5]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(109,80,168,0.06)_0%,transparent_55%)] z-0" />
      <div className="absolute inset-x-0 bottom-0 h-[28%] sm:h-[32%] z-0 overflow-hidden pointer-events-none">
        <img
          src="/assets/drinks-lineup.jpg"
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ objectPosition: "center center" }}
          loading="eager"
          fetchPriority="high"
          width={980}
          height={240}
        />
        <div className="absolute inset-x-0 top-0 h-12 sm:h-16 bg-gradient-to-b from-[#faf8f5]/90 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center gap-4 sm:gap-5">
        <img
          src="/assets/uncle-brew-logo.png"
          alt="Uncle Brew. Coffee, choco, milktea, ice cream"
          className="animate-fade-in-up opacity-0 delay-100 w-full max-w-[280px] sm:max-w-[340px] md:max-w-[420px] h-auto object-contain"
          loading="eager"
          width={731}
          height={142}
        />

        <div className="animate-fade-in-up opacity-0 delay-200 inline-flex items-center gap-2 bg-white/90 border border-stone-200 rounded-full px-4 py-1.5 text-[10px] sm:text-xs font-semibold text-stone-600 uppercase tracking-widest shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#6d50a8] animate-pulse shrink-0" />
          <span className="truncate">{config.heroBadge}</span>
        </div>

        <p className="animate-fade-in-up opacity-0 delay-300 text-base sm:text-lg md:text-xl text-stone-600 max-w-2xl leading-relaxed px-1">
          Specialty drinks across Cebu. Dine-in, takeaway, and delivery via Grab and foodpanda.
        </p>

        <div className="animate-fade-in-up opacity-0 delay-400 grid grid-cols-3 gap-2 sm:gap-4 w-full max-w-md">
          {[
            { value: "4", label: "Menu types" },
            { value: config.branchesCount, label: "Branches" },
            { value: config.hoursLabel.replace(/ daily$/i, ""), label: "Hours" },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-xl px-2 sm:px-3 py-3 text-center min-w-0">
              <div className="text-sm sm:text-xl font-black text-stone-900 truncate">{stat.value}</div>
              <div className="text-[10px] sm:text-xs text-stone-500 font-medium mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        {!submitted ? (
          <div className="animate-fade-in-up opacity-0 delay-500 w-full max-w-md">
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-3 w-full"
              aria-label="Email notification signup"
            >
              <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-10000px] h-0 w-0 opacity-0 overflow-hidden" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email for promos and new branches"
                aria-label="Email address"
                required
                disabled={loading}
                className="w-full flex-1 px-5 py-3.5 rounded-xl bg-white text-stone-900 placeholder-stone-400 border border-stone-200 focus:border-[#6d50a8] focus:outline-none focus:ring-2 focus:ring-[#6d50a8]/25 transition-all disabled:opacity-60 shadow-sm"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto bg-[#6d50a8] hover:bg-[#5a4290] disabled:opacity-50 text-white font-bold px-7 py-3.5 rounded-xl shadow-md transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
              >
                {loading ? "Saving..." : "Notify Me"}
              </button>
            </form>
            {error && <p className="mt-2 text-sm text-rose-600 font-medium" role="alert">{error}</p>}
          </div>
        ) : (
          <div className="animate-fade-in-up opacity-0 flex items-center justify-center gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 px-6 py-3.5 rounded-xl text-sm font-semibold max-w-md">
            You&apos;re on the list. We&apos;ll keep you updated!
          </div>
        )}

        <div className="animate-fade-in-up opacity-0 delay-500 flex flex-col sm:flex-row w-full sm:w-auto max-w-md sm:max-w-none items-stretch sm:items-center justify-center gap-3">
          <a
            href="#order"
            className="inline-flex items-center justify-center gap-2 bg-[#111111] hover:bg-[#333333] text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 text-base"
          >
            Order Delivery
          </a>
          <a
            href="#locations"
            className="inline-flex items-center justify-center gap-2 glass hover:bg-white text-stone-900 font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:-translate-y-1 text-base"
          >
            Explore Locations
          </a>
        </div>
      </div>
    </section>
  );
}
