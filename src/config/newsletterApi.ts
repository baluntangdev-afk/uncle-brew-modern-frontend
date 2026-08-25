import { adminHeaders, hasAdminApi } from "./adminApi";

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ?? "";

export type NewsletterSubscriber = {
  email: string;
  subscribedAtUtc: string;
};

function ensureApi() {
  if (!API_BASE) {
    throw new Error("VITE_API_URL is not set. Point it at the App Runner API.");
  }
  return API_BASE;
}

export function hasNewsletterApi() {
  return Boolean(API_BASE);
}

export async function subscribeNewsletter(email: string, website = ""): Promise<{ added: boolean; message: string }> {
  const res = await fetch(`${ensureApi()}/api/newsletter/subscribe`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ email, website }),
  });
  const payload = (await res.json().catch(() => ({}))) as {
    success?: boolean;
    added?: boolean;
    message?: string;
  };
  if (!res.ok || payload.success === false) {
    throw new Error(payload.message ?? "Signup failed.");
  }
  return { added: Boolean(payload.added), message: payload.message ?? "You're on the list." };
}

export async function listNewsletterSubscribers(): Promise<NewsletterSubscriber[]> {
  if (!hasAdminApi()) throw new Error("Admin API is not configured.");
  const res = await fetch(`${ensureApi()}/api/newsletter/subscribers`, {
    credentials: "include",
    headers: adminHeaders(),
  });
  const payload = (await res.json().catch(() => ({}))) as {
    success?: boolean;
    message?: string;
    subscribers?: NewsletterSubscriber[];
  };
  if (!res.ok || payload.success === false) {
    throw new Error(payload.message ?? "Could not load subscribers.");
  }
  return payload.subscribers ?? [];
}

export async function removeNewsletterSubscriber(email: string): Promise<void> {
  const res = await fetch(
    `${ensureApi()}/api/newsletter/subscribers?email=${encodeURIComponent(email)}`,
    {
      method: "DELETE",
      credentials: "include",
      headers: adminHeaders(),
    }
  );
  const payload = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
  if (!res.ok || payload.success === false) {
    throw new Error(payload.message ?? "Could not remove subscriber.");
  }
}

export async function sendNewsletter(subject: string, message: string): Promise<{ sent: number; message: string }> {
  const res = await fetch(`${ensureApi()}/api/newsletter/send`, {
    method: "POST",
    credentials: "include",
    headers: adminHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify({ subject, message }),
  });
  const payload = (await res.json().catch(() => ({}))) as {
    success?: boolean;
    sent?: number;
    message?: string;
  };
  if (!res.ok || payload.success === false) {
    throw new Error(payload.message ?? "Send failed.");
  }
  return { sent: payload.sent ?? 0, message: payload.message ?? "Sent." };
}
