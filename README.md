# Website para clínica psicológica · Guadalajara

**Estado actual:** implementación local de revisión con React + TypeScript, Next.js estático y dirección A · Calidez y bienestar. No publicada.

## Ejecutar el sitio

Requiere Node.js compatible con Next.js (entorno probado: Node 22).

```bash
npm ci
npm run dev
```

Abrir http://localhost:3000. Para revisar el artefacto estático, ejecutar `npm run build` y después `npm start`.

### Comprobaciones

- `npm run typecheck`: TypeScript estricto.
- `npm test`: configuración, tokens y contenido.
- `npm run check:styles`: colores/medidas arbitrarios y estilos inline en componentes.
- `npm run test:e2e`: con el sitio servido en el puerto 3000; requiere `npx playwright install chromium` en una máquina nueva.
- `npm run build`: genera HTML estático en `out/`. No publica nada.

### Dónde editar

**Paleta actual: Luminosa.** Coral vivo, lavanda luminosa y blanco cálido, con lectura ciruela oscura y un detalle amarillo mantequilla. Sin azul petróleo. Catálogo para recuperar las paletas: [difEstilos](docs/difEstilos.md). Revisión: [25 · Coral y lavanda](docs/25-CORAL-LAVENDER-PALETTE.md) y [26 · Footer](docs/26-FOOTER-UX-REFINEMENT.md). Sustituye las exploraciones cromáticas anteriores.

- `src/design/tokens.ts`: única fuente de colores, espaciado, tipografía y breakpoints. `npm run tokens` regenera CSS y consultas responsive; no editar archivos generados.
- `src/components/`: UI reutilizable, navegación, footer y secciones con CSS Modules.
- `src/content/site.ts`: contenido tipado, equipo, proceso y FAQ.
- `src/config/site.ts`: navegación y contacto centralizados.
- `src/app/`: Inicio, Servicios, Equipo, Contacto, Privacidad y 404.

La ilustración es abstracta, no una fotografía del consultorio. “Un espacio para ti” es una frase editorial provisional, no un nombre comercial confirmado. El SVG usado es una copia intacta del original. Fuentes locales con licencias en `public/fonts/`.

**Antes de publicar:** confirmar marca, servicios, nombres y credenciales, dirección, horarios, políticas, fotografías y aviso de privacidad. El sitio tiene `noindex, nofollow` y robots restrictivo; esto no protege información privada ni sustituye un preview protegido. El dominio no está confirmado, por lo que canonical, sitemap y metadatos sociales definitivos quedan pendientes. No desplegar la raíz del proyecto: solo `out/`, tras revisión y autorización.

Los documentos siguientes conservan la investigación y planificación iniciales. Sus avisos de “no implementado” describen aquella fase, no el estado actual. Resultado de esta fase: [20 · Implementación y QA](docs/20-IMPLEMENTATION-STATUS.md).

Proyecto de sitio profesional en español de México para una clínica de dos profesionales: Jaqueline Diaz y John Smith, nombres suministrados por el cliente y pendientes de validación de información pública/credenciales.

## Objetivos

Transmitir confianza y cercanía; explicar atención real; presentar a ambos profesionales; facilitar solicitudes por WhatsApp; mejorar descubrimiento local; proteger privacidad y accesibilidad. **No se ofrecen cursos ni formación para público.**

