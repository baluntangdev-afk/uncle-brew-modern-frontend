import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./pages/App";
import AdminPage from "./pages/Admin";
import CourtsCebuPage from "./pages/CourtsCebu";
import MinglanillaPage from "./pages/Minglanilla";
import BlogPage from "./pages/Blog";
import BlogPostPage from "./pages/BlogPost";
import { SiteConfigProvider } from "./context/SiteConfigContext";

type RouteKind = "home" | "admin" | "locations" | "minglanilla" | "blog" | "blogPost";

const SITE_URL = "https://unclebrewcoffee.com";

const HOME_TITLE = "Uncle Brew Coffee Cebu | Specialty Coffee & Branches";
const LOCATIONS_TITLE = "Uncle Brew Locations in Cebu | Main Branch, Minglanilla & More";
const LOCATIONS_DESCRIPTION =
  "Find Uncle Brew Coffee in Cebu: {courtsCount} branches, open {hoursLabel}. Main branch in Cebu City. Now open in Minglanilla. Order on Grab or foodpanda.";
const MINGLANILLA_TITLE = "Uncle Brew Minglanilla | Coffee in South Cebu";
const MINGLANILLA_DESCRIPTION =
  "Visit Uncle Brew in Minglanilla, now open. Specialty coffee in south Cebu. Order on Grab or foodpanda, or call 0917 000 0000.";
const BLOG_TITLE = "Uncle Brew Blog | Coffee News in Cebu";
const BLOG_DESCRIPTION =
  "Uncle Brew Coffee updates in Cebu: Minglanilla now open, branch news, menu highlights, and ordering guides.";

function setMeta(name: string, content: string, attr: "name" | "property" = "name") {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = href;
}

function applyDocumentSeo(route: RouteKind, blogSlug?: string) {
  const robots = document.querySelector('meta[name="robots"]');

  if (route === "admin") {
    document.title = "Admin | Uncle Brew";
    if (robots) robots.setAttribute("content", "noindex, nofollow");
    return;
  }

  if (robots) robots.setAttribute("content", "index, follow, max-image-preview:large");

  if (route === "locations") {
    document.title = LOCATIONS_TITLE;
    setMeta("description", LOCATIONS_DESCRIPTION.replace("{courtsCount}", "3+").replace("{hoursLabel}", "7AM-10PM daily"));
    setMeta("og:title", LOCATIONS_TITLE, "property");
    setMeta("og:description", LOCATIONS_DESCRIPTION.replace("{courtsCount}", "3+").replace("{hoursLabel}", "7AM-10PM daily"), "property");
    setMeta("og:url", `${SITE_URL}/locations`, "property");
    setMeta("twitter:title", LOCATIONS_TITLE);
    setMeta("twitter:description", LOCATIONS_DESCRIPTION.replace("{courtsCount}", "3+").replace("{hoursLabel}", "7AM-10PM daily"));
    setCanonical(`${SITE_URL}/locations`);
    return;
  }

  if (route === "minglanilla") {
    document.title = MINGLANILLA_TITLE;
    setMeta("description", MINGLANILLA_DESCRIPTION);
    setMeta("og:title", MINGLANILLA_TITLE, "property");
    setMeta("og:description", MINGLANILLA_DESCRIPTION, "property");
    setMeta("og:url", `${SITE_URL}/locations/minglanilla`, "property");
    setMeta("twitter:title", MINGLANILLA_TITLE);
    setMeta("twitter:description", MINGLANILLA_DESCRIPTION);
    setCanonical(`${SITE_URL}/locations/minglanilla`);
    return;
  }

  if (route === "blog") {
    document.title = BLOG_TITLE;
    setMeta("description", BLOG_DESCRIPTION);
    setMeta("og:title", BLOG_TITLE, "property");
    setMeta("og:description", BLOG_DESCRIPTION, "property");
    setMeta("og:url", `${SITE_URL}/blog`, "property");
    setMeta("twitter:title", BLOG_TITLE);
    setMeta("twitter:description", BLOG_DESCRIPTION);
    setCanonical(`${SITE_URL}/blog`);
    return;
  }

  if (route === "blogPost" && blogSlug) {
    const title = `${blogSlug.replace(/-/g, " ")} | Uncle Brew Blog`;
    const description = `Read "${blogSlug.replace(/-/g, " ")}" on the Uncle Brew Coffee blog. Branches and community in Cebu.`;
    const url = `${SITE_URL}/blog/${blogSlug}`;
    document.title = title;
    setMeta("description", description);
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:url", url, "property");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setCanonical(url);
    return;
  }

  document.title = HOME_TITLE;
  setMeta(
    "description",
    "Specialty coffee in Cebu at Uncle Brew. 3+ branches, open 7AM-10PM. Minglanilla now open. Order on Grab or foodpanda. Call 0917 000 0000."
  );
  setMeta("og:title", HOME_TITLE, "property");
  setMeta(
    "og:description",
    "3+ Uncle Brew branches in Cebu. Flagship in Cebu City and now open in Minglanilla. Order on Grab or foodpanda.",
    "property"
  );
  setMeta("og:url", `${SITE_URL}/`, "property");
  setCanonical(`${SITE_URL}/`);
}

function Root() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const hash = window.location.hash.replace(/^#\/?/, "");

  let route: RouteKind = "home";
  let blogSlug: string | undefined;

  if (path === "/admin" || hash === "admin") route = "admin";
  else if (path === "/locations/minglanilla") route = "minglanilla";
  else if (path === "/locations") route = "locations";
  else if (path === "/locations/minglanilla" || path === "/pickleball-courts-minglanilla") route = "minglanilla";
  else if (path === "/locations") route = "locations";
  else if (path === "/blog") route = "blog";
  else if (path.startsWith("/blog/")) {
    route = "blogPost";
    blogSlug = decodeURIComponent(path.slice("/blog/".length));
  }

  applyDocumentSeo(route, blogSlug);

  let page = <App />;
  if (route === "admin") page = <AdminPage />;
  else if (route === "minglanilla") page = <MinglanillaPage />;
  else if (route === "locations") page = <CourtsCebuPage />;
  else if (route === "blog") page = <BlogPage />;
  else if (route === "blogPost" && blogSlug) page = <BlogPostPage slug={blogSlug} />;

  return <SiteConfigProvider>{page}</SiteConfigProvider>;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
