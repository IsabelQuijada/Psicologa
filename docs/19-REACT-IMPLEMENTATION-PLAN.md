# 19 · Plan de implementación · React + TypeScript

**Estado:** plan para revisión; no se ha implementado el sitio ni instalado dependencias.  
**Base:** el cliente eligió **A · Calidez y bienestar** y solicitó React + TypeScript, componentes reutilizables, tokens y coherencia de estilos.  
**Alcance:** cinco páginas editoriales + 404, conservando las restricciones del [MVP](17-MVP-SCOPE.md). Esta solicitud no autoriza comenzar el desarrollo.

## 1. Decisiones y límites

| Tema | Definición |
|---|---|
| Dirección visual | A elegida: fondo rosa casi blanco, verde sobrio, fotografía auténtica y formas suaves |
| Lenguaje y UI | React + TypeScript con modo estricto |
| Framework recomendado | Next.js con App Router y exportación estática; pendiente de aprobación |
| Estilos | CSS Modules por componente + CSS global limitado a tokens, reset, fuentes y base |
| Contenido | Archivos TypeScript tipados y aprobados; sin datos clínicos ni secretos |
| Interactividad | Estado local solo donde haga falta; no Redux ni estado global de presentación |
| Publicación | HTML estático por ruta en hosting compatible; sin servidor de aplicación |
| Fuera del MVP | Backend, CMS, agenda, pagos, cuentas, formularios, trackers y cursos |

### Por qué esta combinación

Next.js permite escribir la interfaz en React y producir HTML por ruta con metadatos propios, sin depender de una SPA vacía para SEO local. No se incorporarán API routes, Server Actions, middleware ni funcionalidades que requieran un runtime de servidor.

La alternativa React + Vite es viable, pero necesitaría elegir y mantener una solución adicional de generación estática. Se recomienda una sola arquitectura para este plan: **React + TypeScript sobre Next.js estático**. No añadir Astro en paralelo.

El build deberá usar exportación estática. Las rutas dinámicas futuras se enumerarán durante el build; no se dejarán rutas dependientes de datos en tiempo de petición. Las imágenes se optimizarán antes del despliegue o con un loader compatible: no depender del optimizador de imágenes por defecto que requiere servidor.

Elegir versiones estables, compatibles y soportadas al iniciar la fase autorizada; fijar Node, gestor de paquetes y lockfile. No se prescriben números de versión sin verificarlos.

## 2. Dirección visual A

- Fondo principal cálido, superficies blancas y bloques suaves verdes.
- Verde oscuro para CTA; terracota como detalle puntual, no para urgencia comercial.
- Lora 500/600 en títulos; Source Sans 3 400/600 en lectura y controles, alojadas localmente.
- Cards con bordes discretos y sin elevación permanente; radios suaves consistentes.
- Espacio generoso sin ocultar información importante en móvil.
- Retratos y consultorios reales autorizados; no personas ficticias representando al equipo.
- Ambos profesionales con igual jerarquía, sin credenciales ni especialidades inventadas.
- SVG originales intactos; sin recolorear, extraer símbolos ni adaptar marca sin permiso.

La elección de A no resuelve el nombre de la clínica, la convivencia de la marca personal con el equipo ni la autorización para modificar logotipos. Las muestras finales, recortes y aplicaciones se revisarán antes de desarrollo.

## 3. Sistema de tokens: una fuente de verdad

### Arquitectura

Mantener un único manifiesto de diseño en `src/design/tokens.ts`. Un proceso de build generará:

1. `src/styles/tokens.generated.css`: custom properties de valores primitivos, roles semánticos y alias de componentes.
2. `src/styles/breakpoints.generated.json`: valores para compilar consultas responsive mediante PostCSS Custom Media.

Los archivos generados no se editan manualmente. El build los regenera y CI comprueba que no hay diferencias pendientes. No duplicar la paleta o los breakpoints en componentes, configuraciones o tests.

**Flujo:** valor primitivo → rol semántico → alias de componente, solo cuando aporte significado.

Ejemplo conceptual: `palette.green.700` → `color.action.primary.background` → `button.primary.background`. Un cambio en el verde actualiza todos sus consumidores sin buscar colores en páginas.

### Catálogo inicial

