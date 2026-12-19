import type { MetadataRoute } from "next";
import { localPath, origin } from "@/data/locale";
import { documentsFor, policyIndex, type Product } from "@/data/policies";
import { work } from "@/data/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const products = Object.keys(policyIndex) as Product[];
  const pages = [
    "/", "/services", "/about", "/contact", "/legal", "/projects",
    ...work.map(({id}) => `/projects/${id}`),
    ...products.filter(id => id !== "website").map(id => `/${id}`),
    ...products.flatMap(id => documentsFor(id).map(({href}) => href)),
  ];
  return pages.flatMap(path => {
    const languages = { en: origin + path, nb: origin + localPath(path, true) };
    return Object.values(languages).map(url => ({ url, alternates: { languages } }));
  });
}
