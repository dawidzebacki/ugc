export const MEDIA_BASE = process.env.NEXT_PUBLIC_MEDIA_BASE || "/media-dev";

export const mediaUrl = (slug: string, file: string) =>
  `${MEDIA_BASE}/${slug}/${file}`;