Los números y colores de esta tabla son las definiciones centralizadas de tokens, no valores que se copiarán en cada componente. Las medidas se expresarán en `rem` cuando corresponda, manteniendo el tamaño raíz del navegador.

| Familia / token semántico | Valor inicial | Uso |
|---|---|---|
| `color.brand.original` | `#777574` | Referencia de marca, no texto UI general |
| `color.background.page` | `#FFF9F9` | Fondo principal |
| `color.background.surface` | `#FFFFFF` | Cards y paneles |
| `color.background.subtle` | `#E7EEE8` | Secciones alternadas |
| `color.text.primary` | `#303432` | Títulos y cuerpo |
| `color.text.secondary` | `#555B57` | Información secundaria |
| `color.action.primary.background` | `#42645A` | CTA |
| `color.action.primary.hover` | `#345047` | Hover |
| `color.action.primary.foreground` | `#FFFFFF` | Texto sobre CTA |
| `color.accent.editorial` | `#9A5043` | Detalle limitado |
| `color.border.decorative` | `#E3DFDF` | Separadores no funcionales |
| `color.border.control` | `#737A76` | Controles y variantes outline |
| `color.focus.ring` | `#275B82` | Foco visible |
| `font.family.heading` | Lora, Georgia, serif | Encabezados |
| `font.family.body` | Source Sans 3, system-ui, sans-serif | Lectura |
| `font.weight.regular / medium / semibold` | 400 / 500 / 600 | Pesos permitidos |
| `font.size.body / small` | 1.125rem / 1rem | Lectura |
| `font.size.h1` | 2.25rem → 3.5rem | Fluido con límites |
| `font.size.h2` | 1.75rem → 2.5rem | Fluido con límites |
| `font.size.h3` | 1.375rem → 1.625rem | Fluido con límites |
| `font.lineHeight.heading / body` | 1.2 / 1.6 | Ajustar H1 con alias 1.15 |
| `space.1 / 2 / 3 / 4` | .25 / .5 / .75 / 1rem | Escala pequeña |
| `space.6 / 8 / 10 / 12` | 1.5 / 2 / 2.5 / 3rem | Separación de bloques |
| `space.14 / 18 / 22 / 26` | 3.5 / 4.5 / 5.5 / 6.5rem | Ritmo editorial |
| `layout.section.block` | 3.5 / 4.5 / 5.5rem | Base / md / lg |
| `layout.page.gutter` | 1.25 / 2 / 2.5rem | Base / md / lg |
| `layout.container.max` | 75rem | Ancho máximo |
| `layout.reading.max` | 65ch | Texto largo |
| `layout.grid.gap` | 1 / 1.5 / 2rem | Base / md / lg |
| `radius.control / card / image` | .5 / .75 / 1rem | Formas |
| `size.control.minBlock` | 3rem | Objetivo táctil de controles |
| `size.icon.default` | 1.5rem | Iconografía funcional |
| `border.width.default` | 1px | Líneas y límites |
| `focus.width / offset` | 3px / 3px | Foco |
| `shadow.overlay` | 0 8px 24px rgba(48,52,50,.12) | Menú o capa que lo necesite |
| `motion.duration.fast / normal` | 120ms / 180ms | Interacciones |
| `motion.easing.standard` | ease-out | Movimiento |
| `layer.base / header / floating / overlay` | 0 / 10 / 20 / 30 | Apilamiento |
| `breakpoint.sm / md / lg / xl` | 40 / 48 / 64 / 80rem | Responsive compilado |
| `image.ratio.portrait / space` | 4:5 / 3:2 | Fotos |

Completar los roles de estado y semánticos de [05](05-DESIGN-SYSTEM.md) cuando exista un componente que los necesite. No crear estados de éxito o carga ficticios para un enlace a WhatsApp.

### Reglas obligatorias

