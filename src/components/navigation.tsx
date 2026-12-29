"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { navigation, site } from "@/config/site";
import { Container, WhatsAppLink } from "./ui";
import styles from "./navigation.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const links = <nav aria-label="Navegación principal" className={styles.nav}>{navigation.map(item => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}</Link>)}<WhatsAppLink /></nav>;
  return <>
    <a className={styles.skip} href="#contenido">Saltar al contenido</a>
    {site.review && <div className={styles.review}>Vista de revisión · Información clínica y legal pendiente de validación</div>}
    <header className={styles.header}><Container>
      <div className={styles.row}>
        <Link className={styles.brand} href="/"><strong>Un espacio para ti</strong><span>Psicología · Guadalajara</span></Link>
        <div className={styles.desktop}>{links}</div>
        <button ref={toggle} className={styles.toggle} type="button" aria-controls="menu-movil" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Cerrar" : "Menú"}</button>
      </div>
      <div id="menu-movil" hidden={!open} className={styles.mobile} onKeyDown={event => {
        if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
      }}>{links}</div>
    </Container></header>
  </>;
}
