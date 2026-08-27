export type BranchStatus = "Open" | "Soft Opening" | "Coming Soon";

export type MerchStatus = "Available" | "Coming Soon" | "Sold Out";

export type BranchLocation = {
  id: string;
  name: string;
  detail: string;
  status: BranchStatus;
};

export type MerchItem = {
  id: string;
  name: string;
  detail: string;
  status: MerchStatus;
  /** Resized JPEG data URL or absolute/relative image URL */
  imageUrl: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  published: boolean;
  publishedAt: string;
};

export type SiteConfig = {
  heroBadge: string;
  branchesCount: string;
  customersCount: string;
  openingLabel: string;
  followersCount: string;
  menuLabel: string;
  hoursLabel: string;
  phoneDisplay: string;
  branchesBlurb: string;
  locations: BranchLocation[];
  merchTitle: string;
  merchDescription: string;
  merchBadge: string;
  merchItems: MerchItem[];
  faqs: FaqItem[];
  blogPosts: BlogPost[];
};

export const BRANCH_STATUSES: BranchStatus[] = ["Open", "Soft Opening", "Coming Soon"];

export const MERCH_STATUSES: MerchStatus[] = ["Available", "Coming Soon", "Sold Out"];

export const defaultSiteConfig: SiteConfig = {
  heroBadge: "Coffee · Choco · Milktea · Ice Cream",
  branchesCount: "3+",
  customersCount: "10K+",
  openingLabel: "2026",
  followersCount: "5K+",
  menuLabel: "4 menu types",
  hoursLabel: "7AM-10PM daily",
  phoneDisplay: "0917 000 0000",
  branchesBlurb:
    "{branchesCount} branches across Cebu. Coffee, choco, milktea, and ice cream at Uncle Brew.",
  locations: [
    {
      id: "main",
      name: "Uncle Brew Main Branch",
      detail: "Flagship cafe and community hub",
      status: "Open",
    },
    {
      id: "minglanilla",
      name: "Uncle Brew Minglanilla",
      detail: "Now open in south Cebu",
      status: "Open",
    },
    {
      id: "compostela",
      name: "Uncle Brew Compostela",
      detail: "New branch coming soon",
      status: "Coming Soon",
    },
  ],
  merchTitle: "Uncle Brew Merch",
  merchDescription:
    "Uncle Brew gear is coming soon: tumblers, shirts, and accessories. Join the list and we will notify you when drops go live.",
  merchBadge: "Coming Soon",
  merchItems: [
    { id: "beans", name: "Coffee Beans", detail: "", status: "Coming Soon", imageUrl: "" },
    { id: "tumblers", name: "Tumblers", detail: "", status: "Coming Soon", imageUrl: "" },
    { id: "shirts", name: "Shirts", detail: "", status: "Coming Soon", imageUrl: "" },
    { id: "accessories", name: "Accessories", detail: "", status: "Coming Soon", imageUrl: "" },
    { id: "gift", name: "Gift Sets", detail: "", status: "Coming Soon", imageUrl: "" },
  ],
  faqs: [
    {
      id: "faq-1",
      question: "Where can I find Uncle Brew Coffee in Cebu?",
      answer:
        "Uncle Brew has {branchesCount} branches across Cebu. Our main branch in Cebu City and Minglanilla are open. Compostela is coming soon.",
    },
    {
      id: "faq-2",
      question: "Is there Uncle Brew in Minglanilla?",
      answer:
        "Yes. Uncle Brew Minglanilla is now open. Order on Grab or foodpanda, or call {phoneDisplay}.",
    },
    {
      id: "faq-3",
      question: "What does Uncle Brew serve?",
      answer:
        "Coffee, choco, milktea, and ice cream. See our menu in-store or on Grab and foodpanda.",
    },
    {
      id: "faq-4",
      question: "What are Uncle Brew's opening hours?",
      answer:
        "Uncle Brew is open {hoursLabel} at our flagship branch. Hours may vary slightly by location. Check our locations page or Facebook page.",
    },
    {
      id: "faq-5",
      question: "How do I order from Uncle Brew?",
      answer:
        "Walk in for dine-in or takeaway, or order on Grab and foodpanda. You can also call {phoneDisplay}.",
    },
    {
      id: "faq-6",
      question: "Does Uncle Brew sell beans and merch?",
      answer:
        "Uncle Brew beans, tumblers, and merch are coming soon. Join the newsletter to get notified when drops go live.",
    },
  ],
  blogPosts: [
    {
      id: "blog-1",
      slug: "uncle-brew-minglanilla-now-open",
      title: "Uncle Brew Minglanilla is now open",
      excerpt:
        "Our Minglanilla branch is open for coffee. Find the address, hours, and how to order.",
      body: `Uncle Brew Minglanilla is open now.

If you searched for specialty coffee in Minglanilla, you can visit Uncle Brew today. Walk-ins welcome, or order on Grab and foodpanda.

## Why Minglanilla

South Cebu deserves great coffee without a long drive into the city. Pair our Minglanilla branch with the main Cebu City cafe for more options across the metro.

## Next steps

- Visit the [Minglanilla branch page](/locations/minglanilla) for directions
- Check [all Cebu locations](/locations)
- Order on Grab or foodpanda

See you for a cup.`,
      published: true,
      publishedAt: "2026-03-01",
    },
    {
      id: "blog-2",
      slug: "welcome-to-uncle-brew-cebu",
      title: "Welcome to Uncle Brew Coffee in Cebu",
      excerpt:
        "Looking for a cozy coffee spot in Cebu? Uncle Brew is your neighborhood café for specialty drinks and good vibes.",
      body: `Uncle Brew Coffee is Cebu's neighborhood cafe for specialty espresso, cold brew, and pastries in a cozy lounge-style space.

## What to expect

Quality beans, friendly baristas, and a space that works for quick takeaway or a longer sit-down. Whether you’re a daily regular or trying us for the first time, we’re glad you’re here.

## Plan your visit

- Homepage overview: [unclebrewcoffee.com](/)
- All locations: [Uncle Brew branches in Cebu](/locations)
- Order on Grab or foodpanda, or call the number on our contact page

Come grab a cup.`,
      published: true,
      publishedAt: "2026-02-15",
    },
  ],
};

