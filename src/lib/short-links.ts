import { randomBytes } from "node:crypto";
import { promises as dns } from "node:dns";
import { isIP } from "node:net";
import { get, put } from "@vercel/blob";
import type { ShortLink } from "./short-links-types";

export type { ShortLink } from "./short-links-types";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://adwatak.cloud").replace(/\/$/, "");

export function absoluteShortUrl(code: string): string {
  return `${SITE_URL}/s/${encodeURIComponent(code)}`;
}

const INDEX_PATH = "short-links/index.json";
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
const CODE_LENGTH = 7;
const MAX_URL_LENGTH = 2000;
const MAX_TITLE = 200;
const MAX_DESCRIPTION = 320;
const MAX_IMAGE = 1000;

export class ShortLinkInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ShortLinkInputError";
  }
}

export function isValidShortCode(code: string): boolean {
  return /^[A-Za-z0-9]{4,16}$/.test(code);
}

function cleanText(value: string, max: number): string {
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function decodeEntities(value: string): string {
  const named: Record<string, string> = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: " ",
  };
  return value.replace(/&(#x?[0-9a-f]+|[a-z][a-z0-9]+);/gi, (match, entity: string) => {
    const key = entity.toLowerCase();
    if (key.startsWith("#x")) {
      const code = Number.parseInt(key.slice(2), 16);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : match;
    }
    if (key.startsWith("#")) {
      const code = Number.parseInt(key.slice(1), 10);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : match;
    }
    return named[key] ?? match;
  });
}

function stripTags(value: string): string {
  return decodeEntities(value.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

export function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, (char) => entities[char] ?? char);
}

function isPrivateIp(address: string): boolean {
  const family = isIP(address);
  if (family === 4) {
    const [a, b] = address.split(".").map(Number);
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a === 198 && (b === 18 || b === 19)) return true;
    if (a >= 224) return true;
    return false;
  }
  if (family === 6) {
    const lower = address.toLowerCase();
    if (lower === "::" || lower === "::1") return true;
    if (lower.startsWith("fc") || lower.startsWith("fd")) return true;
    if (/^fe[89ab]/.test(lower)) return true;
    if (lower.startsWith("ff")) return true;
    if (lower.startsWith("::ffff:")) return isPrivateIp(lower.slice(7));
    return false;
  }
  return true;
}

async function assertPublicDestination(url: URL): Promise<void> {
  const host = url.hostname.replace(/^\[|\]$/g, "").toLowerCase();
  if (!host) throw new ShortLinkInputError("الرابط غير صالح.");
  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal")
  ) {
    throw new ShortLinkInputError("لا يمكن اختصار روابط الشبكة الداخلية.");
  }

  if (isIP(host)) {
    if (isPrivateIp(host)) {
      throw new ShortLinkInputError("لا يمكن اختصار روابط الشبكة الداخلية.");
    }
    return;
  }

  let addresses: { address: string }[];
  try {
    addresses = await dns.lookup(host, { all: true, verbatim: true });
  } catch {
    throw new ShortLinkInputError("تعذر الوصول إلى الرابط. تأكد من كتابته بشكل صحيح.");
  }
  if (!addresses.length || addresses.some(({ address }) => isPrivateIp(address))) {
    throw new ShortLinkInputError("لا يمكن اختصار روابط الشبكة الداخلية.");
  }
}

export function normalizeDestination(raw: string): URL {
  let value = raw.trim();
  if (!value) throw new ShortLinkInputError("أدخل رابطًا طويلًا أولًا.");
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) value = "https://" + value;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new ShortLinkInputError("الرابط غير صالح.");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new ShortLinkInputError("الرابط يجب أن يبدأ بـ http أو https.");
  }
  if (url.username || url.password) {
    throw new ShortLinkInputError("الرابط لا يمكن أن يحتوي على بيانات دخول.");
  }
  if (url.href.length > MAX_URL_LENGTH) {
    throw new ShortLinkInputError("الرابط طويل جدًا.");
  }
  return url;
}

async function readLimitedText(response: Response, maxBytes: number): Promise<string> {
  if (!response.body) return "";
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let result = "";
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      result += decoder.decode(value, { stream: true });
      if (total >= maxBytes) {
        try {
          await reader.cancel();
        } catch {}
        break;
      }
    }
  } finally {
    try {
      reader.releaseLock();
    } catch {}
  }
  result += decoder.decode();
  return result;
}

type PageMetadata = {
  title: string;
  description: string;
  image: string;
  siteName: string;
};

