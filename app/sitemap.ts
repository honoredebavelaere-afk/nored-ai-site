import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.noredai.digital";
  const lastModified = new Date();
  return [
    { url: base, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/a-propos`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/courtiers`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/solutions`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/methode`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/process`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/mentions-legales`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/confidentialite`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