export function slugify(input: string): string {
  const slug = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "post";
}

export function statusDotClass(status: BranchStatus): string {
  if (status === "Open") return "bg-emerald-500";
  if (status === "Soft Opening") return "bg-[#f59e0b]";
  return "bg-sky-500";
}

export function statusBadgeClass(status: BranchStatus): string {
  if (status === "Open") return "bg-emerald-500/15 text-emerald-400";
  if (status === "Soft Opening") return "bg-[#f59e0b]/15 text-[#f59e0b]";
  return "bg-white/10 text-stone-500";
}

export function merchStatusBadgeClass(status: MerchStatus): string {
  if (status === "Available") return "bg-emerald-500/15 text-emerald-400 border-emerald-500/20";
  if (status === "Sold Out") return "bg-white/10 text-stone-500 border-stone-200";
  return "bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/20";
}

/** Fill {branchesCount}, {menuLabel}, {hoursLabel}, {phoneDisplay}, {customersCount}, {followersCount} */
export function fillSiteTemplate(template: string, config: SiteConfig): string {
  return template
    .replaceAll("{branchesCount}", config.branchesCount)
    .replaceAll("{menuLabel}", config.menuLabel)
    .replaceAll("{hoursLabel}", config.hoursLabel)
    .replaceAll("{phoneDisplay}", config.phoneDisplay)
    .replaceAll("{customersCount}", config.customersCount)
    .replaceAll("{followersCount}", config.followersCount);
}

export function phoneTelHref(phoneDisplay: string): string {
  const digits = phoneDisplay.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return `tel:${digits}`;
  if (digits.startsWith("0") && digits.length >= 10) return `tel:+63${digits.slice(1)}`;
  return `tel:${digits}`;
}

