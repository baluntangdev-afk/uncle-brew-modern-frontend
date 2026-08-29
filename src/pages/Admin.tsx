import { FormEvent, useEffect, useState } from "react";
import {
  BRANCH_STATUSES,
  MENU_STATUSES,
  defaultSiteConfig,
  slugify,
  type BlogPost,
  type BranchLocation,
  type BranchStatus,
  type FaqItem,
  type MenuItem,
  type MenuStatus,
  type SiteConfig,
} from "../config/siteConfig";
import {
  adminLogin,
  adminLogout,
  changeAdminPassword,
  getFacebookAdminSettings,
  getSmtpAdminSettings,
  hasAdminApi,
  updateFacebookAdminSettings,
  updateSmtpAdminSettings,
  validateAdminSession,
  type FacebookAdminSettings,
  type SmtpAdminSettings,
} from "../config/adminApi";
import {
  hasNewsletterApi,
  listNewsletterSubscribers,
  removeNewsletterSubscriber,
  sendNewsletter,
  subscribeNewsletter,
  type NewsletterSubscriber,
} from "../config/newsletterApi";
import { hasRemoteConfig } from "../config/siteConfigApi";
import { useSiteConfig } from "../context/SiteConfigContext";
import { resizeImageToBox } from "../utils/resizeImage";
import AdminModal from "../components/AdminModal";

