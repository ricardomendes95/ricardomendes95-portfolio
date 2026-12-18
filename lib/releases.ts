import { GITHUB_USER, type Project } from "./content";

export type Platform = "windows" | "linux" | "macos" | "android" | "vscode";

export const PLATFORM_LABEL: Record<Platform, string> = {
  windows: "Windows",
  linux: "Linux",
  macos: "macOS",
  android: "Android",
  vscode: "VS Code",
};

export const PLATFORM_ICON: Record<Platform, string> = {
  windows: "windows",
  linux: "linux",
  macos: "apple",
  android: "android",
  vscode: "visual-studio-code",
};

const PLATFORM_ORDER: Platform[] = ["windows", "linux", "macos", "android", "vscode"];

export type ReleaseAsset = { name: string; url: string; size: number; platform: Platform; label: string };

export type Release = {
  repo: string;
  tag: string;
  name: string;
  publishedAt: string;
  pageUrl: string;
  groups: { platform: Platform; assets: ReleaseAsset[] }[];
};

const SKIP = /(\.blockmap|\.ya?ml|\.sig|\.asc|\.sha(1|256|512)|checksums?|\.txt|\.json)$/i;

export function detectPlatform(fileName: string): Platform | null {
  const n = fileName.toLowerCase();
  if (SKIP.test(n)) return null;
  if (n.endsWith(".vsix")) return "vscode";
  if (n.endsWith(".apk") || n.endsWith(".aab")) return "android";
  if (n.endsWith(".dmg") || n.endsWith(".pkg") || /(mac|darwin|osx)/.test(n)) return "macos";
  if (/\.(appimage|deb|rpm|snap|flatpak)$/.test(n) || n.includes("linux")) return "linux";
  if (/\.(exe|msi|msix|appx)$/.test(n) || /(win|windows)/.test(n)) return "windows";
  return null;
}

/** Rótulo do botão: plataforma, arquitetura e formato ("Windows 64 bits", "Windows · portátil .zip"). */
export function assetLabel(fileName: string, platform: Platform) {
  const n = fileName.toLowerCase();
  const parts: string[] = [PLATFORM_LABEL[platform]];
  if (/(x86_64|x64|amd64|win64)/.test(n)) parts.push("64 bits");
  else if (/(x86|ia32|i386|i686|win32)/.test(n)) parts.push("32 bits");
  else if (/(arm64|aarch64)/.test(n)) parts.push("ARM64");
  const ext = n.match(/\.(exe|msi|zip|appimage|deb|rpm|dmg|pkg|apk|aab|vsix|tar\.gz)$/)?.[1];
  let label = parts.join(" ");
  if (ext === "zip" && platform === "windows") label = `${label} · portátil .zip`;
  else if (ext === "exe" && /(setup|install)/.test(n)) label = `${label} · instalador`;
  else if (ext === "exe" && parts.length === 1) label = `${label} · portátil`;
  else if (ext && !["exe", "vsix"].includes(ext)) label += ` · .${ext === "appimage" ? "AppImage" : ext}`;
  return label;
}

export function releasesPage(repo: string) {
  return `https://github.com/${GITHUB_USER}/${repo}/releases`;
}

type GhAsset = { name: string; browser_download_url: string; size: number };
type GhRelease = { tag_name: string; name: string | null; published_at: string; html_url: string; assets: GhAsset[] };

/** Último release público do repositório; revalida a cada hora. Devolve null se a API falhar ou não houver release. */
export async function getLatestRelease(
  repo: string,
  filter: { include?: string | null; exclude?: string | null } = {},
): Promise<Release | null> {
  try {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/repos/${GITHUB_USER}/${repo}/releases/latest`, {
      headers,
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as GhRelease;
    const assets: ReleaseAsset[] = [];
    for (const a of data.assets ?? []) {
      if (filter.include && !new RegExp(filter.include, "i").test(a.name)) continue;
      if (filter.exclude && new RegExp(filter.exclude, "i").test(a.name)) continue;
      const platform = detectPlatform(a.name);
      if (platform) assets.push({ name: a.name, url: a.browser_download_url, size: a.size, platform, label: assetLabel(a.name, platform) });
    }
    const groups = PLATFORM_ORDER.map((platform) => ({ platform, assets: assets.filter((a) => a.platform === platform) })).filter(
      (g) => g.assets.length > 0,
    );
    return {
      repo,
      tag: data.tag_name,
      name: data.name || data.tag_name,
      publishedAt: data.published_at,
      pageUrl: data.html_url,
      groups,
    };
  } catch {
    return null;
  }
}

export async function getReleases(list: Project[]) {
  const entries = await Promise.all(
    list.map(async (p) => [p.slug, p.download_repo ? await getLatestRelease(p.download_repo, { include: p.asset_include, exclude: p.asset_exclude }) : null] as const),
  );
  return Object.fromEntries(entries) as Record<string, Release | null>;
}

export function formatSize(bytes: number) {
  const n = (v: number, d = 0) => new Intl.NumberFormat("pt-BR", { maximumFractionDigits: d }).format(v);
  if (bytes >= 1024 ** 3) return `${n(bytes / 1024 ** 3, 2)}\u00a0GB`;
  if (bytes >= 1024 ** 2) return `${n(bytes / 1024 ** 2)}\u00a0MB`;
  return `${n(Math.max(1, bytes / 1024))}\u00a0KB`;
}
