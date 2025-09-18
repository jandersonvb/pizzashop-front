// app/sitemap.ts
import type { MetadataRoute } from "next";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await fetch(`${process.env.API_URL}/products`).then((r) =>
    r.json(),
  );
  return [
    {
      url: "https://pizzashop.com.br/",
      changeFrequency: "weekly",
      priority: 1,
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ...products.map((p: any) => ({
      url: `https://pizzashop.com.br/products/${p.slug}`,
      lastModified: p.updatedAt ?? new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    })),
  ];
}
