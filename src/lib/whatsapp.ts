import { site } from "../config/site";
export function whatsappUrl() {
  return `https://wa.me/${site.contact.international}?text=${encodeURIComponent(site.contact.message)}`;
}