**WhatsApp proporcionado:** [+52 33 1150 0912](https://wa.me/523311500912).  
Nombre comercial, dirección, servicios, credenciales y condiciones: pendientes.

## Índice de documentación

**Plan vigente para la siguiente fase:** [19 · Implementación con React + TypeScript](docs/19-REACT-IMPLEMENTATION-PLAN.md). Incorpora componentes reutilizables, tokens centralizados y estilos coherentes. Sustituye la recomendación inicial de Astro; Next.js estático y CSS Modules quedan propuestos para aprobación. Los documentos iniciales conservan el contexto histórico y no implican aprobación de desarrollo.

| Documento | Contenido |
|---|---|
| [00 · Visión general](docs/00-PROJECT-OVERVIEW.md) | Objetivos, evidencia, alcance y aprobaciones |
| [01 · Referencia y redes](docs/01-REFERENCE-ANALYSIS.md) | IJPCC, presencia social, fuentes y límites |
| [02 · UX Research](docs/02-UX-RESEARCH.md) | Perfiles hipotéticos, journeys y plan de validación |
| [03 · Sitemap](docs/03-SITEMAP.md) | Navegación, rutas, modelos y publicación condicional |
| [04 · Dirección visual](docs/04-VISUAL-DIRECTION.md) | Tres propuestas, paletas, fuentes y recomendación |
| [05 · Design System](docs/05-DESIGN-SYSTEM.md) | Tokens, componentes, estados y accesibilidad |
| [06 · Wireframes](docs/06-WIREFRAMES.md) | Mobile, tablet y desktop por plantilla |
| [07 · Contenidos](docs/07-CONTENT-STRATEGY.md) | Copy inicial, FAQ, revisión y fuentes |
| [08 · SEO](docs/08-SEO-STRATEGY.md) | Keywords propuestas, metadata, SEO local y Schema.org |
| [09 · Arquitectura técnica](docs/09-TECHNICAL-ARCHITECTURE.md) | Astro, Next.js, Vite y Webflow; costos y operación |
| [10 · Roadmap](docs/10-DEVELOPMENT-ROADMAP.md) | Quince fases, dependencias, horas y aceptación |
| [11 · Accesibilidad y QA](docs/11-ACCESSIBILITY-AND-QA.md) | WCAG, pruebas, privacidad, crisis y checklist |
| [12 · Cuestionario](docs/12-CLIENT-QUESTIONNAIRE.md) | 68 preguntas priorizadas y por fase |
| [13 · Decisiones](docs/13-DECISION-LOG.md) | Requerimientos, recomendaciones y aprobaciones pendientes |
| [14 · Brand assets](docs/14-BRAND-ASSETS.md) | Auditoría completa de los dos SVG originales |
| [15 · Competidores](docs/15-COMPETITOR-ANALYSIS.md) | Tres sitios locales y contexto metropolitano |
| [16 · Imágenes](docs/16-IMAGE-STRATEGY.md) | Shot list, formatos, dimensiones y derechos |
| [17 · MVP](docs/17-MVP-SCOPE.md) | MoSCoW, base/ampliado y mejoras posteriores |
| [18 · Conversión](docs/18-CONVERSION-STRATEGY.md) | WhatsApp, mensajes, flujo y medición mínima |
| [19 · Implementación React + TypeScript](docs/19-REACT-IMPLEMENTATION-PLAN.md) | Arquitectura, tokens, componentes, estilos, fases y pruebas para la opción A |

## Resumen ejecutivo inicial

Las referencias a Astro y a la elección visual pendiente en este resumen corresponden a la propuesta inicial. Para las decisiones actuales consultar el plan 19 y el registro de decisiones.

1. **Investigación:** IJPCC aporta ideas de jerarquía, presentación humana y contacto, pero su enfoque académico no aplica. Se encontraron oportunidades en claridad, perfiles verificables y ausencia de presión comercial. No hubo entrevistas ni métricas de búsqueda verificadas.
2. **Marca:** dos SVG con gris `#777574`, fondo `#FFF9F9` y borde `#E3DFDF`. La marca personal de Jaqueline necesita una decisión de convivencia con el equipo. Lettering convertido a trazados, tipografía no identificable; logo completo poco adecuado para favicon/navbar pequeño.
3. **Dirección recomendada:** A · Calidez y bienestar, con el orden de B. No está aprobada.
4. **Paleta UI propuesta:** conservar colores originales; añadir primario `#42645A`, hover `#345047`, texto `#303432`, secundario `#E7EEE8`, acento moderado `#9A5043` y blanco.
5. **Fuentes propuestas:** Lora para títulos y Source Sans 3 para texto; complementarias al logo, no supuestas fuentes originales.
6. **Sitemap:** Inicio, Servicios, Equipo y Contacto; Aviso de privacidad. FAQ integrada; perfiles individuales y detalles de servicios según contenido aprobado.
7. **Landing:** hero → clínica → oferta validada → objetivos posibles → dos profesionales → proceso → FAQ → información práctica/CTA → footer/legal/crisis.
8. **Stack recomendado:** Astro estático + TypeScript + CSS; sin backend, DB, auth, CMS, pagos o agenda en MVP.
9. **MVP:** cinco páginas editoriales + 404; WhatsApp de confirmación manual, información real, privacidad, accesibilidad y SEO base.
10. **Roadmap:** discovery → validación → marca → wireframes → UI → configuración → sistema → componentes → páginas → contenido → SEO → accesibilidad → QA → deploy → mantenimiento. Estimación global en [10](docs/10-DEVELOPMENT-ROADMAP.md), no cotización.
11. **Archivos:** 19 documentos y este README. Originales en `psicologa-logos/` preservados.
12. **Decisiones:** marca/nombre, A/B/C, paleta/fuentes, sitemap, stack, alcance y proveedor pendientes de aprobación explícita.
13. **Información requerida:** nombres/credenciales, oferta y públicos, dirección/horarios, costos/políticas, fotos/licencias, responsable legal, presupuesto y mantenimiento.
14. **Riesgos y límites:** acceso social parcial; ausencia de fotos/datos clínicos confirmados; auditoría mobile real pendiente; falta de revisión jurídica integral. Recursos de crisis recomendados solo con fuente oficial: 911 y Línea de la Vida; revalidar antes de publicar.
15. **Próximo paso:** responder P0 del cuestionario, revisar decisiones y aprobar planificación, dirección visual y arquitectura técnica. Después se acuerda siguiente fase; no se inicia automáticamente.

## Cómo revisar

Comenzar por [cuestionario](docs/12-CLIENT-QUESTIONNAIRE.md), [dirección visual](docs/04-VISUAL-DIRECTION.md), [sitemap](docs/03-SITEMAP.md), [arquitectura](docs/09-TECHNICAL-ARCHITECTURE.md) y [MVP](docs/17-MVP-SCOPE.md). Registrar cada aprobación en [decisiones](docs/13-DECISION-LOG.md).

Los documentos distinguen datos del encargo, observaciones, indicios públicos, hipótesis y recomendaciones. Ningún placeholder ni servicio no aprobado debe pasar a producción. Las fuentes y sus limitaciones se encuentran en cada análisis.

**Trabajo detenido para revisión y aprobación del cliente. No comenzar implementación ni publicar estos documentos internos como parte del sitio.**
