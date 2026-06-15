
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://skyquesttechnologies.com";
  const lastMod = new Date();
  return [
    { url: `${base}/`, lastModified: lastMod },
    { url: `${base}/services`, lastModified: lastMod },
    { url: `${base}/contact`, lastModified: lastMod },
  ];
}
