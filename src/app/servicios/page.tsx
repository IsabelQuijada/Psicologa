import type { Metadata } from "next";
import { CTABanner, ReviewNotice, Section, PageHeading, SectionHeading, ui } from "@/components/ui";
import { FAQSection } from "@/components/sections";
export const metadata: Metadata = { title: "Servicios" };
const questions = [
  { title: "Tipo de atención", text: "Pregunta qué servicios ofrece cada profesional y para qué públicos están disponibles." },
  { title: "Modalidad y ubicación", text: "Confirma las opciones actuales de atención y las condiciones para participar." },
  { title: "Costos y condiciones", text: "Consulta duración, honorarios, métodos de pago y políticas de cambios antes de confirmar." },
];
export default function Services() {
  return <><Section><PageHeading eyebrow="Atención disponible" title="Información para elegir con claridad." description="Antes de empezar, conoce la atención que puede ofrecer cada profesional." /><ReviewNotice>El catálogo de servicios, públicos y modalidades aún no está confirmado. No se presentan especialidades ni tratamientos como oferta disponible.</ReviewNotice></Section><Section tone="subtle"><SectionHeading eyebrow="Una guía para preguntar" title="Tres cosas que puedes consultar." /><div className={`${ui.grid} ${ui.three}`}>{questions.map(item => <article key={item.title} className={`${ui.card} ${ui.stack}`}><h3>{item.title}</h3><p className={ui.muted}>{item.text}</p></article>)}</div></Section><FAQSection /><Section><CTABanner /></Section></>;
}