- Los componentes consumen roles semánticos mediante `var(--color-text-primary)`, `var(--layout-grid-gap)`, etc.; no HEX, píxeles, márgenes o duraciones inventados.
- Los alias de componente se usan para decisiones específicas y repetidas, no para crear una segunda escala.
- Los valores fluidos y sus coeficientes se definen en el manifiesto, no en cada título.
- Las custom properties no funcionan como umbral de una media query nativa. Los breakpoints se resolverán en build con consultas nombradas, por ejemplo `@media (--bp-lg)`.
- Usar CSS responsive, no `window.innerWidth` ni hooks que dupliquen decisiones de layout.
- Las cantidades estructurales (`0`, `100%`, `auto`, `1fr`, índices o número de columnas) pueden ser literales; no son decisiones visuales arbitrarias.
- El teléfono, una dimensión intrínseca de imagen o un código HTTP tampoco son tokens de diseño. Viven en configuración, contenido o metadatos según corresponda.
- Una excepción visual necesita motivo documentado y revisión: primero reutilizar un token, después proponer uno nuevo.

## 4. Capas de componentes reutilizables

| Capa | Componentes | Responsabilidad |
|---|---|---|
| Layout | `Container`, `Section`, `Stack`, `Cluster`, `Grid` | Ancho, espaciado, alineación y responsive con opciones limitadas |
| UI | `Button`, `ButtonLink`, `TextLink`, `Heading`, `Card`, `Icon`, `ResponsiveImage` | Apariencia y semántica compartidas |
| Navegación | `SiteHeader`, `MobileNavigation`, `NavigationLink`, `SkipLink`, `Breadcrumbs` | Rutas, menú y orientación |
| Dominio | `ServiceCard`, `ProfessionalCard`, `WhatsAppLink`, `ContactDetails`, `CrisisNotice` | Presentación de datos y reglas del proyecto |
| Secciones | `Hero`, `SectionHeading`, `ServicesSection`, `TeamSection`, `ProcessSteps`, `FAQSection`, `CTABanner` | Composición editorial reutilizable |
| Shell | `SiteLayout`, `SiteFooter` | Marco compartido y elementos globales |

### Contratos

- `Button` ejecuta acciones; `ButtonLink` navega. Comparten recetas visuales, no semántica falsa.
- Variantes cerradas de TypeScript: `primary`, `secondary`, `text`; tamaños aprobados, sin props como `padding={23}` o `color="#..."`.
- `Section` permite tonos definidos (`default`, `surface`, `subtle`) y ritmo (`default`, `compact`); no colores libres.
- `Heading` separa nivel semántico y apariencia. Un H2 puede usar tamaño editorial sin convertirse en H1.
- `Card` resuelve superficie y padding; `ServiceCard` y `ProfessionalCard` componen su contenido. No crear una card universal con decenas de booleanos.
- `ResponsiveImage` exige texto alternativo o declaración explícita de imagen decorativa, dimensiones y política de carga.
- `WhatsAppLink` obtiene teléfono y mensaje de una única configuración; no permite números distintos por página ni envío automático.
- Las páginas ensamblan componentes y datos. No definen estilos de botones, colores de marca o espaciados paralelos.
- Props documentadas, preferencia por composición y slots `children`; extraer abstracciones por repetición o semántica estable, no por anticipación.

### Estado y límites cliente

La exportación estática no significa ausencia de JavaScript. Mantener layouts, contenido y cards sin estado cliente innecesario.

- `MobileNavigation`: componente cliente pequeño con estado abierto/cerrado, Escape, `aria-expanded` y retorno de foco apropiado.
- FAQ: `details/summary` nativos, sin estado React si no aporta valor.
- Sin `use client` en el layout raíz ni en todas las páginas por comodidad.
- Sin contextos globales para tema, navegación o datos estáticos.

## 5. Coherencia de estilos

Orden global de cascada: **reset → tokens → base → componentes → excepciones documentadas**. Los CSS Modules se ubicarán en la capa de componentes; evitar mezclar reglas sin capa que anulen accidentalmente la jerarquía.

1. Un reset pequeño; tipografía, fondo, links y foco definidos una sola vez.
2. CSS Modules colocados junto al componente; ningún selector global que dependa de la ruta.
3. Sin estilos inline de presentación, `!important` habitual, selectores por ID ni valores arbitrarios.
4. Sin Tailwind, CSS-in-JS ni otra biblioteca de estilos en paralelo.
5. Propiedades lógicas como `padding-inline`, `margin-block` y `max-inline-size`.
6. Variantes y estados completos: default, hover, focus-visible y active; disabled solo en controles que lo admitan.
7. El contenido largo, zoom y ausencia de foto no deben romper cards ni navegación.
8. Catálogo visual interno con todos los componentes, variantes y estados. Excluirlo del build público.

