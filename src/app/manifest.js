// Web app manifest, served at /manifest.webmanifest. Icons are in public/,
// from the Voyaj app icon kit (teal background, cream stamp, tomato V).
export default function manifest() {
  return {
    name: "Voyaj",
    short_name: "Voyaj",
    description: "Change your saved reels into booked trips.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5ECD7",
    theme_color: "#0F5257",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
