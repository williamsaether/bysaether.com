import type { MetadataRoute } from "next";
import { origin } from "@/data/locale";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: origin + "/sitemap.xml",
  };
}
