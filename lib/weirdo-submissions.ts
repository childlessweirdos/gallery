import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { allowBurst } from "@/lib/print-interest";

const LIST_KEY = "weirdo-corners";
const LOCK_KEY = "weirdo-corners:lock";
const LIMIT = 400;

export type BannerType = "image/jpeg" | "image/png" | "image/webp";

const BANNER_LIMIT = 600_000;

export type CornerSubmission = {
  name: string;
  url: string;
  line: string;
  email: string;
  at: number;
  bannerId?: string;
  bannerType?: BannerType;
  collection?: boolean;
  collectionNote?: string;
};

function redisEnv() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url, token };
}

async function redis(command: (string | number)[]) {
  const env = redisEnv();
  if (!env) throw new Error("Redis is not configured.");
  const response = await fetch(env.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Redis returned ${response.status}.`);
  const payload = (await response.json()) as { result?: unknown; error?: string };
  if (payload.error) throw new Error(payload.error);
  return payload.result;
}

function listFile() {
  return path.join(process.cwd(), ".data", "weirdo-corners.json");
}

function cleanText(value: unknown, limit: number) {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\s+/g, " ").slice(0, limit);
}

function cleanUrl(value: unknown) {
  if (typeof value !== "string") return "";
  const text = value.trim();
  if (!text || text.length > 300) return "";
  try {
    const url = new URL(text);
    if (url.protocol !== "http:" && url.protocol !== "https:") return "";
    return url.toString();
  } catch {
    return "";
  }
}

function parseList(raw: unknown): CornerSubmission[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((row) => {
    if (!row || typeof row !== "object") return [];
    const name = (row as { name?: unknown }).name;
    const url = (row as { url?: unknown }).url;
    const line = (row as { line?: unknown }).line;
    const email = (row as { email?: unknown }).email;
    const at = (row as { at?: unknown }).at;
    const bannerId = (row as { bannerId?: unknown }).bannerId;
    const bannerType = (row as { bannerType?: unknown }).bannerType;
    if (
      typeof name !== "string" ||
      typeof url !== "string" ||
      typeof line !== "string" ||
      typeof email !== "string" ||
      typeof at !== "number"
    ) {
      return [];
    }
    const knownType: BannerType | null =
      bannerType === "image/jpeg" || bannerType === "image/png" || bannerType === "image/webp"
        ? bannerType
        : null;
    const banner =
      typeof bannerId === "string" && /^[a-f0-9]{32}$/.test(bannerId) && knownType
        ? { bannerId, bannerType: knownType }
        : {};
    const collection = (row as { collection?: unknown }).collection === true;
    const collectionNote = (row as { collectionNote?: unknown }).collectionNote;
    const interest =
      collection || (typeof collectionNote === "string" && collectionNote.length > 0)
        ? {
            collection: true,
            ...(typeof collectionNote === "string" && collectionNote
              ? { collectionNote }
              : {}),
          }
        : {};
    return [{ name, url, line, email, at, ...banner, ...interest }];
  });
}

async function readFileList() {
  try {
    return parseList(JSON.parse(await readFile(listFile(), "utf8")) as unknown);
  } catch {
    return [];
  }
}

async function writeFileList(rows: CornerSubmission[]) {
  const file = listFile();
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(rows));
}

let fileQueue = Promise.resolve();

function enqueueFile<T>(job: () => Promise<T>) {
  const run = fileQueue.then(job, job);
  fileQueue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export function acceptCorner(body: unknown, at: number): CornerSubmission | string {
  if (!body || typeof body !== "object") return "That note could not be read.";
  const record = body as {
    name?: unknown;
    url?: unknown;
    line?: unknown;
    email?: unknown;
    permission?: unknown;
    company?: unknown;
    collection?: unknown;
    collectionNote?: unknown;
  };
  if (typeof record.company === "string" && record.company.trim()) {
    return { name: "", url: "", line: "", email: "", at };
  }
  if (record.permission !== true) return "Say that the name, the line, and the link may be shown.";
  const name = cleanText(record.name, 80);
  if (!name) return "Add a name.";
  const url = cleanUrl(record.url);
  if (!url) return "That page could not be read.";
  const line = cleanText(record.line, 160);
  if (!line) return "Add a line about the work.";
  if (typeof record.email !== "string") return "Add an email address.";
  const email = record.email.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "That address could not be read.";
  }
  const collectionNote = cleanText(record.collectionNote, 240);
  const collection = record.collection === true || Boolean(collectionNote);
  return {
    name,
    url,
    line,
    email,
    at,
    ...(collection ? { collection: true, ...(collectionNote ? { collectionNote } : {}) } : {}),
  };
}

function remember(rows: CornerSubmission[], request: CornerSubmission) {
  if (!request.email) return rows;
  const without = rows.filter((row) => !(row.email === request.email && row.url === request.url));
  return without.concat(request).slice(-LIMIT);
}

async function updateRedis(request: CornerSubmission) {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const locked = await redis(["SET", LOCK_KEY, "1", "NX", "PX", 4000]);
    if (locked !== "OK") {
      await new Promise((resolve) => setTimeout(resolve, 80 * (attempt + 1)));
      continue;
    }
    try {
      const raw = await redis(["GET", LIST_KEY]);
      const rows = typeof raw === "string" ? parseList(JSON.parse(raw) as unknown) : [];
      const next = remember(rows, request);
      await redis(["SET", LIST_KEY, JSON.stringify(next)]);
      return;
    } finally {
      await redis(["DEL", LOCK_KEY]).catch(() => undefined);
    }
  }
  throw new Error("The list is busy.");
}

export function cornersAreOpen() {
  return redisEnv() !== null || process.env.NODE_ENV !== "production";
}

export async function recordCorner(request: CornerSubmission) {
  if (!request.email) return;
  if (redisEnv()) {
    await updateRedis(request);
    return;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("The list is not connected.");
  }
  await enqueueFile(async () => {
    await writeFileList(remember(await readFileList(), request));
  });
}

export async function readCorners() {
  if (redisEnv()) {
    const raw = await redis(["GET", LIST_KEY]);
    const rows = typeof raw === "string" ? parseList(JSON.parse(raw) as unknown) : [];
    return rows.sort((a, b) => b.at - a.at);
  }
  if (process.env.NODE_ENV === "production") return [];
  return (await readFileList()).sort((a, b) => b.at - a.at);
}

export async function noteCornerArrival(ip: string) {
  return allowBurst("weirdo-corners", ip, 6);
}

export function bannerTypeOf(bytes: Buffer): BannerType | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return "image/png";
  }
  if (
    bytes.length >= 12 &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.toString("ascii", 8, 12) === "WEBP"
  ) {
    return "image/webp";
  }
  return null;
}

export async function pieceFromForm(value: FormDataEntryValue | null) {
  if (!value || typeof value === "string" || value.size === 0) return null;
  if (value.size > BANNER_LIMIT) return "That piece is too large. Keep it under 600 kilobytes.";
  const bytes = Buffer.from(await value.arrayBuffer());
  const type = bannerTypeOf(bytes);
  if (!type) return "That piece needs to be a JPEG, PNG, or WebP.";
  return { bytes, type };
}

function bannerKey(id: string) {
  return `weirdo-banner:${id}`;
}

function bannerFile(id: string) {
  return path.join(process.cwd(), ".data", "weirdo-banners", id);
}

export async function saveBanner(id: string, bytes: Buffer) {
  if (redisEnv()) {
    await redis(["SET", bannerKey(id), bytes.toString("base64")]);
    return;
  }
  if (process.env.NODE_ENV === "production") throw new Error("The list is not connected.");
  const file = bannerFile(id);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, bytes);
}

export async function readBanner(id: string) {
  if (!/^[a-f0-9]{32}$/.test(id)) return null;
  if (redisEnv()) {
    const raw = await redis(["GET", bannerKey(id)]);
    if (typeof raw !== "string" || !raw) return null;
    const bytes = Buffer.from(raw, "base64");
    const type = bannerTypeOf(bytes);
    if (!type) return null;
    return { bytes, type };
  }
  if (process.env.NODE_ENV === "production") return null;
  try {
    const bytes = await readFile(bannerFile(id));
    const type = bannerTypeOf(bytes);
    if (!type) return null;
    return { bytes, type };
  } catch {
    return null;
  }
}

export function newBannerId() {
  return randomBytes(16).toString("hex");
}
