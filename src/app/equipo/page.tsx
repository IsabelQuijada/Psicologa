import type { Metadata } from "next";
import { CTABanner, ReviewNotice, Section, PageHeading as SectionHeading } from "@/components/ui";
import { TeamCards } from "@/components/sections";
export const metadata: Metadata = { title: "Equipo" };
export default function Team() {
  return <><Section><SectionHeading eyebrow="Nuestro equipo" title="Conocer a la persona también importa." description="Esta sección reunirá la presentación y la información profesional verificada de ambos integrantes." /><TeamCards /></Section><Section tone="subtle"><ReviewNotice>Los nombres fueron proporcionados para la planificación. Antes de publicar se deben confirmar el nombre público de John Smith, las credenciales de ambos, su alcance de atención y la relación de la marca personal con el equipo. Las iniciales no sustituyen retratos aprobados.</ReviewNotice></Section><Section><CTABanner /></Section></>;
}
