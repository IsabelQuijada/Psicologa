import Link from "next/link";
import { navigation, site } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Container, WhatsAppLink } from "./ui";
import { SocialLinks } from "./social-links";
import styles from "./footer.module.css";

export function SiteFooter() {
  return <footer className={styles.footer}><Container>
    <div className={styles.grid}>
      <div className={styles.identity}>
        {/* Original asset, copied byte-for-byte; never recolored or cropped. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <Link className={styles.brand} href="/" aria-label="Jaqueline Diaz, psicóloga · Volver al inicio"><img className={styles.logo} src="/images/logo-jaqueline-diaz-transparente.svg" width="700" height="470" alt="Jaqueline Diaz, psicóloga" loading="lazy" /></Link>
        <p className={styles.tagline}>Un espacio para conversar con calma.</p>
        <p className={styles.location}>Atención psicológica en<br />{site.location}.</p>
      </div>
      <nav className={styles.navigation} aria-labelledby="footer-navigation-title">
        <h2 className={styles.label} id="footer-navigation-title">Explora el espacio</h2>
        <ul className={styles.list}>{navigation.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
      </nav>
      <div className={styles.contact}>
        <h2 className={styles.heading}>Estamos a un mensaje.</h2>
        <p className={styles.description}>Puedes preguntar antes de decidir.</p>
        <div className={styles.action}><WhatsAppLink /></div>
        <a className={styles.phone} href={whatsappUrl()} rel="noreferrer">{site.contact.display}</a>
        <SocialLinks variant="quiet" />
      </div>
    </div>
    <aside className={styles.support} aria-labelledby="footer-support-title">
      <div className={styles.supportCopy}><h2 id="footer-support-title">¿Necesitas ayuda inmediata?</h2><p>WhatsApp no es un canal de emergencias.</p></div>
      <div className={styles.supportLinks}><a href="tel:911">Emergencias <strong>911</strong></a><a href="tel:8009112000">Línea de la Vida <strong>800 911 2000</strong></a></div>
    </aside>
    <div className={styles.bottom}><Link href="/aviso-de-privacidad/">Aviso de privacidad</Link><p>Versión de revisión · Identidad institucional pendiente de aprobación.<br />Enviar un mensaje no confirma una cita.</p></div>
  </Container></footer>;
}
