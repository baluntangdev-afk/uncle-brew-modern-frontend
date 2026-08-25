import Header from "../components/Header";
import Footer from "../components/Footer";
import { useSiteConfig } from "../context/SiteConfigContext";

export default function BlogPage() {
  const { config } = useSiteConfig();
  const posts = [...config.blogPosts]
    .filter((p) => p.published)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900 overflow-x-hidden">
      <a
        href="#blog-main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#111111] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to content
      </a>
      <Header />
      <main id="blog-main" className="flex-1 pt-24 pb-16 px-4">
        <div className="max-w-3xl mx-auto">
          <header className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#6d50a8] mb-3">
              Blog
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-stone-900 mb-4 leading-tight">
              Uncle Brew coffee <span className="text-gradient">updates</span>
            </h1>
            <p className="text-stone-500 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              Branch openings, location guides, and community news from Uncle Brew in Cebu, including Minglanilla
              now open.
            </p>
          </header>

          {posts.length === 0 ? (
            <p className="text-center text-stone-500">No posts published yet.</p>
          ) : (
            <ul className="space-y-4">
              {posts.map((post) => (
                <li key={post.id}>
                  <a
                    href={`/blog/${post.slug}`}
                    className="block glass border border-stone-200/80 hover:border-[#111111]/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <time
                      dateTime={post.publishedAt}
                      className="text-xs font-bold uppercase tracking-widest text-stone-500"
                    >
                      {post.publishedAt}
                    </time>
                    <h2 className="text-xl sm:text-2xl font-black text-stone-900 mt-2 mb-2">{post.title}</h2>
                    <p className="text-sm text-stone-500 leading-relaxed">{post.excerpt}</p>
                    <span className="inline-block mt-4 text-sm font-semibold text-[#6d50a8]">Read more →</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
