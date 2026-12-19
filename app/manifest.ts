import type { MetadataRoute } from "next";
import { SITE_NAME, SITE_DESC } from "./lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} – Shri Somnath Dham`,
    short_name: SITE_NAME,
    description: SITE_DESC,
    start_url: "/",
    display: "standalone",
    background_color: "#5a1405",
    theme_color: "#e8650a",
    lang: "hi",
  };
}
