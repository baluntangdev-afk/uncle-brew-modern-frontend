import { useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useSiteConfig } from "../context/SiteConfigContext";
import { renderBlogBody } from "../utils/blogBody";

type Props = {
  slug: string;
};

export default function BlogPostPage({ slug }: Props) {
  const { config } = useSiteConfig();
  const post = config.blogPosts.find((p) => p.slug === slug && p.published);

  useEffect(() => {
    if (!post) return;

    const title = `${post.title} | Uncle Brew Blog`;
    const description = post.excerpt || `${post.title}. Uncle Brew coffee updates in Cebu.`;
    const url = `https://unclebrewcoffee.com/blog/${post.slug}`;
    document.title = title;

    const setMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta("description", description);
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:url", url, "property");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "blog-post-jsonld";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      url,
      author: { "@type": "Organization", name: "Uncle Brew Coffee" },
      publisher: {
        "@type": "Organization",
        name: "Uncle Brew Coffee",
        logo: { "@type": "ImageObject", url: "https://unclebrewcoffee.com/assets/uncle-brew-logo.png" },
      },
    });
    document.head.appendChild(script);
    return () => {
      document.getElementById("blog-post-jsonld")?.remove();
    };
  }, [post]);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900">
        <Header />
        <main className="flex-1 pt-24 pb-16 px-4 flex flex-col items-center justify-center text-center">
          <h1 className="text-3xl font-black text-stone-900 mb-3">Post not found</h1>
          <p className="text-stone-500 mb-6">This article may be unpublished or the link is outdated.</p>
          <a href="/blog" className="text-[#6d50a8] font-semibold underline underline-offset-2">
            Back to blog
          </a>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900 overflow-x-hidden">
      <Header />
      <main className="flex-1 pt-24 pb-16 px-4">
        <article className="max-w-3xl mx-auto">
          <a
            href="/blog"
            className="inline-block text-sm text-stone-500 hover:text-stone-900 mb-6 transition-colors"
          >
            ← All posts
          </a>
          <header className="mb-8">
            <time
              dateTime={post.publishedAt}
              className="text-xs font-bold uppercase tracking-widest text-stone-500"
            >
              {post.publishedAt}
            </time>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-stone-900 mt-3 mb-4 leading-tight">
              {post.title}
            </h1>
            {post.excerpt && <p className="text-lg text-stone-500 leading-relaxed">{post.excerpt}</p>}
          </header>
          <div className="prose-uncle-brew">{renderBlogBody(post.body)}</div>
          <div className="mt-12 pt-8 border-t border-stone-200 flex flex-wrap gap-4 text-sm">
            <a href="/locations" className="text-[#6d50a8] font-semibold hover:underline">
              Locations in Cebu
            </a>
            <a href="/locations/minglanilla" className="text-[#6d50a8] font-semibold hover:underline">
              Uncle Brew Minglanilla
            </a>
            <a href="/#faq" className="text-[#6d50a8] font-semibold hover:underline">
              FAQ
            </a>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
