export type FacebookPost = {
  id: string;
  message?: string | null;
  createdTime?: string | null;
  permalinkUrl?: string | null;
  imageUrl?: string | null;
};

export type FacebookPageStats = {
  id: string;
  name?: string | null;
  fanCount: number;
  followersCount: number;
};

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ?? "";

export function hasSocialApi() {
  return Boolean(API_BASE);
}

/** Format 4371 -> "4.4K+" */
export function formatFollowerCount(count: number): string {
  if (!Number.isFinite(count) || count < 0) return "0";
  if (count < 1000) return String(Math.round(count));
  const thousands = count / 1000;
  const rounded = thousands >= 10 ? Math.round(thousands) : Math.round(thousands * 10) / 10;
  const label = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(/\.0$/, "");
  return `${label}K+`;
}

export async function fetchFacebookPosts(limit = 3): Promise<FacebookPost[]> {
  if (!API_BASE) {
    throw new Error("VITE_API_URL is not set.");
  }

  const res = await fetch(`${API_BASE}/api/social/facebook-feed?limit=${limit}`, {
    headers: { Accept: "application/json" },
  });

  const payload = await res.json().catch(() => null);

  if (!res.ok) {
    const message =
      payload && typeof payload === "object" && "message" in payload
        ? String((payload as { message?: string }).message)
        : "Failed to load Facebook posts.";
    throw new Error(message);
  }

  if (!Array.isArray(payload)) {
    throw new Error("Unexpected Facebook feed response.");
  }

  return payload.map((item: Record<string, unknown>) => ({
    id: String(item.id ?? item.Id ?? ""),
    message: (item.message ?? item.Message ?? null) as string | null,
    createdTime: (item.createdTime ?? item.CreatedTime ?? null) as string | null,
    permalinkUrl: (item.permalinkUrl ?? item.PermalinkUrl ?? null) as string | null,
    imageUrl: (item.imageUrl ?? item.ImageUrl ?? null) as string | null,
  }));
}

export async function fetchFacebookPageStats(): Promise<FacebookPageStats> {
  if (!API_BASE) {
    throw new Error("VITE_API_URL is not set.");
  }

  const res = await fetch(`${API_BASE}/api/social/facebook-stats`, {
    headers: { Accept: "application/json" },
  });
  const payload = (await res.json().catch(() => null)) as Record<string, unknown> | null;

  if (!res.ok || !payload) {
    const message =
      payload && typeof payload === "object" && "message" in payload
        ? String(payload.message)
        : "Failed to load Facebook page stats.";
    throw new Error(message);
  }

  const fanCount = Number(payload.fanCount ?? payload.FanCount ?? 0);
  const followersCount = Number(payload.followersCount ?? payload.FollowersCount ?? fanCount);

  return {
    id: String(payload.id ?? payload.Id ?? ""),
    name: (payload.name ?? payload.Name ?? null) as string | null,
    fanCount: Number.isFinite(fanCount) ? fanCount : 0,
    followersCount: Number.isFinite(followersCount) ? followersCount : 0,
  };
}