**Control automático previsto:** Stylelint + regla de proyecto que detecte colores y medidas fuera de los archivos permitidos, prohíba estilos inline arbitrarios y permita excepciones estructurales explícitas. Revisar también pseudo-elementos, sombras, transformaciones, media queries y z-index. El lint ayuda, pero no sustituye la revisión visual.

## 6. Estructura propuesta

Este árbol es una especificación; no crear estos directorios hasta autorizar la implementación.

```text
src/
  app/
    layout.tsx
    page.tsx
    servicios/page.tsx
    equipo/page.tsx
    contacto/page.tsx
    aviso-de-privacidad/page.tsx
    not-found.tsx
    sitemap.ts
    robots.ts
  components/
    layout/
    ui/
    navigation/
    domain/
    sections/
  content/
    site.ts
    professionals.ts
    services.ts
    faq.ts
  config/
    contact.ts
    navigation.ts
  design/
    tokens.ts
  styles/
    reset.css
    tokens.generated.css
    breakpoints.generated.json
    global.css
  types/
    content.ts
  lib/
    whatsapp.ts
    metadata.ts
scripts/
  generate-tokens.ts
  validate-content.ts
tests/
  unit/
  components/
  e2e/
public/
  images/
  fonts/
```

Los CSS Modules y pruebas específicas vivirán junto a cada componente cuando resulte más claro. `docs/` y `psicologa-logos/` permanecen fuera del artefacto público; los originales no se sobrescriben.

## 7. Contenido, páginas y SEO

### Modelos

- `Professional`: ID, slug, nombre público, biografía aprobada, credenciales verificadas, servicios relacionados, retrato y autorización.
- `Service`: ID, título, descripción, público/modalidades confirmadas, profesionales responsables y FAQ.
- `SiteConfig`: nombre aprobado, URL canónica, dirección/horarios, redes autorizadas.
- `ContactConfig`: teléfono visible, número internacional normalizado y mensaje neutro único.
- `FAQItem`: ID estable, pregunta, respuesta y páginas donde aparece.

Usar tipos estrictos y validación de build para referencias, campos obligatorios y rutas. Los tipos no prueban credenciales: cada dato requiere revisión humana. Los datos incompletos pueden existir en trabajo interno, pero la publicación se bloquea si falta un requisito del MVP.

### Composición por ruta

| Ruta | Composición principal |
|---|---|
| `/` | Hero, presentación, servicios aprobados, equipo, proceso, FAQ, CTA |
| `/servicios/` | Encabezado, listado de servicios, modalidades reales, FAQ, CTA |
| `/equipo/` | Presentación, ambos perfiles completos, credenciales aprobadas, CTA |
| `/contacto/` | Datos, WhatsApp, horarios/dirección, políticas de cita, enlace externo a mapa |
| `/aviso-de-privacidad/` | Texto legal revisado y contacto del responsable |
| 404 | Mensaje claro y enlaces útiles, respuesta HTTP real verificada en hosting |

Generar title, description, canonical y Open Graph por ruta; sitemap y robots coherentes con producción. Datos estructurados solo con información real visible. No publicar páginas de detalle vacías ni testimonios.

## 8. Plan por fases y dependencias

Rangos orientativos de horas-persona para trabajo futuro, no cotización. Sustituyen la estimación anterior solo si este plan y su alcance se aprueban; no se suman automáticamente al roadmap existente.

