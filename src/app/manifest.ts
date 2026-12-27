import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Raheem Khan — Full Stack Web Developer",
    short_name: "Raheem Khan",
    description: "Portfolio of Raheem Khan, full stack web developer in Noida, India.",
    start_url: "/",
    display: "standalone",
    background_color: "#F3F1EC",
    theme_color: "#0D0D0D",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
