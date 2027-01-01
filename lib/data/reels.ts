/**
 * "Vibe with us" reels. PENDING-CLIENT: replace with the client's real Instagram reels.
 * For each reel, export the clip as a short muted MP4 (9:16, under ~3 MB) into /public/reels
 * or object storage, and link the original post so visitors can open it on Instagram.
 * While this list is empty, the section shows gallery photos as stand-ins.
 */
export type Reel = {
  id: string;
  /** Muted, looping clip shown on the site (mp4/webm). */
  video?: string;
  /** Still frame shown before the clip loads, and when reduced motion is on. */
  poster: string;
  /** The original Instagram post. */
  instagramUrl: string;
  caption: string;
};

export const reels: Reel[] = [];