| Fase | Entregable y tareas | Depende de | Horas | Aceptación |
|---|---|---|---|---|
| 1 · Cierre | Confirmar marca, contenido, MVP, framework y responsables | Respuestas P0 | 6–10 | Acta de decisiones y bloqueos |
| 2 · UI A | Mockups de Inicio, perfil y estados en móvil/escritorio | 1 | 18–30 | Jerarquía y muestras aprobadas |
| 3 · Base técnica | Next estático, TS estricto, scripts, checks y preview | 2 + autorización expresa | 6–10 | Export reproducible, ninguna dependencia de servidor |
| 4 · Tokens | Manifiesto, generación CSS/breakpoints, lint y base | 3 | 10–16 | Una fuente de verdad; cambio global comprobado |
| 5 · UI reutilizable | Layout, botones, links, títulos, cards e imágenes | 4 | 18–28 | Catálogo coherente, teclado y estados probados |
| 6 · Dominio y navegación | Header, menú, FAQ, contacto, WhatsApp y footer | 5 | 12–20 | Mismo comportamiento y configuración en todas las rutas |
| 7 · Páginas | Composición de las cinco rutas y 404 | 6 + contenido | 16–26 | HTML y navegación completos, responsive |
| 8 · Integración editorial/SEO | Copy final, fotos, legal, metadatos y sitemap | 7 + revisiones | 14–24 | Sin placeholders; datos y licencias aprobados |
| 9 · QA y correcciones | Accesibilidad, regresión visual, performance, privacidad y export | 8 | 22–36 | Cero bloqueantes; evidencias por criterio |
| 10 · Lanzamiento | Dominio, headers, caché, smoke tests, rollback y entrega | 9 + aprobación de publicación | 5–10 | Sitio aprobado, recuperable y con mantenedor |

**Total orientativo: 127–210 h**, más contingencia de 15–25%. No incluye fotografía, asesoría legal, espera de respuestas, páginas ampliadas ni funcionalidades excluidas. Reestimar después de cerrar contenido y mockups.

## 9. Pruebas y Definition of Done

### Herramientas previstas

- TypeScript, ESLint y Stylelint para contratos y reglas de estilo.
- Vitest + React Testing Library para utilidades e interacciones aisladas.
- Playwright para rutas, teclado, menú, enlaces y screenshots.
- axe para detección automática de accesibilidad; revisión manual complementaria.
- Lighthouse sobre el build servido, no únicamente el servidor de desarrollo.

### Evidencias obligatorias

- **Tokens:** no hay colores/medidas arbitrarios fuera de la fuente autorizada. Cambiar un token actualiza sus consumidores en todas las páginas. Los breakpoints no se duplican.
- **Reutilización:** botones, secciones, cards y CTA provienen del catálogo; no hay copias específicas por ruta.
- **Responsive:** probar 320, 375, 768, 1024 y 1440 px, contenido largo y zoom hasta 400%; sin scroll horizontal no intencional.
- **Accesibilidad:** teclado, foco visible/no oculto, menú, headings, contraste de estados, imágenes y lector de pantalla. Evaluar todos los criterios WCAG 2.2 A/AA aplicables antes de afirmar conformidad.
- **Visual:** capturas revisadas por plantilla y variantes; no aceptar diferencias automáticamente.
- **WhatsApp:** todos los enlaces usan `523311500912`, mensaje neutro correctamente codificado, sin datos personales ni envío automático. Comprobar enlaces sin contactar al número.
- **SEO:** HTML exportado con contenido y metadatos propios por ruta; enlaces, canonical, sitemap y 404 verificados.
- **Rendimiento:** objetivo LCP ≤2.5 s, INP ≤200 ms y CLS ≤0.1 cuando exista medición de campo suficiente; laboratorio como diagnóstico, no como prueba de resultados reales. Reservar dimensiones de imágenes y limitar JS cliente.
- **Privacidad:** sin requests a Meta, fuentes externas, mapas o trackers antes del clic; revisar también prefetch. Preview no indexable y protegido.
- **Publicación:** build limpio, solo artefacto exportado público, sin documentos internos ni datos pendientes; responsable y rollback probados.

## 10. Puertas de aprobación

1. **Ahora confirmado:** React + TypeScript, componentes reutilizables, tokens, coherencia y dirección A.
2. **Por aprobar:** Next.js estático, CSS Modules, diseño final, alcance y estimación.
3. **Antes de desarrollar:** autorización expresa de implementación y materiales mínimos acordados.
4. **Antes de publicar:** contenido clínico/legal y marca resueltos, QA sin bloqueantes, dominio y operación aprobados.

Referencias: [dirección A](04-VISUAL-DIRECTION.md), [design system](05-DESIGN-SYSTEM.md), [wireframes](06-WIREFRAMES.md), [QA](11-ACCESSIBILITY-AND-QA.md), [cuestionario](12-CLIENT-QUESTIONNAIRE.md) y [decisiones](13-DECISION-LOG.md).