async function fetchPageMetadata(url: URL): Promise<PageMetadata> {
  const fallbackHost = url.hostname.replace(/^www\./, "");
  const fallback: PageMetadata = {
    title: fallbackHost,
    description: "",
    image: "",
    siteName: fallbackHost,
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "user-agent": "Mozilla/5.0 (compatible; AdwatakShortener/1.0; +https://adwatak.cloud)",
        accept: "text/html,application/xhtml+xml",
      },
    });
    if (!response.ok) return fallback;

    const contentType = (response.headers.get("content-type") || "").toLowerCase();
    if (contentType && !contentType.includes("text/html") && !contentType.includes("application/xhtml")) {
      return fallback;
    }

    const html = await readLimitedText(response, 200_000);
    const metaTags: Record<string, string>[] = [];
    for (const match of html.matchAll(/<meta\b[^>]*>/gi)) {
      const attrs: Record<string, string> = {};
      for (const attr of match[0].matchAll(/([a-zA-Z:_-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
        attrs[attr[1].toLowerCase()] = attr[2] ?? attr[3] ?? attr[4] ?? "";
      }
      metaTags.push(attrs);
    }

    const metaRaw = (key: string): string => {
      const tag = metaTags.find((attrs) => {
        const name = (attrs.property || attrs.name || "").toLowerCase();
        return name === key && (attrs.content || "").trim();
      });
      return tag?.content ? decodeEntities(tag.content) : "";
    };

    const titleTag = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "";
    const title = cleanText(
      metaRaw("og:title") || metaRaw("twitter:title") || stripTags(titleTag) || fallback.title,
      MAX_TITLE
    );
    const description = cleanText(
      metaRaw("og:description") || metaRaw("twitter:description") || metaRaw("description"),
      MAX_DESCRIPTION
    );

    const rawImage =
      metaRaw("og:image:secure_url") ||
      metaRaw("og:image:url") ||
      metaRaw("og:image") ||
      metaRaw("twitter:image") ||
      metaRaw("twitter:image:src");
    let image = "";
    if (rawImage) {
      try {
        const resolved = new URL(rawImage, response.url);
        if (resolved.protocol === "http:" || resolved.protocol === "https:") {
          image = resolved.toString().slice(0, MAX_IMAGE);
        }
      } catch {}
    }

    const siteName = cleanText(metaRaw("og:site_name") || fallback.siteName, 120);
    return {
      title: title || fallback.title,
      description,
      image,
      siteName: siteName || fallback.siteName,
    };
  } catch {
    return fallback;
  } finally {
    clearTimeout(timeout);
  }
}

function isShortLink(value: unknown): value is ShortLink {
  if (!value || typeof value !== "object") return false;
  const link = value as Record<string, unknown>;
  return (
    typeof link.code === "string" &&
    isValidShortCode(link.code) &&
    typeof link.url === "string" &&
    (link.url.startsWith("http://") || link.url.startsWith("https://")) &&
    typeof link.title === "string" &&
    typeof link.createdAt === "string"
  );
}

async function readIndex(): Promise<ShortLink[]> {
  const result = await get(INDEX_PATH, { access: "private", useCache: false });
  if (!result || result.statusCode !== 200 || !result.stream) return [];

  const text = await new Response(result.stream).text();
  if (!text.trim()) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("تعذر قراءة فهرس الروابط.");
  }
  if (!Array.isArray(parsed)) throw new Error("فهرس الروابط غير صالح.");

  return parsed.filter(isShortLink).map((link) => ({
    code: link.code,
    url: link.url,
    title: cleanText(link.title, MAX_TITLE),
    description: typeof link.description === "string" ? cleanText(link.description, MAX_DESCRIPTION) : "",
    image: typeof link.image === "string" ? link.image.slice(0, MAX_IMAGE) : "",
    siteName: typeof link.siteName === "string" ? cleanText(link.siteName, 120) : "",
    createdAt: link.createdAt,
  }));
}

async function writeIndex(links: ShortLink[]): Promise<void> {
  await put(INDEX_PATH, JSON.stringify(links, null, 2), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}

function generateCode(): string {
  const bytes = randomBytes(CODE_LENGTH);
  let code = "";
  for (let index = 0; index < CODE_LENGTH; index += 1) {
    code += CODE_ALPHABET[bytes[index] % CODE_ALPHABET.length];
  }
  return code;
}

export async function listShortLinks(): Promise<ShortLink[]> {
  const links = await readIndex();
  return [...links].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function findShortLink(code: string): Promise<ShortLink | null> {
  if (!isValidShortCode(code)) return null;
  try {
    const links = await readIndex();
    return links.find((link) => link.code === code) ?? null;
  } catch {
    return null;
  }
}

export async function createShortLink(input: {
  url: string;
  titleOverride?: string;
}): Promise<ShortLink> {
  const destination = normalizeDestination(input.url);
  await assertPublicDestination(destination);

  const metadata = await fetchPageMetadata(destination);
  const links = await readIndex();

  let code = "";
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const candidate = generateCode();
    if (!links.some((link) => link.code === candidate)) {
      code = candidate;
      break;
    }
  }
  if (!code) throw new Error("تعذر توليد كود فريد. حاول مرة أخرى.");

  const titleOverride = (input.titleOverride || "").trim();
  const link: ShortLink = {
    code,
    url: destination.toString(),
    title: cleanText(titleOverride || metadata.title || destination.hostname, MAX_TITLE),
    description: metadata.description,
    image: metadata.image,
    siteName: metadata.siteName,
    createdAt: new Date().toISOString(),
  };

  await writeIndex([link, ...links]);
  return link;
}

export async function deleteShortLink(code: string): Promise<boolean> {
  if (!isValidShortCode(code)) return false;
  const links = await readIndex();
  const next = links.filter((link) => link.code !== code);
  if (next.length === links.length) return false;
  await writeIndex(next);
  return true;
}
