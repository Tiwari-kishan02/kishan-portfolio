/** API client helpers — all fetch calls go through here. */
import { SITE_CONFIG } from "./config";

const BASE = SITE_CONFIG.apiUrl;

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(error.detail ?? `HTTP ${res.status}`);
  }
  return res.json();
}

/** Authenticated request using stored JWT token. */
function authRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("admin_token") ?? ""
      : "";
  return request<T>(path, {
    ...init,
    headers: { ...init?.headers, Authorization: `Bearer ${token}` },
  });
}

// ── Public endpoints ──────────────────────────────────────────────────────────
export const api = {
  projects: {
    list: () => request("/api/projects/"),
    featured: () => request("/api/projects/featured"),
    get: (slug: string) => request(`/api/projects/${slug}`),
  },
  skills: {
    list: () => request("/api/skills/"),
  },
  certifications: {
    list: () => request("/api/certifications/"),
  },
  learning: {
    get: () => request("/api/learning/"),
  },
  blog: {
    list: () => request("/api/blog/"),
    get: (slug: string) => request(`/api/blog/${slug}`),
  },
  contact: {
    send: (body: { name: string; email: string; message: string }) =>
      request("/api/contact/", { method: "POST", body: JSON.stringify(body) }),
  },
  visitors: {
    track: (page: string) =>
      request("/api/visitors/track", {
        method: "POST",
        body: JSON.stringify({ page }),
      }),
  },
};

// ── Admin endpoints ───────────────────────────────────────────────────────────
export const adminApi = {
  auth: {
    login: (username: string, password: string) =>
      request<{ access_token: string; token_type: string }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      }),
    me: () => authRequest("/api/auth/me"),
  },
  projects: {
    list: () => authRequest("/api/projects/"),
    create: (data: unknown) =>
      authRequest("/api/projects/", { method: "POST", body: JSON.stringify(data) }),
    update: (slug: string, data: unknown) =>
      authRequest(`/api/projects/${slug}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (slug: string) =>
      authRequest(`/api/projects/${slug}`, { method: "DELETE" }),
  },
  skills: {
    list: () => authRequest("/api/skills/"),
    create: (data: unknown) =>
      authRequest("/api/skills/", { method: "POST", body: JSON.stringify(data) }),
    update: (id: number, data: unknown) =>
      authRequest(`/api/skills/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (id: number) =>
      authRequest(`/api/skills/${id}`, { method: "DELETE" }),
  },
  learning: {
    get: () => authRequest("/api/learning/"),
    updateStatus: (data: unknown) =>
      authRequest("/api/learning/status", { method: "PATCH", body: JSON.stringify(data) }),
    updateDSA: (id: number, data: unknown) =>
      authRequest(`/api/learning/dsa/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  },
  blog: {
    list: () => authRequest("/api/blog/all"),
    create: (data: unknown) =>
      authRequest("/api/blog/", { method: "POST", body: JSON.stringify(data) }),
    update: (slug: string, data: unknown) =>
      authRequest(`/api/blog/${slug}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (slug: string) =>
      authRequest(`/api/blog/${slug}`, { method: "DELETE" }),
  },
  contact: {
    list: () => authRequest("/api/contact/"),
    markRead: (id: number) =>
      authRequest(`/api/contact/${id}/read`, { method: "PATCH" }),
  },
  visitors: {
    stats: () => authRequest("/api/visitors/"),
  },
};
