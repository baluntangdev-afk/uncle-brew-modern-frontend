import { defaultSiteConfig, normalizeSiteConfig, type SiteConfig } from "./siteConfig";
import { adminHeaders, hasAdminApi, siteBrandHeaders } from "./adminApi";

const LOCAL_KEY = "uncle-brew-site-config-v1";

function apiBase(): string {
  return (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ?? "";
}

function binId(): string {
  return (import.meta.env.VITE_JSONBIN_BIN_ID as string | undefined)?.trim() || "";
}

function apiKey(): string {
  return (import.meta.env.VITE_JSONBIN_API_KEY as string | undefined)?.trim() || "";
}

/** True when Admin can save live via App Runner API. */
export function hasRemoteConfig(): boolean {
  return hasAdminApi() || Boolean(binId() && apiKey());
}

export function loadLocalSiteConfig(): SiteConfig | null {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return null;
    return normalizeSiteConfig(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveLocalSiteConfig(config: SiteConfig): void {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(config));
}

export async function fetchSiteConfig(): Promise<SiteConfig> {
  const base = apiBase();

  // Prefer API (shared live config for all visitors)
  if (base) {
    try {
      const res = await fetch(`${base}/api/site-config?t=${Date.now()}`, {
        headers: siteBrandHeaders({ Accept: "application/json" }),
        cache: "no-store",
      });
      if (res.ok) {
        return normalizeSiteConfig(await res.json());
      }
    } catch {
      // fall through
    }
  }

  const id = binId();
  const key = apiKey();
  if (id && key) {
    const res = await fetch(`https://api.jsonbin.io/v3/b/${id}/latest`, {
      headers: {
        "X-Master-Key": key,
      },
    });
    if (res.ok) {
      const payload = await res.json();
      const record = payload?.record ?? payload;
      return normalizeSiteConfig(record);
    }
  }

  try {
    const res = await fetch(`/site-config.json?t=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      return normalizeSiteConfig(await res.json());
    }
  } catch {
    // fall through to defaults
  }

  return loadLocalSiteConfig() ?? defaultSiteConfig;
}

export async function saveSiteConfig(
  config: SiteConfig
): Promise<{ mode: "api" | "remote" | "local"; message?: string }> {
  const normalized = normalizeSiteConfig(config);
  const base = apiBase();

  // Prefer authenticated API save (live for everyone)
  if (base) {
    const res = await fetch(`${base}/api/admin/site-config`, {
      method: "PUT",
      credentials: "include",
      headers: {
        ...adminHeaders({ "Content-Type": "application/json" }),
      },
      body: JSON.stringify(normalized),
    });
    const payload = (await res.json().catch(() => ({}))) as {
      success?: boolean;
      message?: string;
      mode?: string;
    };
    if (!res.ok || payload.success === false) {
      throw new Error(payload.message ?? "Failed to save site config on API.");
    }
    saveLocalSiteConfig(normalized);
    return {
      mode: "api",
      message: payload.message,
    };
  }

  const id = binId();
  const key = apiKey();
  if (id && key) {
    const res = await fetch(`https://api.jsonbin.io/v3/b/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Master-Key": key,
        "X-Bin-Versioning": "false",
      },
      body: JSON.stringify(normalized),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || "Failed to save to JSONBin.");
    }
    saveLocalSiteConfig(normalized);
    return { mode: "remote" };
  }

  saveLocalSiteConfig(normalized);
  return { mode: "local" };
}