export function normalizeSiteConfig(input: unknown): SiteConfig {
  const rawObj = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const raw = rawObj as Partial<SiteConfig> & {
    courtsCount?: string;
    courtsBlurb?: string;
    courtRate?: string;
    playersCount?: string;
  };
  const locations = Array.isArray(raw.locations)
    ? raw.locations
        .map((loc, index) => {
          const item = loc as Partial<BranchLocation>;
          const status = BRANCH_STATUSES.includes(item.status as BranchStatus)
            ? (item.status as BranchStatus)
            : "Coming Soon";
          return {
            id: item.id?.trim() || `loc-${index + 1}`,
            name: item.name?.trim() || `Location ${index + 1}`,
            detail: item.detail?.trim() || "",
            status,
          };
        })
        .filter((loc) => loc.name)
    : defaultSiteConfig.locations;

  const merchItems = Array.isArray(raw.merchItems)
    ? raw.merchItems
        .map((item, index) => {
          const merch = item as Partial<MerchItem>;
          const status = MERCH_STATUSES.includes(merch.status as MerchStatus)
            ? (merch.status as MerchStatus)
            : "Coming Soon";
          return {
            id: merch.id?.trim() || `merch-${index + 1}`,
            name: merch.name?.trim() || `Item ${index + 1}`,
            detail: merch.detail?.trim() || "",
            status,
            imageUrl: typeof merch.imageUrl === "string" ? merch.imageUrl.trim() : "",
          };
        })
        .filter((item) => item.name)
    : defaultSiteConfig.merchItems;

  const faqs = Array.isArray(raw.faqs)
    ? raw.faqs
        .map((item, index) => {
          const faq = item as Partial<FaqItem>;
          return {
            id: faq.id?.trim() || `faq-${index + 1}`,
            question: faq.question?.trim() || "",
            answer: faq.answer?.trim() || "",
          };
        })
        .filter((faq) => faq.question)
    : defaultSiteConfig.faqs;

  const blogPosts = Array.isArray(raw.blogPosts)
    ? raw.blogPosts
        .map((item, index) => {
          const post = item as Partial<BlogPost>;
          const title = post.title?.trim() || `Post ${index + 1}`;
          return {
            id: post.id?.trim() || `blog-${index + 1}`,
            slug: slugify(post.slug?.trim() || title),
            title,
            excerpt: post.excerpt?.trim() || "",
            body: typeof post.body === "string" ? post.body : "",
            published: Boolean(post.published),
            publishedAt:
              typeof post.publishedAt === "string" && post.publishedAt.trim()
                ? post.publishedAt.trim()
                : new Date().toISOString().slice(0, 10),
          };
        })
        .filter((post) => post.title && post.slug)
    : defaultSiteConfig.blogPosts;

  return {
    heroBadge: raw.heroBadge?.trim() || defaultSiteConfig.heroBadge,
    branchesCount:
      raw.branchesCount?.trim() ||
      raw.courtsCount?.trim() ||
      defaultSiteConfig.branchesCount,
    customersCount:
      raw.customersCount?.trim() ||
      raw.playersCount?.trim() ||
      defaultSiteConfig.customersCount,
    openingLabel: raw.openingLabel?.trim() || defaultSiteConfig.openingLabel,
    followersCount: raw.followersCount?.trim() || defaultSiteConfig.followersCount,
    menuLabel:
      raw.menuLabel?.trim() || raw.courtRate?.trim() || defaultSiteConfig.menuLabel,
    hoursLabel: raw.hoursLabel?.trim() || defaultSiteConfig.hoursLabel,
    phoneDisplay: raw.phoneDisplay?.trim() || defaultSiteConfig.phoneDisplay,
    branchesBlurb:
      raw.branchesBlurb?.trim() ||
      raw.courtsBlurb?.trim() ||
      defaultSiteConfig.branchesBlurb,
    locations: locations.length ? locations : defaultSiteConfig.locations,
    merchTitle: raw.merchTitle?.trim() || defaultSiteConfig.merchTitle,
    merchDescription: raw.merchDescription?.trim() || defaultSiteConfig.merchDescription,
    merchBadge: raw.merchBadge?.trim() || defaultSiteConfig.merchBadge,
    merchItems: merchItems.length ? merchItems : defaultSiteConfig.merchItems,
    faqs: faqs.length ? faqs : defaultSiteConfig.faqs,
    blogPosts: blogPosts.length ? blogPosts : defaultSiteConfig.blogPosts,
  };
}
