import { ButtonLink, Section, ui } from "@/components/ui";
export default function NotFound() {
  return <Section><div className={ui.stack}><p className={ui.eyebrow}>Página no encontrada · 404</p><h1>Este camino no lleva<br />a una página.</h1><p>Puedes volver al inicio o consultar la información de contacto.</p><div className={ui.cluster}><ButtonLink href="/">Volver al inicio</ButtonLink><ButtonLink href="/contacto/" variant="secondary">Contacto</ButtonLink></div></div></Section>;
}
