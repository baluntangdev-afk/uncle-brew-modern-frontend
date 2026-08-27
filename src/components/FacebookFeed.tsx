import { useEffect, useState } from "react";
import {
  fetchFacebookPageStats,
  fetchFacebookPosts,
  formatFollowerCount,
  hasSocialApi,
  type FacebookPost,
} from "../config/facebookFeedApi";
import DeliveryLinks from "./DeliveryLinks";
import { venueFacts } from "../config/venueFacts";
import { useSiteConfig } from "../context/SiteConfigContext";

const FB_PAGE_URL = venueFacts.facebookUrl;

function formatPostDate(value?: string | null) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function excerpt(text?: string | null, max = 140) {
  if (!text) return "View this update on Facebook.";
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max).trim()}?`;
}

function PostSkeleton() {
  return (
    <div className="h-full rounded-2xl border border-white/8 bg-[#121212] overflow-hidden animate-pulse flex flex-col">
      <div className="aspect-[4/3] bg-white/70" />
      <div className="p-5 space-y-3 flex-1">
        <div className="h-3 w-24 rounded bg-white/10" />
        <div className="h-3 w-full rounded bg-white/10" />
        <div className="h-3 w-full rounded bg-white/10" />
        <div className="h-3 w-2/3 rounded bg-white/10" />
      </div>
    </div>
  );
}

function PostImage({ src, href }: { src?: string | null; href: string }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <a href={href} target="_blank" rel="noreferrer noopener" className="block relative aspect-[4/3] bg-[#1a1a1a] overflow-hidden">
      {showImage ? (
        <img
          src={src!}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1a1a1a] via-[#141414] to-[#2a0a0a]">
          <div className="w-12 h-12 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
            <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.99H7.898v-2.888h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.773-1.63 1.563v1.875h2.773l-.443 2.888h-2.33V21.878C18.343 21.128 22 16.991 22 12z" />
            </svg>
          </div>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
    </a>
  );
}

function PostCard({ post }: { post: FacebookPost }) {
  const href = post.permalinkUrl || FB_PAGE_URL;

  return (
    <article className="group h-full flex flex-col rounded-2xl border border-white/8 bg-[#121212] overflow-hidden shadow-xl shadow-black/40 hover:border-[#111111]/40 transition-all duration-300 hover:-translate-y-1">
      <PostImage src={post.imageUrl} href={href} />

      <div className="flex flex-col flex-1 p-5 min-h-[190px]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
            {formatPostDate(post.createdTime) || "Facebook"}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-400">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            Post
          </span>
        </div>

        <p className="text-sm text-stone-700 leading-relaxed line-clamp-4 min-h-[5.5rem]">{excerpt(post.message)}</p>

        <a
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-auto pt-5 inline-flex items-center gap-2 text-sm font-bold text-stone-900 hover:text-[#6d50a8] transition-colors"
        >
          View on Facebook
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </article>
  );
}

function FallbackCard({ index }: { index: number }) {
  return (
    <article className="h-full flex flex-col rounded-2xl border border-white/8 bg-[#121212] overflow-hidden">
      <div className="aspect-[4/3] bg-gradient-to-br from-[#1a1a1a] to-[#2a0a0a] flex items-center justify-center">
        <span className="text-3xl font-black text-stone-900/10">{index}</span>
      </div>
      <div className="p-5 flex flex-col flex-1 min-h-[190px]">
        <p className="text-sm text-stone-500 leading-relaxed line-clamp-4 min-h-[5.5rem]">
          Latest drinks, branch news, and community updates are on our Facebook page.
        </p>
        <a
          href={FB_PAGE_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-auto pt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300"
        >
          Open Facebook
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </article>
  );
}

export default function FacebookFeed() {
  const { config } = useSiteConfig();
  const [posts, setPosts] = useState<FacebookPost[]>([]);
  const [followersLabel, setFollowersLabel] = useState(config.followersCount);
  const [loading, setLoading] = useState(hasSocialApi());
  const [error, setError] = useState<string | null>(null);

  const stats = [
    { value: followersLabel, label: "Followers" },
    { value: config.branchesCount, label: "Branches" },
    { value: config.customersCount, label: "Customers" },
  ];

  useEffect(() => {
    setFollowersLabel(config.followersCount);
  }, [config.followersCount]);

  useEffect(() => {
    if (!hasSocialApi()) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const [data, pageStats] = await Promise.all([
          fetchFacebookPosts(3),
          fetchFacebookPageStats().catch(() => null),
        ]);
        if (cancelled) return;
        setPosts(data.slice(0, 3));
        if (pageStats && pageStats.followersCount > 0) {
          setFollowersLabel(formatFollowerCount(pageStats.followersCount));
        }
      } catch (err) {
        if (!cancelled) {
          setPosts([]);
          setError(err instanceof Error ? err.message : "Could not load posts.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="py-16 sm:py-24 px-4 bg-[#faf8f5] text-stone-700 overflow-hidden" id="feed">
      <div className="max-w-6xl mx-auto w-full min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="min-w-0">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#6d50a8] mb-3">Social</span>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-900 leading-tight">
              Latest from<br />
              <span className="text-gradient">Uncle Brew</span>
            </h2>
          </div>
          <a
            href={FB_PAGE_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center justify-center gap-2 glass border border-stone-200 hover:border-blue-500/40 text-stone-700 hover:text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 self-stretch sm:self-auto"
          >
            <svg className="w-4 h-4 text-blue-400 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.99H7.898v-2.888h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.773-1.63 1.563v1.875h2.773l-.443 2.888h-2.33V21.878C18.343 21.128 22 16.991 22 12z" />
            </svg>
            Follow on Facebook
          </a>
        </div>

        <div className="divider mb-8 sm:mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8 items-stretch">
          {loading && (
            <>
              <PostSkeleton />
              <PostSkeleton />
              <PostSkeleton />
            </>
          )}

          {!loading && posts.length > 0 && posts.map((post) => <PostCard key={post.id || post.permalinkUrl || post.message} post={post} />)}

          {!loading && posts.length === 0 && (
            <>
              <FallbackCard index={1} />
              <FallbackCard index={2} />
              <FallbackCard index={3} />
            </>
          )}
        </div>

        {error && (
          <p className="text-center text-xs text-stone-500 mb-8">
            Live posts unavailable right now.{" "}
            <a href={FB_PAGE_URL} target="_blank" rel="noreferrer noopener" className="text-blue-400 hover:text-blue-300">
              Open Facebook instead
            </a>
            .
          </p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
          <div className="glass border border-stone-200/80 rounded-2xl p-5 flex flex-col h-full">
            <p className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-4">Community</p>
            <div className="grid grid-cols-3 gap-2 mb-5">
              {stats.map((s) => (
                <div key={s.label} className="text-center bg-stone-100/80 rounded-xl py-3 border border-stone-200/80 min-w-0 px-1">
                  <div className="text-base sm:text-lg font-black text-stone-900 truncate">{s.value}</div>
                  <div className="text-[10px] sm:text-xs text-stone-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
            <a
              href={FB_PAGE_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-auto flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-5 py-3 rounded-xl transition-all duration-300 shadow-lg shadow-blue-900/30"
            >
              <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.99H7.898v-2.888h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.773-1.63 1.563v1.875h2.773l-.443 2.888h-2.33V21.878C18.343 21.128 22 16.991 22 12z" />
              </svg>
              Follow on Facebook
            </a>
          </div>

          <div className="relative glass border border-stone-200/80 rounded-2xl p-5 overflow-hidden flex flex-col h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-900/10 via-transparent to-purple-900/10 pointer-events-none" />
            <div className="relative flex items-center gap-3 mb-4 min-w-0">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" }}
              >
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3h10zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-3a1.5 1.5 0 11.001 3.001A1.5 1.5 0 0116.5 6z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-white font-bold text-sm">Instagram</p>
                <p className="text-stone-500 text-xs truncate">Coffee shots &amp; merch drops</p>
              </div>
            </div>
            <a
              href="https://www.instagram.com/unclebrewcoffee/?hl=en"
              target="_blank"
              rel="noreferrer noopener"
              className="relative mt-auto flex items-center justify-center w-full text-white text-sm font-bold px-5 py-3 rounded-xl transition-all duration-300 shadow-lg shadow-pink-900/20"
              style={{ background: "linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" }}
            >
              @unclebrewcoffee
            </a>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-[#111111]/30 h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-[#f3ece3] to-[#faf8f5]" />
            <div className="absolute -top-6 -right-6 w-28 h-28 bg-[#111111]/25 rounded-full blur-2xl" />
            <div className="relative p-5 h-full flex flex-col">
              <p className="text-stone-900 font-bold text-sm mb-3">Ready to order?</p>
              <DeliveryLinks layout="col" size="sm" className="mb-3" />
              <p className="text-stone-500 text-xs leading-relaxed mb-4 flex-1">
                Delivery via Grab and foodpanda. Walk in for dine-in or takeaway.
              </p>
              <a
                href="/locations"
                className="mt-auto flex items-center justify-center gap-2 w-full glass hover:bg-stone-100 text-white text-sm font-bold px-5 py-3 rounded-xl border border-stone-200 transition-all duration-300"
              >
                View locations
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
