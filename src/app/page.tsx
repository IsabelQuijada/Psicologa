import Link from "next/link";
import { ButtonLink, Container, CTABanner, Section, SectionHeading, WhatsAppLink, ui } from "@/components/ui";
import { FAQSection, ProcessSection, TeamCards } from "@/components/sections";
import styles from "@/components/hero.module.css";

export default function Home() {
  return <>
    <section className={styles.hero}><Container><div className={styles.layout}>
      <div className={styles.copy}><p className={ui.eyebrow}>Atención psicológica en Guadalajara</p><h1>Un espacio para hablar de <em>lo que estás viviendo.</em></h1><p className={ui.lead}>No tienes que resolver todas tus dudas antes de acercarte. Conoce al equipo y consulta información para dar el siguiente paso a tu ritmo.</p><div className={ui.cluster}><WhatsAppLink /><ButtonLink href="/equipo/" variant="secondary">Conoce al equipo</ButtonLink></div><p className={ui.small}>Puedes empezar con una pregunta. Se abrirá WhatsApp; no necesitas compartir información clínica.</p></div>
      <div><div className={styles.art} role="img" aria-label="Composición abstracta de formas suaves en lavanda y coral con un detalle amarillo"><p className={styles.artCaption} aria-hidden="true">Tiempo para ti.<br />Espacio para conversar.</p></div><div className={styles.footnote}><span className={styles.dot} />Una conversación puede ser el comienzo.</div></div>
    </div></Container></section>
    <Section tone="subtle"><div className={`${ui.grid} ${ui.two}`}><SectionHeading eyebrow="Con calma y claridad" title="Conocer tus opciones también es parte del proceso." /><div className={ui.stack}><p className={ui.lead}>Elegir atención psicológica es una decisión personal. Puedes preguntar quién te atendería, cómo trabaja y cuáles son las condiciones antes de solicitar una cita.</p><Link href="/servicios/">Explora qué puedes preguntar sobre la atención</Link></div></div></Section>
    <Section><SectionHeading eyebrow="El equipo" title="Conoce a quienes te acompañarían." description="Dos perfiles, un espacio para conocer tus opciones. La información profesional de esta versión está pendiente de validación." /><TeamCards /></Section>
    <ProcessSection /><FAQSection />
    <Section><CTABanner /></Section>
  </>;
}
