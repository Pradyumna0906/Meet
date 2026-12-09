/** Browser-safe media references used by the timeline, stars, and gallery. */
export type MemoryMedia =
  | { kind: "image"; src: string; alt: string }
  | { kind: "video"; src: string; poster: string; alt: string };

const recoveredScreenshot = "Screenshot_20251107-232901.WhatsApp.png";

function publicImageName(sourceName: string) {
  if (sourceName.toLowerCase().endsWith(".heif") || sourceName === recoveredScreenshot) {
    return sourceName.replace(/\.[^.]+$/, ".jpg");
  }
  return sourceName.replace(/\.[^.]+$/, (extension) => extension.toLowerCase());
}

function photoUrl(fileName: string) {
  return `/photos/${encodeURIComponent(fileName)}`;
}

export function image(sourceName: string, alt: string): MemoryMedia {
  return { kind: "image", src: photoUrl(publicImageName(sourceName)), alt };
}

export function video(sourceName: string, alt: string): MemoryMedia {
  const posterName = sourceName.replace(/\.mp4$/i, "-poster.jpg");
  return { kind: "video", src: photoUrl(sourceName), poster: photoUrl(posterName), alt };
}
