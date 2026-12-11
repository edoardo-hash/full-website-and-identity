/**
 * Listing photos, resized. The originals are served as uploaded (one PNG was 5.9 MB; a property page loaded 27.9 MB),
 * so every listing photo goes through Next's image optimiser at one of the widths allowed in next.config.ts.
 * Photos already prepared for the site (/assets/...) and anything from an unknown host are left as they are.
 */
const WIDTHS = [384, 640, 828, 1200, 1920] as const;
const CDN = "https://plstaticserviceaccount-lvs-wcp-euwe-g8bceahmfxd3gdaa.z01.azurefd.net/customappcontent/";

const optimisable = (src: string) => src.startsWith(CDN) || src.startsWith("/api/draft-photo/");

const at = (src: string, w: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;

/** `src`, `srcSet` and `sizes` for an <img>. `max` is the widest version ever needed; `sizes` is the usual CSS hint. */
export function photo(src: string, sizes: string, max: number = 1920): { src: string; srcSet?: string; sizes?: string } {
  if (!optimisable(src)) return { src };
  const widths = WIDTHS.filter((w) => w <= max);
  return { src: at(src, widths[widths.length - 1]), srcSet: widths.map((w) => `${at(src, w)} ${w}w`).join(", "), sizes };
}
