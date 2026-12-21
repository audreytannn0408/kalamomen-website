import fs from "node:fs";
import path from "node:path";
import type { ClientInviteConfig } from "./client-schema";

const CLIENTS_DIR = path.join(process.cwd(), "data", "clients");

export function getAllClientSlugs(): string[] {
  if (!fs.existsSync(CLIENTS_DIR)) return [];
  return fs
    .readdirSync(CLIENTS_DIR)
    .filter((file) => file.endsWith(".json"))
    .map((file) => file.replace(/\.json$/, ""))
    .sort();
}

export function getClientBySlug(slug: string): ClientInviteConfig | null {
  const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, "");
  if (!safeSlug || safeSlug !== slug) return null;
  const filePath = path.join(CLIENTS_DIR, `${safeSlug}.json`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw) as ClientInviteConfig;
}

export function getAllClients(): ClientInviteConfig[] {
  return getAllClientSlugs()
    .map((slug) => getClientBySlug(slug))
    .filter((item): item is ClientInviteConfig => item !== null);
}