function newId() {
  return `loc-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

type AdminSection =
  | "hero"
  | "locations"
  | "menu"
  | "faq"
  | "blog"
  | "newsletter"
  | "facebook"
  | "smtp"
  | "security";

const SITE_CONTENT_SECTIONS: AdminSection[] = ["hero", "locations", "menu", "faq", "blog"];

const ADMIN_NAV: { group: string; items: { id: AdminSection; label: string; hint: string }[] }[] = [
  {
    group: "Website content",
    items: [
      { id: "hero", label: "Hero & stats", hint: "Badge, rates, hours, phone" },
      { id: "locations", label: "Locations", hint: "Branches & open status" },
      { id: "menu", label: "Menu", hint: "Menu section & images" },
      { id: "faq", label: "FAQ", hint: "Homepage questions" },
      { id: "blog", label: "Blog", hint: "Posts & publish" },
    ],
  },
  {
    group: "Tools & settings",
    items: [
      { id: "newsletter", label: "Newsletter", hint: "Subscribers & send" },
      { id: "facebook", label: "Facebook feed", hint: "Page token" },
      { id: "smtp", label: "Email / SMTP", hint: "Mail server" },
      { id: "security", label: "Security", hint: "Admin password" },
    ],
  },
];

function parseAdminSection(raw: string): AdminSection | null {
  const id = raw.replace(/^#/, "").trim() as AdminSection;
  return ADMIN_NAV.some((g) => g.items.some((i) => i.id === id)) ? id : null;
}

type AdminPopup =
  | { type: "hero" }
  | { type: "menu-intro" }
  | { type: "location"; id: string }
  | { type: "menu"; id: string }
  | { type: "faq"; id: string }
  | { type: "blog"; id: string }
  | { type: "smtp" }
  | { type: "facebook" }
  | { type: "security" }
  | { type: "newsletter-add" }
  | { type: "newsletter-send" }
  | { type: "confirm"; title: string; message: string; action: () => void };

const fieldClass =
  "w-full px-3 py-2 rounded-lg bg-white border border-stone-200 text-[#111111] placeholder:text-stone-400";
const primaryBtn =
  "px-3 py-2 rounded-lg bg-[#111111] text-white text-sm font-semibold hover:bg-[#333333]";
const ghostBtn =
  "px-3 py-2 rounded-lg border border-stone-200 text-sm text-[#111111] hover:bg-white/70";

export default function AdminPage() {
  const { config, loading, save, refresh } = useSiteConfig();

  const [section, setSection] = useState<AdminSection>(() => parseAdminSection(window.location.hash) ?? "hero");
  const [authed, setAuthed] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [draft, setDraft] = useState<SiteConfig>(config);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [manualEmails, setManualEmails] = useState("");
  const [addingSubscribers, setAddingSubscribers] = useState(false);
  const [newsletterSubject, setNewsletterSubject] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<string | null>(null);
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [sending, setSending] = useState(false);

  const [fbSettings, setFbSettings] = useState<FacebookAdminSettings | null>(null);
  const [fbPageId, setFbPageId] = useState("");
  const [fbToken, setFbToken] = useState("");
  const [fbCacheMinutes, setFbCacheMinutes] = useState(15);
  const [fbLoading, setFbLoading] = useState(false);
  const [fbSaving, setFbSaving] = useState(false);
  const [fbStatus, setFbStatus] = useState<string | null>(null);
  const [fbError, setFbError] = useState<string | null>(null);

  const [smtpSettings, setSmtpSettings] = useState<SmtpAdminSettings | null>(null);
  const [smtpHost, setSmtpHost] = useState("");
  const [smtpPort, setSmtpPort] = useState(587);
  const [smtpSsl, setSmtpSsl] = useState(true);
  const [smtpUsername, setSmtpUsername] = useState("");
  const [smtpPassword, setSmtpPassword] = useState("");
  const [smtpFromEmail, setSmtpFromEmail] = useState("");
  const [smtpFromName, setSmtpFromName] = useState("");
  const [smtpRecipient, setSmtpRecipient] = useState("");
  const [smtpLoading, setSmtpLoading] = useState(false);
  const [smtpSaving, setSmtpSaving] = useState(false);
  const [smtpStatus, setSmtpStatus] = useState<string | null>(null);
  const [smtpError, setSmtpError] = useState<string | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordStatus, setPasswordStatus] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [popup, setPopup] = useState<AdminPopup | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function checkSession() {
      if (!hasAdminApi()) {
        if (!cancelled) {
          setAuthed(false);
          setAuthChecking(false);
        }
        return;
      }

      try {
        const ok = await validateAdminSession();
        if (!cancelled) setAuthed(ok);
      } catch {
        if (!cancelled) setAuthed(false);
      } finally {
        if (!cancelled) setAuthChecking(false);
      }
    }

    void checkSession();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setDraft(config);
  }, [config]);

  useEffect(() => {
    const onHash = () => {
      const next = parseAdminSection(window.location.hash);
      if (next) setSection(next);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (!authed || !hasNewsletterApi()) return;
    void loadSubscribers();
  }, [authed]);

  useEffect(() => {
    if (!authed || !hasAdminApi()) return;
    void loadFacebookSettings();
    void loadSmtpSettings();
  }, [authed]);

  function goSection(id: AdminSection) {
    setSection(id);
    window.history.replaceState(null, "", `#${id}`);
    setStatus(null);
    setError(null);
    setNewsletterStatus(null);
    setNewsletterError(null);
    setFbStatus(null);
    setFbError(null);
    setSmtpStatus(null);
    setSmtpError(null);
    setPasswordStatus(null);
    setPasswordError(null);
    setPopup(null);
  }

  const activeNav = ADMIN_NAV.flatMap((g) => g.items).find((i) => i.id === section);
  const isSiteContent = SITE_CONTENT_SECTIONS.includes(section);

  async function loadSubscribers() {
    setNewsletterLoading(true);
    setNewsletterError(null);
    try {
      const list = await listNewsletterSubscribers();
      setSubscribers(list);
    } catch (err) {
      setNewsletterError(err instanceof Error ? err.message : "Could not load subscribers.");
    } finally {
      setNewsletterLoading(false);
    }
  }

  async function loadFacebookSettings() {
    setFbLoading(true);
    setFbError(null);
    try {
      const settings = await getFacebookAdminSettings();
      setFbSettings(settings);
      setFbPageId(settings.pageId ?? "");
      setFbCacheMinutes(settings.cacheMinutes ?? 15);
      setFbToken("");
    } catch (err) {
      setFbError(err instanceof Error ? err.message : "Could not load Facebook settings.");
    } finally {
      setFbLoading(false);
    }
  }

  async function loadSmtpSettings() {
    setSmtpLoading(true);
    setSmtpError(null);
    try {
      const settings = await getSmtpAdminSettings();
      setSmtpSettings(settings);
      setSmtpHost(settings.host ?? "");
      setSmtpPort(settings.port || 587);
      setSmtpSsl(settings.enableSsl !== false);
      setSmtpUsername(settings.username ?? "");
      setSmtpFromEmail(settings.fromEmail ?? "");
      setSmtpFromName(settings.fromName ?? "");
      setSmtpRecipient(settings.primaryRecipient ?? "");
      setSmtpPassword("");
    } catch (err) {
      setSmtpError(err instanceof Error ? err.message : "Could not load SMTP settings.");
    } finally {
      setSmtpLoading(false);
    }
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoggingIn(true);
    try {
      await adminLogin(password);
      setAuthed(true);
      setPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function logout() {
    try {
      await adminLogout();
    } finally {
      setAuthed(false);
      setFbSettings(null);
      setFbToken("");
      setSmtpSettings(null);
      setSmtpPassword("");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
  }

  function updateLocation(id: string, patch: Partial<BranchLocation>) {
    setDraft((prev) => ({
      ...prev,
      locations: prev.locations.map((loc) => (loc.id === id ? { ...loc, ...patch } : loc)),
    }));
  }

  function addLocation() {
    const id = newId();
    setDraft((prev) => ({
      ...prev,
      locations: [
        ...prev.locations,
        {
          id,
          name: "New location",
          detail: "",
          address: "",
          status: "Coming Soon" as BranchStatus,
        },
      ],
    }));
    return id;
  }

  function removeLocation(id: string) {
    setDraft((prev) => ({
      ...prev,
      locations: prev.locations.filter((loc) => loc.id !== id),
    }));
  }

  function updateMenuItem(id: string, patch: Partial<MenuItem>) {
    setDraft((prev) => ({
      ...prev,
      menuItems: prev.menuItems.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }

  function addMenuItem() {
    const id = `menu-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setDraft((prev) => ({
      ...prev,
      menuItems: [
        ...prev.menuItems,
        {
          id,
          name: "New menu item",
          detail: "",
          status: "Available" as MenuStatus,
          imageUrl: "",
        },
      ],
    }));
    return id;
  }

  function removeMenuItem(id: string) {
    setDraft((prev) => ({
      ...prev,
      menuItems: prev.menuItems.filter((item) => item.id !== id),
    }));
  }

  function updateFaq(id: string, patch: Partial<FaqItem>) {
    setDraft((prev) => ({
      ...prev,
      faqs: prev.faqs.map((faq) => (faq.id === id ? { ...faq, ...patch } : faq)),
    }));
  }

  function addFaq() {
    const id = `faq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setDraft((prev) => ({
      ...prev,
      faqs: [
        ...prev.faqs,
        {
          id,
          question: "New question",
          answer: "",
        },
      ],
    }));
    return id;
  }

  function removeFaq(id: string) {
    setDraft((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((faq) => faq.id !== id),
    }));
  }

  function updateBlogPost(id: string, patch: Partial<BlogPost>) {
    setDraft((prev) => ({
      ...prev,
      blogPosts: prev.blogPosts.map((post) => {
        if (post.id !== id) return post;
        const next = { ...post, ...patch };
        if (typeof patch.slug === "string") next.slug = slugify(patch.slug);
        return next;
      }),
    }));
  }

  function addBlogPost() {
    const title = "New blog post";
    const id = `blog-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setDraft((prev) => ({
      ...prev,
      blogPosts: [
        ...prev.blogPosts,
        {
          id,
          slug: slugify(title),
          title,
          excerpt: "",
          body: "",
          published: false,
          publishedAt: new Date().toISOString().slice(0, 10),
        },
      ],
    }));
    return id;
  }

  function removeBlogPost(id: string) {
    setDraft((prev) => ({
      ...prev,
      blogPosts: prev.blogPosts.filter((post) => post.id !== id),
    }));
  }

  async function handleMenuImageUpload(id: string, file: File | null) {
    if (!file) return;
    setError(null);
    try {
      // Match the public menu image box (square cover crop)
      const imageUrl = await resizeImageToBox(file, 640, 640, 0.82);
      updateMenuItem(id, { imageUrl });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image upload failed.");
    }
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    setError(null);
    try {
      const result = await save(draft);
      if (result.mode === "api") {
        setStatus(result.message ?? "Saved live. All visitors will see the updates.");
      } else if (result.mode === "remote") {
        setStatus("Saved. All visitors will see the updates.");
      } else {
        setStatus(
          "Saved on this browser only. Deploy the latest API (site-config endpoints) so Admin can save live for everyone."
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveFacebook(e: FormEvent) {
    e.preventDefault();
    setFbSaving(true);
    setFbStatus(null);
    setFbError(null);
    try {
      const input: {
        pageId?: string;
        pageAccessToken?: string;
        cacheMinutes?: number;
      } = {
        pageId: fbPageId.trim(),
        cacheMinutes: Number(fbCacheMinutes) || 15,
      };
      const trimmedToken = fbToken.trim();
      if (trimmedToken) {
        input.pageAccessToken = trimmedToken;
      }
      const updated = await updateFacebookAdminSettings(input);
      setFbSettings(updated);
      setFbPageId(updated.pageId ?? "");
      setFbCacheMinutes(updated.cacheMinutes ?? 15);
      setFbToken("");
      setFbStatus("Facebook feed settings saved.");
      setPopup(null);
    } catch (err) {
      setFbError(err instanceof Error ? err.message : "Could not save Facebook settings.");
    } finally {
      setFbSaving(false);
    }
  }

  async function handleSaveSmtp(e: FormEvent) {
    e.preventDefault();
    setSmtpSaving(true);
    setSmtpStatus(null);
    setSmtpError(null);
    try {
      const input: Parameters<typeof updateSmtpAdminSettings>[0] = {
        host: smtpHost.trim(),
        port: Number(smtpPort) || 587,
        enableSsl: smtpSsl,
        username: smtpUsername.trim(),
        fromEmail: smtpFromEmail.trim(),
        fromName: smtpFromName.trim(),
        primaryRecipient: smtpRecipient.trim(),
      };
      if (smtpPassword.trim()) input.password = smtpPassword.trim();
      const updated = await updateSmtpAdminSettings(input);
      setSmtpSettings(updated);
      setSmtpHost(updated.host ?? "");
      setSmtpPort(updated.port || 587);
      setSmtpSsl(updated.enableSsl !== false);
      setSmtpUsername(updated.username ?? "");
      setSmtpFromEmail(updated.fromEmail ?? "");
      setSmtpFromName(updated.fromName ?? "");
      setSmtpRecipient(updated.primaryRecipient ?? "");
      setSmtpPassword("");
      setSmtpStatus("SMTP settings saved. Newsletter and inquiry emails will use these values.");
      setPopup(null);
    } catch (err) {
      setSmtpError(err instanceof Error ? err.message : "Could not save SMTP settings.");
    } finally {
      setSmtpSaving(false);
    }
  }

  async function handleChangePassword(e: FormEvent) {
    e.preventDefault();
    setPasswordSaving(true);
    setPasswordStatus(null);
    setPasswordError(null);
    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirmation do not match.");
      setPasswordSaving(false);
      return;
    }
    if (newPassword.trim().length < 10) {
      setPasswordError("New password must be at least 10 characters.");
      setPasswordSaving(false);
      return;
    }
    try {
      const message = await changeAdminPassword(currentPassword, newPassword);
      setPasswordStatus(message);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPopup(null);
      setAuthed(false);
    } catch (err) {
      setPasswordError(err instanceof Error ? err.message : "Could not change password.");
    } finally {
      setPasswordSaving(false);
    }
  }

  async function handleSendNewsletter(e: FormEvent) {
    e.preventDefault();
    if (!newsletterSubject.trim() || !newsletterMessage.trim()) {
      setNewsletterError("Subject and message are required.");
      return;
    }
    if (subscribers.length === 0) {
      setNewsletterError("No subscribers yet.");
      return;
    }

    setSending(true);
    setNewsletterStatus(null);
    setNewsletterError(null);
    try {
      const result = await sendNewsletter(newsletterSubject.trim(), newsletterMessage.trim());
      setNewsletterStatus(result.message);
      setNewsletterSubject("");
      setNewsletterMessage("");
      setPopup(null);
    } catch (err) {
      setNewsletterError(err instanceof Error ? err.message : "Send failed.");
    } finally {
      setSending(false);
    }
  }

  function askRemoveSubscriber(email: string) {
    setPopup({
      type: "confirm",
      title: "Remove subscriber",
      message: `Remove ${email} from the list?`,
      action: () => {
        void handleRemoveSubscriber(email);
      },
    });
  }

  async function handleRemoveSubscriber(email: string) {
    setPopup(null);
    setNewsletterError(null);
    try {
      await removeNewsletterSubscriber(email);
      setSubscribers((prev) => prev.filter((s) => s.email !== email));
      setNewsletterStatus(`Removed ${email}.`);
    } catch (err) {
      setNewsletterError(err instanceof Error ? err.message : "Could not remove subscriber.");
    }
  }

  function parseEmails(raw: string) {
    return [
      ...new Set(
        raw
          .split(/[\s,;]+/)
          .map((e) => e.trim().toLowerCase())
          .filter((e) => e.includes("@"))
      ),
    ];
  }

  async function handleAddSubscribers(e: FormEvent) {
    e.preventDefault();
    const emails = parseEmails(manualEmails);
    if (emails.length === 0) {
      setNewsletterError("Enter at least one valid email.");
      return;
    }

    setAddingSubscribers(true);
    setNewsletterStatus(null);
    setNewsletterError(null);
    let added = 0;
    let skipped = 0;
    const failures: string[] = [];

    for (const email of emails) {
      try {
        const result = await subscribeNewsletter(email);
        if (result.added) added += 1;
        else skipped += 1;
      } catch (err) {
        failures.push(email);
        console.error(err);
      }
    }

    await loadSubscribers();
    setManualEmails("");
    setAddingSubscribers(false);

    const parts = [`Added ${added}`];
    if (skipped) parts.push(`${skipped} already on the list`);
    if (failures.length) parts.push(`${failures.length} failed`);
    setNewsletterStatus(parts.join(" · ") + ".");
    if (!failures.length) setPopup(null);
    if (failures.length) {
      setNewsletterError(`Could not add: ${failures.join(", ")}`);
    }
  }

  async function copySubscriberEmails() {
    if (subscribers.length === 0) return;
    try {
      await navigator.clipboard.writeText(subscribers.map((s) => s.email).join("\n"));
      setNewsletterStatus("Copied all emails to clipboard.");
      setNewsletterError(null);
    } catch {
      setNewsletterError("Could not copy emails.");
    }
  }

  if (!hasAdminApi()) {
    return (
      <div className="min-h-screen bg-[#faf8f5] text-[#111111] flex items-center justify-center px-4">
        <div className="w-full max-w-md glass border border-stone-200 rounded-2xl p-8 space-y-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6d50a8] font-bold mb-2">Uncle Brew Admin</p>
            <h1 className="text-2xl font-black">API required</h1>
            <p className="text-sm text-stone-500 mt-2">
              Admin login and tools require <code className="text-stone-700">VITE_API_URL</code> pointing at the App
              Runner API. Set it in <code className="text-stone-700">.env</code> /{" "}
              <code className="text-stone-700">.env.production</code> and rebuild.
            </p>
          </div>
          <a href="/" className="block text-center text-sm text-stone-500 hover:text-[#111111]">
            Back to site
          </a>
        </div>
      </div>
    );
  }

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#faf8f5] text-[#111111] flex items-center justify-center px-4">
        <p className="text-stone-500">Checking admin session...</p>
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#faf8f5] text-[#111111] flex items-center justify-center px-4">
        <form onSubmit={handleLogin} className="w-full max-w-sm glass border border-stone-200 rounded-2xl p-8 space-y-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6d50a8] font-bold mb-2">Uncle Brew Admin</p>
            <h1 className="text-2xl font-black">Sign in</h1>
            <p className="text-sm text-stone-500 mt-1">Server-side password. Sessions expire and lock after failed attempts.</p>
          </div>
          <input type="text" name="username" autoComplete="username" className="hidden" tabIndex={-1} aria-hidden="true" />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            autoComplete="current-password"
            className="w-full px-4 py-3 rounded-xl bg-white border border-stone-200 text-[#111111] placeholder:text-stone-400 focus:outline-none focus:border-[#111111]"
            autoFocus
            disabled={loggingIn}
          />
          {passwordStatus && <p className="text-sm text-emerald-700">{passwordStatus}</p>}
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loggingIn || !password.trim()}
            className="w-full bg-[#111111] text-white hover:bg-[#333333] disabled:opacity-60 font-bold py-3 rounded-xl"
          >
            {loggingIn ? "Signing in..." : "Enter"}
          </button>
          <p className="text-[11px] text-stone-500 leading-relaxed">
            Password is checked on the server. After 5 failed tries your IP is locked for 15 minutes. Use a strong password and change it in Admin after first login.
          </p>
          <a href="/" className="block text-center text-sm text-stone-500 hover:text-[#111111]">
            Back to site
          </a>
        </form>
      </div>
    );
  }
return (
    <div className="min-h-screen bg-[#faf8f5] text-[#111111]">
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#faf8f5]/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-widest text-[#6d50a8] font-bold">Uncle Brew Admin</p>
            <h1 className="text-lg sm:text-xl font-black truncate">{activeNav?.label ?? "Admin"}</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void refresh()}
              className="px-3 py-2 rounded-xl border border-stone-200 text-sm text-[#111111] hover:bg-white/70"
            >
              Reload
            </button>
            <button
              type="button"
              onClick={() => void logout()}
              className="px-3 py-2 rounded-xl border border-stone-200 text-sm text-[#111111] hover:bg-white/70"
            >
              Log out
            </button>
            <a href="/" className="px-3 py-2 rounded-xl border border-stone-200 text-sm text-[#111111] hover:bg-white/70">
              View site
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6 md:py-8">
        <div className="flex flex-col md:flex-row gap-6 md:gap-8">
          <aside className="md:w-56 shrink-0">
            <nav
              className="md:sticky md:top-20 flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-1 md:pb-0 -mx-1 px-1"
              aria-label="Admin sections"
            >
              {ADMIN_NAV.map((group) => (
                <div
                  key={group.group}
                  className="flex md:flex-col gap-1.5 shrink-0 md:shrink md:mb-4 last:md:mb-0"
                >
                  <p className="hidden md:block text-[10px] uppercase tracking-widest text-stone-500 font-bold px-2 mb-1">
                    {group.group}
                  </p>
                  {group.items.map((item) => {
                    const active = section === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => goSection(item.id)}
                        className={`shrink-0 text-left rounded-xl px-3 py-2.5 transition-colors border ${
                          active
                            ? "bg-[#111111] border-[#111111] text-white"
                            : "bg-white border-stone-200 text-stone-700 hover:bg-stone-50 hover:text-[#111111]"
                        }`}
                      >
                        <span className="block text-sm font-semibold whitespace-nowrap">{item.label}</span>
                        <span className="hidden md:block text-[11px] text-stone-500 mt-0.5">{item.hint}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>
          </aside>

          <main className="flex-1 min-w-0 space-y-4 pb-24">
            {activeNav && <p className="text-sm text-stone-500 mb-2">{activeNav.hint}</p>}

            {loading && isSiteContent ? (
              <p className="text-stone-500">Loading current content...</p>
            ) : (
              <>
                {isSiteContent && (
                  <form
                    id="admin-site-form"
                    onSubmit={handleSave}
                    className="space-y-4"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && (e.target as HTMLElement).tagName !== "TEXTAREA") {
                        e.preventDefault();
                      }
                    }}
                  >
                    {section === "hero" && (
                      <section className="glass border border-stone-200 rounded-2xl p-6 space-y-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h2 className="text-lg font-bold">Hero & stats</h2>
                            <p className="text-xs text-stone-500 mt-1">
                              Shown on the homepage, footer, contact, FAQ, and locations page.
                            </p>
                          </div>
                          <button type="button" className={primaryBtn} onClick={() => setPopup({ type: "hero" })}>
                            Edit in popup
                          </button>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                          {[
                            ["Badge", draft.heroBadge],
                            ["Branches", draft.branchesCount],
                            ["Menu label", draft.menuLabel],
                            ["Hours", draft.hoursLabel],
                            ["Phone", draft.phoneDisplay],
                            ["Customers", draft.customersCount],
                          ].map(([label, value]) => (
                            <div key={label} className="rounded-xl border border-stone-200 bg-white p-3">
                              <div className="text-[10px] uppercase tracking-widest text-stone-500">{label}</div>
                              <div className="text-[#111111] font-semibold mt-1 truncate">{value || "n/a"}</div>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {section === "locations" && (
                      <section className="glass border border-stone-200 rounded-2xl p-6 space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <h2 className="text-lg font-bold">Branch locations</h2>
                            <p className="text-xs text-stone-500 mt-1">Add, edit, or remove locations in a popup.</p>
                          </div>
                          <button
                            type="button"
                            className={primaryBtn}
                            onClick={() => setPopup({ type: "location", id: addLocation() })}
                          >
                            Add location
                          </button>
                        </div>
                        {draft.locations.map((loc) => (
                          <div
                            key={loc.id}
                            className="rounded-xl border border-stone-200 bg-white p-4 flex flex-wrap items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="font-semibold text-[#111111]">{loc.name}</div>
                              <div className="text-xs text-stone-500 mt-0.5">
                                {loc.status}
                                {loc.address ? ` · ${loc.address}` : ""}
                                {loc.detail ? ` · ${loc.detail}` : ""}
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                className={ghostBtn}
                                onClick={() => setPopup({ type: "location", id: loc.id })}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="px-3 py-2 rounded-lg text-sm text-red-600 hover:text-red-700"
                                onClick={() =>
                                  setPopup({
                                    type: "confirm",
                                    title: "Remove location",
                                    message: `Remove ${loc.name}?`,
                                    action: () => {
                                      removeLocation(loc.id);
                                      setPopup(null);
                                    },
                                  })
                                }
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ))}
                      </section>
                    )}

                    {section === "menu" && (
                      <section className="glass border border-stone-200 rounded-2xl p-6 space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <h2 className="text-lg font-bold">Menu section</h2>
                            <p className="text-xs text-stone-500 mt-1">Edit intro copy and items in popups.</p>
                          </div>
                          <div className="flex gap-2">
                            <button type="button" className={ghostBtn} onClick={() => setPopup({ type: "menu-intro" })}>
                              Edit intro
                            </button>
                            <button
                              type="button"
                              className={primaryBtn}
                              onClick={() => setPopup({ type: "menu", id: addMenuItem() })}
                            >
                              Add item
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-stone-600">
                          {draft.menuTitle} · {draft.menuBadge || "No badge"}
                        </p>
                        {draft.menuItems.map((item) => (
                          <div
                            key={item.id}
                            className="rounded-xl border border-stone-200 bg-white p-4 flex items-center gap-4"
                          >
                            <div className="w-14 h-14 rounded-lg overflow-hidden border border-stone-200 bg-stone-100 shrink-0">
                              {item.imageUrl ? (
                                <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full text-[9px] text-stone-500 flex items-center justify-center">
                                  No img
                                </div>
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="font-semibold text-[#111111]">{item.name}</div>
                              <div className="text-xs text-stone-500">{item.status}</div>
                            </div>
                            <button
                              type="button"
                              className={ghostBtn}
                              onClick={() => setPopup({ type: "menu", id: item.id })}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="text-xs text-red-600 hover:text-red-700"
                              onClick={() =>
                                setPopup({
                                  type: "confirm",
                                  title: "Remove menu item",
                                  message: `Remove ${item.name}?`,
                                  action: () => {
                                    removeMenuItem(item.id);
                                    setPopup(null);
                                  },
                                })
                              }
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </section>
                    )}

                    {section === "faq" && (
                      <section className="glass border border-stone-200 rounded-2xl p-6 space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <h2 className="text-lg font-bold">FAQ</h2>
                            <p className="text-xs text-stone-500 mt-1">Add and edit questions in a popup.</p>
                          </div>
                          <button
                            type="button"
                            className={primaryBtn}
                            onClick={() => setPopup({ type: "faq", id: addFaq() })}
                          >
                            Add FAQ
                          </button>
                        </div>
                        {draft.faqs.map((faq) => (
                          <div
                            key={faq.id}
                            className="rounded-xl border border-stone-200 bg-white p-4 flex flex-wrap items-start justify-between gap-3"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="font-semibold text-[#111111]">{faq.question}</div>
                              <p className="text-xs text-stone-500 mt-1 line-clamp-2">{faq.answer}</p>
                            </div>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                className={ghostBtn}
                                onClick={() => setPopup({ type: "faq", id: faq.id })}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="text-xs text-red-600 hover:text-red-700 px-2"
                                onClick={() =>
                                  setPopup({
                                    type: "confirm",
                                    title: "Remove FAQ",
                                    message: `Remove “${faq.question}”?`,
                                    action: () => {
                                      removeFaq(faq.id);
                                      setPopup(null);
                                    },
                                  })
                                }
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ))}
                      </section>
                    )}

                    {section === "blog" && (
                      <section className="glass border border-stone-200 rounded-2xl p-6 space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <h2 className="text-lg font-bold">Blog posts</h2>
                            <p className="text-xs text-stone-500 mt-1">Write and publish posts in a popup.</p>
                          </div>
                          <button
                            type="button"
                            className={primaryBtn}
                            onClick={() => setPopup({ type: "blog", id: addBlogPost() })}
                          >
                            Add post
                          </button>
                        </div>
                        {draft.blogPosts.map((post) => (
                          <div
                            key={post.id}
                            className="rounded-xl border border-stone-200 bg-white p-4 flex flex-wrap items-start justify-between gap-3"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="font-semibold text-[#111111]">{post.title}</div>
                              <div className="text-xs text-stone-500 mt-1">
                                {post.published ? "Published" : "Draft"} · /blog/{post.slug}
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                className={ghostBtn}
                                onClick={() => setPopup({ type: "blog", id: post.id })}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="text-xs text-red-600 hover:text-red-700 px-2"
                                onClick={() =>
                                  setPopup({
                                    type: "confirm",
                                    title: "Remove post",
                                    message: `Remove “${post.title}”?`,
                                    action: () => {
                                      removeBlogPost(post.id);
                                      setPopup(null);
                                    },
                                  })
                                }
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ))}
                      </section>
                    )}
                  </form>
                )}

                {section === "smtp" && (
                  <section className="glass border border-stone-200 rounded-2xl p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-bold">SMTP / email</h2>
                        <p className="text-sm text-stone-500 mt-1">Mail server for newsletter and inquiry emails.</p>
                      </div>
                      <div className="flex gap-2">
                        <button type="button" className={ghostBtn} onClick={() => void loadSmtpSettings()}>
                          Refresh
                        </button>
                        <button type="button" className={primaryBtn} onClick={() => setPopup({ type: "smtp" })}>
                          Edit in popup
                        </button>
                      </div>
                    </div>
                    {smtpStatus && <p className="text-sm text-emerald-700">{smtpStatus}</p>}
                    {smtpError && <p className="text-sm text-red-600">{smtpError}</p>}
                    {smtpLoading ? (
                      <p className="text-sm text-stone-500">Loading SMTP settings...</p>
                    ) : (
                      <div className="rounded-xl border border-stone-200 bg-white p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-xs text-stone-500 block mb-0.5">Host</span>
                          <span className="text-stone-700">{smtpHost || "n/a"}</span>
                        </div>
                        <div>
                          <span className="text-xs text-stone-500 block mb-0.5">From</span>
                          <span className="text-stone-700">{smtpFromEmail || "n/a"}</span>
                        </div>
                        <div>
                          <span className="text-xs text-stone-500 block mb-0.5">Password configured</span>
                          <span className={smtpSettings?.passwordConfigured ? "text-emerald-700" : "text-amber-700"}>
                            {smtpSettings?.passwordConfigured ? "Yes" : "No"}
                          </span>
                        </div>
                      </div>
                    )}
                  </section>
                )}

                {section === "security" && (
                  <section className="glass border border-stone-200 rounded-2xl p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-bold">Change admin password</h2>
                        <p className="text-sm text-stone-500 mt-1">
                          New password must be at least 10 characters. Opens in a popup.
                        </p>
                      </div>
                      <button type="button" className={primaryBtn} onClick={() => setPopup({ type: "security" })}>
                        Change password
                      </button>
                    </div>
                    {passwordStatus && <p className="text-sm text-emerald-700">{passwordStatus}</p>}
                    {passwordError && <p className="text-sm text-red-600">{passwordError}</p>}
                  </section>
                )}

                {section === "facebook" && (
                  <section className="glass border border-stone-200 rounded-2xl p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-bold">Facebook feed token</h2>
                        <p className="text-sm text-stone-500 mt-1">Page ID and access token for the live feed.</p>
                      </div>
                      <div className="flex gap-2">
                        <button type="button" className={ghostBtn} onClick={() => void loadFacebookSettings()}>
                          Refresh
                        </button>
                        <button type="button" className={primaryBtn} onClick={() => setPopup({ type: "facebook" })}>
                          Edit in popup
                        </button>
                      </div>
                    </div>
                    {fbStatus && <p className="text-sm text-emerald-700">{fbStatus}</p>}
                    {fbError && <p className="text-sm text-red-600">{fbError}</p>}
                    {fbLoading ? (
                      <p className="text-sm text-stone-500">Loading Facebook settings...</p>
                    ) : (
                      <div className="rounded-xl border border-stone-200 bg-white p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-xs text-stone-500 block mb-0.5">Page ID</span>
                          <span className="text-stone-700 font-medium">{fbSettings?.pageId || "n/a"}</span>
                        </div>
                        <div>
                          <span className="text-xs text-stone-500 block mb-0.5">Token configured</span>
                          <span className={fbSettings?.tokenConfigured ? "text-emerald-700" : "text-amber-700"}>
                            {fbSettings?.tokenConfigured ? "Yes" : "No"}
                          </span>
                        </div>
                      </div>
                    )}
                  </section>
                )}

                {section === "newsletter" && (
                  <section className="glass border border-stone-200 rounded-2xl p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-bold">Newsletter</h2>
                        <p className="text-sm text-stone-500 mt-1">Add emails and send updates from popups.</p>
                      </div>
                      {hasNewsletterApi() && (
                        <div className="flex gap-2">
                          <button type="button" className={ghostBtn} onClick={() => void loadSubscribers()}>
                            Refresh
                          </button>
                          <button
                            type="button"
                            className={ghostBtn}
                            onClick={() => setPopup({ type: "newsletter-add" })}
                          >
                            Add emails
                          </button>
                          <button
                            type="button"
                            className={primaryBtn}
                            onClick={() => setPopup({ type: "newsletter-send" })}
                          >
                            Compose send
                          </button>
                        </div>
                      )}
                    </div>
                    {newsletterStatus && <p className="text-sm text-emerald-700">{newsletterStatus}</p>}
                    {newsletterError && <p className="text-sm text-red-600">{newsletterError}</p>}
                    {!hasNewsletterApi() ? (
                      <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-100">
                        Set <code className="text-amber-50">VITE_API_URL</code> to enable newsletter sends.
                      </div>
                    ) : (
                      <div className="rounded-xl border border-stone-200 bg-white p-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-sm font-bold text-stone-900">
                            {newsletterLoading
                              ? "Loading..."
                              : `${subscribers.length} subscriber${subscribers.length === 1 ? "" : "s"}`}
                          </h3>
                          <button
                            type="button"
                            onClick={() => void copySubscriberEmails()}
                            disabled={subscribers.length === 0}
                            className="px-3 py-1.5 rounded-lg border border-stone-200 text-xs text-[#111111] hover:bg-white/70 disabled:opacity-40"
                          >
                            Copy emails
                          </button>
                        </div>
                        {subscribers.length > 0 ? (
                          <ul className="max-h-56 overflow-y-auto rounded-xl border border-stone-200 divide-y divide-stone-100 bg-white">
                            {subscribers.map((s) => (
                              <li
                                key={s.email}
                                className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm"
                              >
                                <div className="truncate text-stone-700 font-medium">{s.email}</div>
                                <button
                                  type="button"
                                  onClick={() => askRemoveSubscriber(s.email)}
                                  className="shrink-0 text-xs text-red-600 hover:text-red-700"
                                >
                                  Remove
                                </button>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          !newsletterLoading && (
                            <p className="text-sm text-stone-500">No subscribers yet.</p>
                          )
                        )}
                      </div>
                    )}
                  </section>
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {popup && (
        <AdminModal
          wide={popup.type === "hero" || popup.type === "blog" || popup.type === "menu"}
          title={
            popup.type === "hero"
              ? "Edit hero & stats"
              : popup.type === "menu-intro"
                ? "Edit menu intro"
                : popup.type === "location"
                  ? "Edit location"
                  : popup.type === "menu"
                    ? "Edit menu item"
                    : popup.type === "faq"
                      ? "Edit FAQ"
                      : popup.type === "blog"
                        ? "Edit blog post"
                        : popup.type === "smtp"
                          ? "Edit SMTP / email"
                          : popup.type === "facebook"
                            ? "Edit Facebook feed"
                            : popup.type === "security"
                              ? "Change admin password"
                              : popup.type === "newsletter-add"
                                ? "Add subscriber emails"
                                : popup.type === "newsletter-send"
                                  ? "Send newsletter"
                                  : popup.title
          }
          onClose={() => setPopup(null)}
        >
          {popup.type === "confirm" && (
            <div className="space-y-4">
              <p className="text-sm text-stone-600">{popup.message}</p>
              <div className="flex justify-end gap-2">
                <button type="button" className={ghostBtn} onClick={() => setPopup(null)}>
                  Cancel
                </button>
                <button
                  type="button"
                  className={primaryBtn}
                  onClick={() => popup.action()}
                >
                  Confirm
                </button>
              </div>
            </div>
          )}

          {popup.type === "hero" && (
            <div className="space-y-3">
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Hero badge</span>
                <input
                  value={draft.heroBadge}
                  onChange={(e) => setDraft({ ...draft, heroBadge: e.target.value })}
                  className={fieldClass}
                />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-stone-500">Branches count</span>
                  <input
                    value={draft.branchesCount}
                    onChange={(e) => setDraft({ ...draft, branchesCount: e.target.value })}
                    className={fieldClass}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-stone-500">Customers count</span>
                  <input
                    value={draft.customersCount}
                    onChange={(e) => setDraft({ ...draft, customersCount: e.target.value })}
                    className={fieldClass}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-stone-500">Opening label</span>
                  <input
                    value={draft.openingLabel}
                    onChange={(e) => setDraft({ ...draft, openingLabel: e.target.value })}
                    className={fieldClass}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-stone-500">Followers count</span>
                  <input
                    value={draft.followersCount}
                    onChange={(e) => setDraft({ ...draft, followersCount: e.target.value })}
                    className={fieldClass}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-stone-500">Menu label</span>
                  <input
                    value={draft.menuLabel}
                    onChange={(e) => setDraft({ ...draft, menuLabel: e.target.value })}
                    className={fieldClass}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-stone-500">Hours</span>
                  <input
                    value={draft.hoursLabel}
                    onChange={(e) => setDraft({ ...draft, hoursLabel: e.target.value })}
                    className={fieldClass}
                  />
                </label>
              </div>
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Phone</span>
                <input
                  value={draft.phoneDisplay}
                  onChange={(e) => setDraft({ ...draft, phoneDisplay: e.target.value })}
                  className={fieldClass}
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Branches blurb</span>
                <textarea
                  value={draft.branchesBlurb}
                  onChange={(e) => setDraft({ ...draft, branchesBlurb: e.target.value })}
                  rows={3}
                  className={`${fieldClass} resize-y`}
                />
              </label>
              <button type="button" className={primaryBtn} onClick={() => setPopup(null)}>
                Done
              </button>
            </div>
          )}

          {popup.type === "menu-intro" && (
            <div className="space-y-3">
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Title</span>
                <input
                  value={draft.menuTitle}
                  onChange={(e) => setDraft({ ...draft, menuTitle: e.target.value })}
                  className={fieldClass}
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Description</span>
                <textarea
                  value={draft.menuDescription}
                  onChange={(e) => setDraft({ ...draft, menuDescription: e.target.value })}
                  rows={3}
                  className={`${fieldClass} resize-y`}
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Section badge</span>
                <input
                  value={draft.menuBadge}
                  onChange={(e) => setDraft({ ...draft, menuBadge: e.target.value })}
                  className={fieldClass}
                />
              </label>
              <button type="button" className={primaryBtn} onClick={() => setPopup(null)}>
                Done
              </button>
            </div>
          )}

          {popup.type === "location" &&
            (() => {
              const loc = draft.locations.find((item) => item.id === popup.id);
              if (!loc) return <p className="text-sm text-stone-500">Location not found.</p>;
              return (
                <div className="space-y-3">
                  <label className="block space-y-1">
                    <span className="text-xs text-stone-500">Name</span>
                    <input
                      value={loc.name}
                      onChange={(e) => updateLocation(loc.id, { name: e.target.value })}
                      className={fieldClass}
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-stone-500">Status</span>
                    <select
                      value={loc.status}
                      onChange={(e) => updateLocation(loc.id, { status: e.target.value as BranchStatus })}
                      className={fieldClass}
                    >
                      {BRANCH_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-stone-500">Address</span>
                    <input
                      value={loc.address}
                      onChange={(e) => updateLocation(loc.id, { address: e.target.value })}
                      className={fieldClass}
                      placeholder="Street, city, province"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-stone-500">Detail</span>
                    <input
                      value={loc.detail}
                      onChange={(e) => updateLocation(loc.id, { detail: e.target.value })}
                      className={fieldClass}
                    />
                  </label>
                  <button type="button" className={primaryBtn} onClick={() => setPopup(null)}>
                    Done
                  </button>
                </div>
              );
            })()}

          {popup.type === "menu" &&
            (() => {
              const item = draft.menuItems.find((m) => m.id === popup.id);
              if (!item) return <p className="text-sm text-stone-500">Item not found.</p>;
              return (
                <div className="space-y-3">
                  <div className="aspect-square w-28 rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full text-xs text-stone-500 flex items-center justify-center">
                        No image
                      </div>
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    className="block w-full text-xs text-stone-500 file:mr-2 file:py-1.5 file:px-2 file:rounded-lg file:border-0 file:bg-[#111111] file:text-white file:text-xs file:font-semibold"
                    onChange={(e) => {
                      const file = e.target.files?.[0] ?? null;
                      void handleMenuImageUpload(item.id, file);
                      e.target.value = "";
                    }}
                  />
                  <label className="block space-y-1">
                    <span className="text-xs text-stone-500">Name</span>
                    <input
                      value={item.name}
                      onChange={(e) => updateMenuItem(item.id, { name: e.target.value })}
                      className={fieldClass}
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-stone-500">Status</span>
                    <select
                      value={item.status}
                      onChange={(e) => updateMenuItem(item.id, { status: e.target.value as MenuStatus })}
                      className={fieldClass}
                    >
                      {MENU_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-stone-500">Detail</span>
                    <input
                      value={item.detail}
                      onChange={(e) => updateMenuItem(item.id, { detail: e.target.value })}
                      className={fieldClass}
                    />
                  </label>
                  <button type="button" className={primaryBtn} onClick={() => setPopup(null)}>
                    Done
                  </button>
                </div>
              );
            })()}

          {popup.type === "faq" &&
            (() => {
              const faq = draft.faqs.find((f) => f.id === popup.id);
              if (!faq) return <p className="text-sm text-stone-500">FAQ not found.</p>;
              return (
                <div className="space-y-3">
                  <label className="block space-y-1">
                    <span className="text-xs text-stone-500">Question</span>
                    <input
                      value={faq.question}
                      onChange={(e) => updateFaq(faq.id, { question: e.target.value })}
                      className={fieldClass}
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-stone-500">Answer</span>
                    <textarea
                      value={faq.answer}
                      onChange={(e) => updateFaq(faq.id, { answer: e.target.value })}
                      rows={5}
                      className={`${fieldClass} resize-y`}
                    />
                  </label>
                  <button type="button" className={primaryBtn} onClick={() => setPopup(null)}>
                    Done
                  </button>
                </div>
              );
            })()}

          {popup.type === "blog" &&
            (() => {
              const post = draft.blogPosts.find((p) => p.id === popup.id);
              if (!post) return <p className="text-sm text-stone-500">Post not found.</p>;
              return (
                <div className="space-y-3">
                  <label className="block space-y-1">
                    <span className="text-xs text-stone-500">Title</span>
                    <input
                      value={post.title}
                      onChange={(e) => updateBlogPost(post.id, { title: e.target.value })}
                      className={fieldClass}
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-stone-500">URL slug</span>
                    <input
                      value={post.slug}
                      onChange={(e) => updateBlogPost(post.id, { slug: e.target.value })}
                      className={fieldClass}
                    />
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="block space-y-1">
                      <span className="text-xs text-stone-500">Published date</span>
                      <input
                        type="date"
                        value={post.publishedAt.slice(0, 10)}
                        onChange={(e) => updateBlogPost(post.id, { publishedAt: e.target.value })}
                        className={fieldClass}
                      />
                    </label>
                    <label className="flex items-center gap-2 mt-6 text-sm">
                      <input
                        type="checkbox"
                        checked={post.published}
                        onChange={(e) => updateBlogPost(post.id, { published: e.target.checked })}
                      />
                      Published
                    </label>
                  </div>
                  <label className="block space-y-1">
                    <span className="text-xs text-stone-500">Excerpt</span>
                    <textarea
                      value={post.excerpt}
                      onChange={(e) => updateBlogPost(post.id, { excerpt: e.target.value })}
                      rows={2}
                      className={`${fieldClass} resize-y`}
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-stone-500">Body</span>
                    <textarea
                      value={post.body}
                      onChange={(e) => updateBlogPost(post.id, { body: e.target.value })}
                      rows={8}
                      className={`${fieldClass} resize-y font-mono text-sm`}
                    />
                  </label>
                  <div className="flex justify-between gap-2">
                    <a
                      href={`/blog/${post.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-stone-500 hover:text-[#111111] self-center"
                    >
                      Preview
                    </a>
                    <button type="button" className={primaryBtn} onClick={() => setPopup(null)}>
                      Done
                    </button>
                  </div>
                </div>
              );
            })()}

          {popup.type === "smtp" && (
            <form onSubmit={handleSaveSmtp} className="space-y-3">
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Host</span>
                <input value={smtpHost} onChange={(e) => setSmtpHost(e.target.value)} className={fieldClass} />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-stone-500">Port</span>
                  <input
                    type="number"
                    min={1}
                    value={smtpPort}
                    onChange={(e) => setSmtpPort(Number(e.target.value))}
                    className={fieldClass}
                  />
                </label>
                <label className="flex items-center gap-2 pt-6 text-sm">
                  <input type="checkbox" checked={smtpSsl} onChange={(e) => setSmtpSsl(e.target.checked)} />
                  SSL/TLS
                </label>
              </div>
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Username</span>
                <input
                  value={smtpUsername}
                  onChange={(e) => setSmtpUsername(e.target.value)}
                  autoComplete="off"
                  className={fieldClass}
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Password (blank = keep current)</span>
                <input
                  type="password"
                  value={smtpPassword}
                  onChange={(e) => setSmtpPassword(e.target.value)}
                  autoComplete="new-password"
                  className={fieldClass}
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">From email</span>
                <input
                  type="email"
                  value={smtpFromEmail}
                  onChange={(e) => setSmtpFromEmail(e.target.value)}
                  className={fieldClass}
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">From name</span>
                <input value={smtpFromName} onChange={(e) => setSmtpFromName(e.target.value)} className={fieldClass} />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Primary recipient</span>
                <input
                  type="email"
                  value={smtpRecipient}
                  onChange={(e) => setSmtpRecipient(e.target.value)}
                  className={fieldClass}
                />
              </label>
              {smtpError && <p className="text-sm text-red-600">{smtpError}</p>}
              <button type="submit" disabled={smtpSaving} className={primaryBtn}>
                {smtpSaving ? "Saving..." : "Save SMTP settings"}
              </button>
            </form>
          )}

          {popup.type === "facebook" && (
            <form onSubmit={handleSaveFacebook} className="space-y-3">
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Page ID</span>
                <input value={fbPageId} onChange={(e) => setFbPageId(e.target.value)} className={fieldClass} />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">New Page Access Token</span>
                <input
                  type="password"
                  value={fbToken}
                  onChange={(e) => setFbToken(e.target.value)}
                  autoComplete="new-password"
                  className={fieldClass}
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Cache minutes</span>
                <input
                  type="number"
                  min={1}
                  value={fbCacheMinutes}
                  onChange={(e) => setFbCacheMinutes(Number(e.target.value))}
                  className={fieldClass}
                />
              </label>
              {fbError && <p className="text-sm text-red-600">{fbError}</p>}
              <button type="submit" disabled={fbSaving} className={primaryBtn}>
                {fbSaving ? "Saving..." : "Save Facebook settings"}
              </button>
            </form>
          )}

          {popup.type === "security" && (
            <form onSubmit={handleChangePassword} className="space-y-3" autoComplete="off">
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Current password</span>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  autoComplete="off"
                  className={fieldClass}
                  required
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">New password (min 10)</span>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  minLength={10}
                  className={fieldClass}
                  required
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Confirm new password</span>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  minLength={10}
                  className={fieldClass}
                  required
                />
              </label>
              {passwordError && <p className="text-sm text-red-600">{passwordError}</p>}
              <button type="submit" disabled={passwordSaving} className={primaryBtn}>
                {passwordSaving ? "Updating..." : "Update password"}
              </button>
            </form>
          )}

          {popup.type === "newsletter-add" && (
            <form onSubmit={handleAddSubscribers} className="space-y-3">
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Emails (one per line or commas)</span>
                <textarea
                  value={manualEmails}
                  onChange={(e) => setManualEmails(e.target.value)}
                  rows={5}
                  className={`${fieldClass} resize-y`}
                />
              </label>
              {newsletterError && <p className="text-sm text-red-600">{newsletterError}</p>}
              <button
                type="submit"
                disabled={addingSubscribers || !manualEmails.trim()}
                className={primaryBtn}
              >
                {addingSubscribers ? "Adding..." : "Add to list"}
              </button>
            </form>
          )}

          {popup.type === "newsletter-send" && (
            <form onSubmit={handleSendNewsletter} className="space-y-3">
              <p className="text-xs text-stone-500">Sends to {subscribers.length} subscriber(s).</p>
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Subject</span>
                <input
                  value={newsletterSubject}
                  onChange={(e) => setNewsletterSubject(e.target.value)}
                  className={fieldClass}
                  required
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-stone-500">Message</span>
                <textarea
                  value={newsletterMessage}
                  onChange={(e) => setNewsletterMessage(e.target.value)}
                  rows={6}
                  className={`${fieldClass} resize-y`}
                  required
                />
              </label>
              {newsletterError && <p className="text-sm text-red-600">{newsletterError}</p>}
              <button type="submit" disabled={sending || subscribers.length === 0} className={primaryBtn}>
                {sending ? "Sending..." : `Send to all (${subscribers.length})`}
              </button>
            </form>
          )}
        </AdminModal>
      )}

      {isSiteContent && !loading && (
        <div className="fixed bottom-0 inset-x-0 z-40 border-t border-stone-200 bg-[#faf8f5]/95 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 text-sm">
              {status && <p className="text-emerald-700 truncate">{status}</p>}
              {error && <p className="text-red-600 truncate">{error}</p>}
              {!status && !error && (
                <p className="text-stone-500 truncate">
                  {hasRemoteConfig()
                    ? "Edits save live for all visitors via the API."
                    : "Save needs API + signed-in admin session."}
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDraft(defaultSiteConfig)}
                className="px-4 py-2.5 rounded-xl border border-stone-200 text-[#111111] hover:bg-white/70 text-sm"
              >
                Reset defaults
              </button>
              <button
                type="submit"
                form="admin-site-form"
                disabled={saving}
                className="bg-[#111111] text-white hover:bg-[#333333] disabled:opacity-60 font-bold px-5 py-2.5 rounded-xl text-sm"
              >
                {saving ? "Saving..." : "Save website content"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

