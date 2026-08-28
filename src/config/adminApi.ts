const API_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ?? "";

const SESSION_KEY = "uncle-brew-admin-session";

export function hasAdminApi() {
  return Boolean(API_BASE);
}

export function siteBrandHeaders(extra?: HeadersInit): HeadersInit {
  return {
    "X-Site-Brand": "uncle-brew",
    ...extra,
  };
}

function ensureApi() {
  if (!API_BASE) throw new Error("VITE_API_URL is not set.");
  return API_BASE;
}

export function getAdminSession(): string | null {
  return sessionStorage.getItem(SESSION_KEY);
}

export function clearAdminSession() {
  sessionStorage.removeItem(SESSION_KEY);
}

export function adminHeaders(extra?: HeadersInit): HeadersInit {
  const session = getAdminSession();
  return siteBrandHeaders({
    Accept: "application/json",
    ...(session ? { "X-Admin-Session": session } : {}),
    ...extra,
  });
}

function readApiError(payload: { message?: string; errors?: Record<string, string[] | string> }, fallback: string) {
  if (payload.message?.trim()) return payload.message;
  if (payload.errors) {
    const first = Object.values(payload.errors).flat().find((item) => typeof item === "string" && item.trim());
    if (typeof first === "string") return first;
  }
  return fallback;
}

function adminFetch(path: string, init?: RequestInit) {
  return fetch(`${ensureApi()}${path}`, {
    ...init,
    credentials: "include",
    headers: adminHeaders(init?.headers),
  });
}

export async function adminLogin(password: string): Promise<void> {
  const res = await fetch(`${ensureApi()}/api/admin/login`, {
    method: "POST",
    credentials: "include",
    headers: siteBrandHeaders({ "Content-Type": "application/json", Accept: "application/json" }),
    body: JSON.stringify({ password }),
  });
  const payload = (await res.json().catch(() => ({}))) as {
    success?: boolean;
    token?: string;
    message?: string;
  };
  if (!res.ok || !payload.token) {
    throw new Error(payload.message ?? "Login failed.");
  }
  sessionStorage.setItem(SESSION_KEY, payload.token);
}

export async function adminLogout(): Promise<void> {
  try {
    await adminFetch("/api/admin/logout", { method: "POST" });
  } finally {
    clearAdminSession();
  }
}

export async function validateAdminSession(): Promise<boolean> {
  const res = await adminFetch("/api/admin/session");
  if (!res.ok) {
    clearAdminSession();
    return false;
  }
  return true;
}

export async function changeAdminPassword(currentPassword: string, newPassword: string): Promise<string> {
  const res = await adminFetch("/api/admin/password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ currentPassword, newPassword }),
  });
  const payload = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
  if (!res.ok || payload.success === false) {
    throw new Error(readApiError(payload, "Could not change password."));
  }
  clearAdminSession();
  return payload.message ?? "Password updated. Sign in again.";
}

export type FacebookAdminSettings = {
  pageId: string;
  tokenConfigured: boolean;
  tokenHint?: string | null;
  cacheMinutes: number;
  source: string;
};

export async function getFacebookAdminSettings(): Promise<FacebookAdminSettings> {
  const res = await adminFetch("/api/admin/facebook");
  const payload = (await res.json().catch(() => ({}))) as {
    success?: boolean;
    message?: string;
    facebook?: FacebookAdminSettings;
  };
  if (!res.ok || !payload.facebook) {
    throw new Error(payload.message ?? "Could not load Facebook settings.");
  }
  return payload.facebook;
}

export async function updateFacebookAdminSettings(input: {
  pageId?: string;
  pageAccessToken?: string;
  cacheMinutes?: number;
}): Promise<FacebookAdminSettings> {
  const res = await adminFetch("/api/admin/facebook", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const payload = (await res.json().catch(() => ({}))) as {
    success?: boolean;
    message?: string;
    facebook?: FacebookAdminSettings;
  };
  if (!res.ok || !payload.facebook) {
    throw new Error(payload.message ?? "Could not save Facebook settings.");
  }
  return payload.facebook;
}

export type SmtpAdminSettings = {
  host: string;
  port: number;
  enableSsl: boolean;
  username: string;
  fromEmail: string;
  fromName: string;
  primaryRecipient: string;
  passwordConfigured: boolean;
  passwordHint?: string | null;
  source: string;
};

export async function getSmtpAdminSettings(): Promise<SmtpAdminSettings> {
  const res = await adminFetch("/api/admin/smtp");
  const payload = (await res.json().catch(() => ({}))) as {
    success?: boolean;
    message?: string;
    smtp?: SmtpAdminSettings;
  };
  if (!res.ok || !payload.smtp) {
    throw new Error(payload.message ?? "Could not load SMTP settings.");
  }
  return payload.smtp;
}

export async function updateSmtpAdminSettings(input: {
  host?: string;
  port?: number;
  enableSsl?: boolean;
  username?: string;
  password?: string;
  fromEmail?: string;
  fromName?: string;
  primaryRecipient?: string;
}): Promise<SmtpAdminSettings> {
  const res = await adminFetch("/api/admin/smtp", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const payload = (await res.json().catch(() => ({}))) as {
    success?: boolean;
    message?: string;
    smtp?: SmtpAdminSettings;
  };
  if (!res.ok || !payload.smtp) {
    throw new Error(payload.message ?? "Could not save SMTP settings.");
  }
  return payload.smtp;
}
