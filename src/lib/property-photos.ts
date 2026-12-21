type Photo = { id?: unknown; url?: unknown; url_big?: unknown; url_original?: unknown };
type GallerySource = { main_image?: unknown; galleries?: unknown };

function asPhoto(value: unknown): Photo | undefined {
  return value && typeof value === "object" ? value : undefined;
}

function validUrl(value: unknown): value is string {
  return typeof value === "string" && /^(https:\/\/|\/(?!\/))/.test(value);
}

function identity(src: string) {
  const url = new URL(src, "https://hospelia.co");
  if (url.hostname === "image.wasi.co") {
    // Wasi's public CDN path describes the source asset and the requested resize.
    // Key on the source, so different sizes of the same photo count only once.
    try {
      const record = JSON.parse(atob(decodeURIComponent(url.pathname.slice(1)).replace(/-/g, "+").replace(/_/g, "/")));
      if (typeof record.bucket === "string" && typeof record.key === "string") {
        return JSON.stringify(["wasi", record.bucket, record.key]);
      }
    } catch { /* Older URLs are not encoded. Their stable path is enough. */ }
  }
  if (url.hostname === "image.wasi.co" || url.hostname === "images.wasi.co") {
    return url.hostname + url.pathname.replace(/(_normal|_big|_original)(?=\.[a-z]+$)/i, "");
  }
  url.hash = "";
  return url.href;
}

export function propertyPhotos({ main_image, galleries }: GallerySource, cover?: string) {
  const seen = new Set<string>();
  const result: { url: string; id: string; thumbnail?: string }[] = [];
  const add = (entry: unknown, preferred?: string) => {
    const photo = asPhoto(entry);
    const urls = [preferred, photo?.url_big, photo?.url, photo?.url_original].filter(validUrl);
    if (!urls.length) return;
    const keys = urls.map((src) => {
      try { return identity(src); } catch { return src; }
    });
    if (typeof photo?.id === "number" || (typeof photo?.id === "string" && photo.id.trim())) {
      keys.push("photo-id:" + photo.id);
    }
    const duplicate = keys.some((key) => seen.has(key));
    keys.forEach((key) => seen.add(key));
    if (!duplicate) result.push({ url: urls[0], id: keys[0], thumbnail: validUrl(photo?.url) ? photo.url : undefined });
  };
  add(main_image, cover);
  if (Array.isArray(galleries)) {
    for (const group of galleries) {
      if (group && typeof group === "object") Object.values(group).forEach((entry) => add(entry));
    }
  }
  return result;
}
