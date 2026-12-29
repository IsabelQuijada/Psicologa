import type { Metadata } from "next";
import { site } from "@/config/site";
import { ReviewNotice, Section, PageHeading as SectionHeading, WhatsAppLink, ui } from "@/components/ui";
import { SocialLinks } from "@/components/social-links";
export const metadata: Metadata = { title: "Contacto" };
export default function Contact() {
  return <Section><SectionHeading eyebrow="Estamos a un mensaje" title="Puedes preguntar antes de decidir." description="Consulta información y disponibilidad. Para este primer contacto no necesitas enviar diagnósticos, estudios ni tu historia clínica." /><div className={`${ui.grid} ${ui.two}`}><div className={`${ui.card} ${ui.stack}`}><p className={ui.eyebrow}>WhatsApp</p><h2>{site.contact.display}</h2><p className={ui.muted}>El envío de un mensaje no confirma una cita ni garantiza una respuesta inmediata.</p><div><WhatsAppLink /></div><SocialLinks /><p className={ui.small}>WhatsApp, Facebook e Instagram son servicios externos sujetos a sus propias políticas de privacidad.</p></div><div className={ui.stack}><h2>Planea tu consulta.</h2><p>Guadalajara, Jalisco.</p><p className={ui.muted}>Antes de confirmar, consulta ubicación, horarios, profesional, modalidad, costo y condiciones.</p><ReviewNotice>Dirección exacta, horarios y plazo de respuesta pendientes de confirmación. No se incluye un mapa sin ubicación validada.</ReviewNotice></div></div></Section>;
}
