// Asset manifest for /public/assets/img and /public/assets/video
// Any asset with exists: false automatically falls back to ZepMascot / CartoonAvatar / gradient placeholder.

export const IMG_ASSETS = {
  "home-hero": { src: "/assets/img/home-hero.jpg", width: 1200, height: 800, alt: "Zep and the Developer at a desk with floating app screens", exists: true },
  "schools-hero": { src: "/assets/img/schools-hero.jpg", width: 1200, height: 800, alt: "Principal and Teacher with a tablet and Zep holding a digital folder", exists: true },
  "realestate-hero": { src: "/assets/img/realestate-hero.jpg", width: 1200, height: 800, alt: "Real estate agent with a model house and dashboard while Zep gives thumbs up", exists: true },
  "og-share": { src: "/assets/img/og-share.jpg", width: 1200, height: 630, alt: "Zep waving from Zepra Tech", exists: true },
  "404": { src: "/assets/img/404.jpg", width: 800, height: 600, alt: "Zep looking through a magnifying glass", exists: true },
  "meme-bg-1": { src: "/assets/img/meme-bg-1.webp", width: 800, height: 600, alt: "Sticky-note desk cartoon scene", exists: false },
  "meme-bg-2": { src: "/assets/img/meme-bg-2.webp", width: 800, height: 600, alt: "School cupboard overflowing with paper files", exists: false },
  "meme-bg-3": { src: "/assets/img/meme-bg-3.webp", width: 800, height: 600, alt: "Empty plot with a for sale sign", exists: false },
  "meme-bg-4": { src: "/assets/img/meme-bg-4.webp", width: 800, height: 600, alt: "Giant smartphone with notification badges", exists: false },
  "meme-bg-5": { src: "/assets/img/meme-bg-5.webp", width: 800, height: 600, alt: "Monitor full of messy spreadsheets", exists: false },
  "meme-bg-6": { src: "/assets/img/meme-bg-6.webp", width: 800, height: 600, alt: "Meeting room with a blank screen", exists: false },
};

for (let i = 1; i <= 15; i++) {
  const k = `service-${String(i).padStart(2, "0")}`;
  IMG_ASSETS[k] = {
    src: `/assets/img/${k}.webp`,
    width: 960,
    height: 640,
    alt: `Zepra Tech service illustration ${i}`,
    exists: false,
  };
}

for (let i = 1; i <= 20; i++) {
  const k = `blog-cover-${String(i).padStart(2, "0")}`;
  IMG_ASSETS[k] = {
    src: `/assets/img/${k}.webp`,
    width: 1200,
    height: 675,
    alt: `Zepra Tech blog cover ${i}`,
    exists: false,
  };
}

export const VIDEO_ASSETS = {
  "v1-hero": { mp4: "/assets/video/v1-hero.mp4", webm: "/assets/video/v1-hero.webm", poster: "/assets/video/posters/v1-hero.webp", exists: false },
  "v2-chaos-to-order": { mp4: "/assets/video/v2-chaos-to-order.mp4", webm: "/assets/video/v2-chaos-to-order.webm", poster: "/assets/video/posters/v2-chaos-to-order.webp", exists: false },
  "v3-school-cupboard": { mp4: "/assets/video/v3-school-cupboard.mp4", webm: "/assets/video/v3-school-cupboard.webm", poster: "/assets/video/posters/v3-school-cupboard.webp", exists: false },
  "v4-realestate-followup": { mp4: "/assets/video/v4-realestate-followup.mp4", webm: "/assets/video/v4-realestate-followup.webm", poster: "/assets/video/posters/v4-realestate-followup.webp", exists: false },
  "v5-chatbot-reply": { mp4: "/assets/video/v5-chatbot-reply.mp4", webm: "/assets/video/v5-chatbot-reply.webm", poster: "/assets/video/posters/v5-chatbot-reply.webp", exists: false },
  "v6-make-it-pop": { mp4: "/assets/video/v6-make-it-pop.mp4", webm: "/assets/video/v6-make-it-pop.webm", poster: "/assets/video/posters/v6-make-it-pop.webp", exists: false },
  "v7-404": { mp4: "/assets/video/v7-404.mp4", webm: "/assets/video/v7-404.webm", poster: "/assets/video/posters/v7-404.webp", exists: false },
  "v8-app-idea": { mp4: "/assets/video/v8-app-idea.mp4", webm: "/assets/video/v8-app-idea.webm", poster: "/assets/video/posters/v8-app-idea.webp", exists: false },
};
