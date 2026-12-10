/**
 * Colour themes. Each id matches a `:root[data-theme="…"]` block in globals.css
 * ("classic" is the default :root). `swatch` is [paper, ink, accent] for the picker.
 * No React here: the layout (a server component) imports themeScript from this file.
 */

export type ThemeDef = { id: string; name: string; swatch: [string, string, string] };

export const themes: ThemeDef[] = [
  { id: "classic", name: "Classic", swatch: ["#F3F1EC", "#0D0D0D", "#FF2E1F"] },
  { id: "midnight", name: "Midnight", swatch: ["#0E0E0E", "#F3F1EC", "#FF3B2E"] },
  { id: "ocean", name: "Ocean", swatch: ["#EEF3F8", "#0A192F", "#165DFF"] },
  { id: "forest", name: "Forest", swatch: ["#0C1812", "#E8F0E4", "#B6F23C"] },
  { id: "sunset", name: "Sunset", swatch: ["#FFF4E6", "#2B1033", "#FF6A13"] },
  { id: "neon", name: "Neon", swatch: ["#0A0A14", "#F0F0FF", "#FF2E88"] },
  { id: "lavender", name: "Lavender", swatch: ["#F2EFFA", "#16122B", "#7C3AED"] },
  { id: "gold", name: "Gold", swatch: ["#12100A", "#F5EFE0", "#E8B931"] },
];

/** How long each theme stays on screen in auto mode. */
export const AUTO_MS = 9000;

export const KEY = "theme";
export const AUTO_KEY = "theme-auto";

/** Inline <head> script: applies the saved theme before first paint, so there is no flash. */
export const themeScript = `try{var t=localStorage.getItem("${KEY}");if(t==="dark")t="midnight";if(t&&${JSON.stringify(
  themes.map((t) => t.id)
)}.indexOf(t)>0)document.documentElement.dataset.theme=t}catch(e){}`;

