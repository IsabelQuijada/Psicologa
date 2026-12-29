import { site } from "@/config/site";
import styles from "./social-links.module.css";

export function SocialLinks({ variant = "default" }: { variant?: "default" | "quiet" }) {
  return <div className={`${styles.group} ${variant === "quiet" ? styles.quiet : ""}`}>
    <p className={styles.label}>Redes de Jaqueline Díaz</p>
    <nav className={styles.links} aria-label="Redes sociales de Jaqueline Díaz">
      {site.social.map(item => <a className={styles.link} key={item.id} href={item.href} rel="noreferrer" aria-label={`${item.label} de Jaqueline Díaz`}>
        <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          {item.id === "instagram"
            ? <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" /></>
            : <path d="M14 21v-8h3l.5-4H14V7c0-1 .5-2 2-2h2V2.5L15 2c-3 0-5 2-5 5v2H7v4h3v8" />}
        </svg>
        <span>{item.label}</span>
      </a>)}
    </nav>
  </div>;
}
