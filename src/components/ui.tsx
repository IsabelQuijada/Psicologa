import Link from "next/link";
import type { ReactNode } from "react";
import { whatsappUrl } from "@/lib/whatsapp";
import styles from "./ui.module.css";

export const ui = styles;
export function Container({ children }: { children: ReactNode }) {
  return <div className={styles.container}>{children}</div>;
}
export function Section({ children, tone = "default", id }: { children: ReactNode; tone?: "default" | "subtle" | "surface"; id?: string }) {
  return <section id={id} className={`${styles.section} ${tone !== "default" ? styles[tone] : ""}`}><Container>{children}</Container></section>;
}
export function ButtonLink({ children, href, variant = "primary", external = false }: { children: ReactNode; href: string; variant?: "primary" | "secondary"; external?: boolean }) {
  const className = `${styles.button} ${styles[variant]}`;
  return external ? <a className={className} href={href} rel="noreferrer">{children}</a> : <Link className={className} href={href}>{children}</Link>;
}
export function WhatsAppLink({ children = "Hablemos por WhatsApp" }: { children?: ReactNode }) {
  return <ButtonLink href={whatsappUrl()} external>{children}</ButtonLink>;
}
export function SectionHeading({ eyebrow, title, description, level = 2 }: { eyebrow: string; title: string; description?: string; level?: 1 | 2 }) {
  const Heading = level === 1 ? "h1" : "h2";
  return <div className={styles.sectionHead}><p className={styles.eyebrow}>{eyebrow}</p><Heading className={styles.heading}>{title}</Heading>{description && <p className={styles.lead}>{description}</p>}</div>;
}
export function ReviewNotice({ children }: { children: ReactNode }) {
  return <aside className={styles.notice}><strong>Contenido en revisión. </strong>{children}</aside>;
}
export function PageHeading(props: { eyebrow: string; title: string; description?: string }) {
  return <SectionHeading {...props} level={1} />;
}
export function CTABanner() {
  return <div className={styles.cta}><div className={styles.stack}><p className={styles.eyebrow}>A tu ritmo</p><h2>Puedes preguntar<br />antes de decidir.</h2><p className={styles.small}>Consulta información, horarios y disponibilidad.</p></div><WhatsAppLink /></div>;
}
