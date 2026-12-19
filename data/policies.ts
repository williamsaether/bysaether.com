import { localPath } from "./locale";

export const policyIndex = {
  website: { name: "BySaether", pages: ["privacy-policy", "cookie-policy"] },
  recigrab: { name: "ReciGrab", pages: ["privacy-policy", "terms-of-service", "manage-data"] },
  ferne: { name: "Ferne", pages: ["privacy-policy", "terms-of-service"] },
  oneset: { name: "OneSet", pages: ["privacy-policy", "terms-of-service"] },
  codecore: { name: "CodeCore", pages: ["privacy-policy", "terms-of-service", "manage-data"] },
  codegrab: { name: "CodeGrab", pages: ["privacy-policy"] },
} as const;

export type Product = keyof typeof policyIndex;
export type DocumentType = (typeof policyIndex)[Product]["pages"][number];

export function documentsFor(product: Product, no = false) {
  const names = no ? {
    "privacy-policy": "Personvernerklæring",
    "cookie-policy": "Informasjonskapsler",
    "terms-of-service": "Bruksvilkår",
    "manage-data": product === "codecore" ? "Samtykke til annonser" : "Administrer data",
  } : {
    "privacy-policy": "Privacy policy",
    "cookie-policy": "Cookie policy",
    "terms-of-service": product === "recigrab" ? "Terms of use" : "Terms of service",
    "manage-data": product === "codecore" ? "Ad consent" : "Manage data",
  };
  return policyIndex[product].pages.map(page => ({
    page, label: names[page], href: localPath(product === "website" ? `/${page}` : `/${product}/${page}`, no),
  }));
}
