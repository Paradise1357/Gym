import { MetadataRoute } from "next";
import gymData from "@/data/gym.json";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${gymData.seo.siteUrl}/sitemap.xml`,
  };
}
