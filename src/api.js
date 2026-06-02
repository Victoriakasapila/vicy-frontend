import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "" : "http://localhost:5000");

const client = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

function normalizeProjects(data) {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.projects)) return data.projects;
  return [];
}

function normalizeProfile(data) {
  if (data && typeof data === "object" && data.name) return data;
  if (data && typeof data === "object" && data.profile) return data.profile;
  return null;
}

export async function fetchProfile() {
  const { data } = await client.get("/api/profile");
  const profile = normalizeProfile(data);
  if (!profile) {
    throw new Error("Invalid profile response from API.");
  }
  return profile;
}

export async function fetchProjects() {
  const { data } = await client.get("/api/projects");
  return normalizeProjects(data);
}

export async function submitContact(form) {
  const { data } = await client.post("/api/contact", form);
  return data;
}
