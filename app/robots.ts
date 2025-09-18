import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "*", disallow: ["/dashboard", "/sign-in", "/register"] },
    ],
    sitemap: "https://pizzashop.com.br/sitemap.xml",
  };
}
