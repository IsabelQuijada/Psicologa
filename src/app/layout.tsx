import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/navigation";
import { SiteFooter } from "@/components/footer";
import "@/styles/global.css";

export const metadata: Metadata = {
  title: { default: "Atención psicológica en Guadalajara · Un espacio para ti", template: "%s · Atención psicológica" },
  description: "Información de contacto y equipo de atención psicológica en Guadalajara. Versión de revisión.",
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="es-MX"><body><SiteHeader /><main id="contenido" tabIndex={-1}>{children}</main><SiteFooter /></body></html>;
}
