import type { MetadataRoute } from "next";
import { company, indexable } from "@/lib/data";

export default function robots(): MetadataRoute.Robots {
  if (!indexable) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${company.url}/sitemap.xml`,
  };
}
