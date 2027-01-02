/**
 * Media on Cloudinary. The cloud name is public (it is in every delivery URL); the API key
 * and secret stay in CLOUDINARY_URL and are only used by upload scripts, never in the browser.
 */
export const CLOUDINARY_CLOUD = "oddk35ca";

const base = `https://res.cloudinary.com/${CLOUDINARY_CLOUD}/video/upload`;

/**
 * Hero banner: the client's Manali snow clip (38 s). Served muted, H.264, bitrate-capped so a
 * desktop play is ~5.5 MB and a phone play ~2.7 MB (the original is 22.8 MB).
 */
export const HERO_VIDEO = {
  desktop: `${base}/ac_none,br_1200k,q_auto:eco,vc_h264,w_1280/thetripi/hero/manali-banner.mp4`,
  mobile: `${base}/ac_none,br_600k,q_auto:eco,vc_h264,w_720/thetripi/hero/manali-banner.mp4`,
  poster: `${base}/so_2,f_jpg,q_auto,w_1600/thetripi/hero/manali-banner.jpg`,
  posterSmall: `${base}/so_2,f_jpg,q_auto,w_800/thetripi/hero/manali-banner.jpg`,
};

/**
 * A still from the same clip (8 s in: snowy Manali from the air), cropped from the bottom-left
 * so the logo burned into the top-right corner is left out.
 */
export const MANALI_STILL = `${base}/so_8/c_crop,g_south_west,w_0.8,h_0.8/thetripi/hero/manali-banner.jpg`;
