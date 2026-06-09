import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.noredai.digital";
  const lastModified = new Date();
  return [
    { url: base, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/mentions-legales`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/confidentialite`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
