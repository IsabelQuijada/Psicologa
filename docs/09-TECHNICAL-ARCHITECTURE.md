# 09 · Arquitectura técnica

**Actualización:** el cliente solicitó React + TypeScript. La recomendación inicial de Astro de este documento queda sustituida por el [plan 19](19-REACT-IMPLEMENTATION-PLAN.md), que propone Next.js con exportación estática y CSS Modules. Se conserva la comparación original como contexto. No se inicializó framework ni se instalaron dependencias.

## Comparación razonada

La evaluación compara implementación competente para este alcance, no rendimiento garantizado por marca. Next.js no exige servidor en todos los casos; React/Vite tampoco es intrínsecamente incapaz de SEO, pero requiere elegir una estrategia adicional si se parte de SPA.

| Criterio | Astro | Next.js | React + Vite | Webflow |
|---|---|---|---|---|
| Adecuación al sitio informativo | Alta, HTML estático e interactividad opt-in | Alta técnicamente, más capacidades de las necesarias | Media como SPA; mejora con prerender/SSG adicional | Alta para sitio editable visualmente |
| Complejidad | Baja–media | Media–alta por render/caching y React | Setup bajo, arquitectura SEO/rutas extra | Diseño visual medio; sistema/semántica requieren conocimiento |
| Aprendizaje | HTML/CSS/TS y sintaxis Astro | React, App Router y límites servidor/cliente | React, router y metadatos/SSG | Herramienta visual y modelo CMS |
| Costo inicial relativo | Medio, desarrollo a medida ligero | Medio–alto si se usa capacidad innecesaria | Medio; SEO puede aumentar esfuerzo | Medio, no equivale a “sin trabajo” |
| Licencia framework | Software abierto sin licencia de uso pagada | Igual | Igual | Suscripción SaaS |
| Hosting | Cualquier proveedor de archivos estáticos compatible | Estático con export o runtime según funciones | Estático; configurar rutas/404 | Gestionado; exportación tiene límites y condiciones |
| Rendimiento | Poco JS por defecto, optimización de imagen en build | Puede ser excelente con control de hidratación y assets | SPA incluye runtime y carga cliente; optimizar conscientemente | Depende de interacciones, fuentes e integraciones añadidas |
| SEO | HTML por ruta fácil | HTML/metadata sólidos | Requiere asegurar HTML/metadata por ruta, no solo SPA vacía | Herramientas integradas de metadata/sitemap |
| Escalabilidad | Excelente para contenido; backend opcional futuro | Muy alta para aplicación con cuentas/API | Alta para app cliente; más ensamblaje | Buena para contenido dentro de límites de plan |
| Seguridad | Sin servidor público de aplicación si estático; proteger cuentas/build | Más superficie si runtime/endpoints, ninguna necesidad aquí | Sin backend propio si estático; dependencias cliente | Operación de plataforma por proveedor; control de accesos propio |
| Actualización por cliente | Baja sin CMS; cambios por mantenedor | Baja sin CMS | Baja sin CMS | Mejor edición visual/CMS, capacitación necesaria |
| CMS | Opcional, no requerido al inicio | Opcional | Opcional | CMS integrado en plan correspondiente |
| Dependencias | Core + pocas integraciones justificadas | React/Next y ecosistema; controlar alcance | React/router/metadatos y posible SSG | Menos dependencias administradas directamente, dependencia del proveedor |
| Mantenimiento | Actualizaciones de build y contenido | Actualizaciones de framework/runtime si aplica | Varias piezas integradas | Suscripción, permisos y cambios de plataforma; no elimina mantenimiento editorial |
| Portabilidad | HTML estático portable | Export portable; funciones runtime tienen condiciones | Assets portables | Menor por CMS/formularios/interacciones y plataforma |

## Costos: hipótesis de presupuesto, no cotización

- Astro/Next export/Vite: hosting estático puede tener nivel gratuito elegible, pero verificar uso comercial, tráfico, builds, soporte y renovaciones. Provisión orientativa **0–500 MXN/mes** para hosting simple; no precio verificado de un proveedor.
- Dominio: solicitar cotización por extensión, titularidad y renovación; no usar solo precio promocional.
- Webflow consultado el 25/12/2026 publica Basic **15 USD/mes facturado anualmente**, Premium **25 USD/mes facturado anualmente** como precios de entrada visibles; impuestos, límites, asientos y cambios de tarifa aparte. Confirmar checkout antes de contratar.
- Mantenimiento técnico y editorial: presupuestar 2–4 horas/mes como hipótesis inicial para sitio simple, más cambios extraordinarios; no es promesa contractual.
- Desarrollo/diseño: estimar por esfuerzo de [10](10-DEVELOPMENT-ROADMAP.md) y tarifa acordada. Fotografía, asesoría legal y compra de dominio se cotizan aparte.

## Stack recomendado y motivo

**Astro en generación estática**, TypeScript para modelos/props, CSS custom properties para tokens, componentes `.astro`, Markdown o datos tipados para contenido y JS mínimo para navegación. FAQ nativa cuando sea adecuada; no React por defecto, Tailwind ni animación externa sin necesidad.

Es adecuado porque no hay autenticación, datos en tiempo real ni calendario. Reduce carga cliente y mantenimiento de servidor. Si el cliente exige edición frecuente sin mantenedor, reevaluar Webflow o CMS ligero antes de comprometerse.

### Diagrama conceptual

```mermaid
flowchart LR
    C["Contenido aprobado + imágenes propias"] --> R["Repositorio privado / revisión"]
    R --> B["Build estático + validación"]
    B --> V["Preview protegido"]
    V --> A["Aprobación"]
    A --> H["Hosting estático + CDN + HTTPS"]
    H --> U["Visitante: HTML/CSS + JS mínimo"]
    U --> W["Enlace externo WhatsApp"]
```

No se construyó ninguno de estos servicios. La historia clínica y agenda quedan fuera del website.

## ¿Qué no necesita?

| Capacidad | MVP | Motivo / disparador para reevaluar |
|---|---|---|
| Backend de aplicación | No | Contenido estable y contacto externo |
| Base de datos | No | No almacenar consultas, pacientes o citas |
| CMS | No inicialmente | Dos profesionales y pocas páginas; añadir si frecuencia/autonomía lo exige |
| Reservaciones | No | Operación manual por WhatsApp; reevaluar si volumen y políticas justifican |
| Autenticación | No | No existe portal ni área privada |
| Pagos online | No | No necesarios para informar o solicitar cita |
| API de WhatsApp / chatbot | No | Enlace directo suficiente; API no requerida |
| Mapa embebido | No | Enlace externo a ubicación validada evita carga/transferencias anticipadas |
| Analítica de terceros | No por defecto | Search Console agregado y revisión operativa inicial |
| Integración de feed social | No | Enlaces simples; menos rastreo y dependencias |

## Organización futura sugerida, sin crearla ahora

`src/pages/` para rutas, `src/components/` para UI, `src/layouts/` para estructura/SEO, `src/content/` para profesionales/servicios aprobados, `src/styles/` para tokens/global y `src/assets/` para derivados autorizados. `public/` solo archivos destinados a publicación. Los SVG originales siguen en `psicologa-logos/`, sin sobrescribir.

No desplegar la raíz entera: `/docs/` contiene decisiones y pendientes internos. No incluir CV escaneados, cédulas como documentos privados o archivos de investigación.

## Publicación y seguridad

- Elegir proveedor tras confirmar presupuesto, titular, dominio, términos de uso comercial, ubicaciones de procesamiento y soporte.
- Repositorio y cuentas bajo propiedad del cliente; accesos individuales con 2FA, sin compartir credenciales por documentación.
- CI con lockfile y versión de Node compatible fijada al implementar; no fijar versiones supuestas ahora.
- Preview separado y protegido, aprobación antes de producción.
- HTTPS, CSP basada en recursos reales, `Referrer-Policy: no-referrer` propuesto para evitar enviar rutas sensibles, `X-Content-Type-Options`, protección contra framing y política de permisos restrictiva.
- Fuentes y fotos locales; no widgets, conexiones a Meta ni prefetch/prerender de WhatsApp antes de clic.
- Cache: assets con hash y larga vigencia; HTML revalidable para cambios de horarios/costos; purga y verificación tras deploy.
- No secretos en bundle o repo; no necesidad de API keys públicas o privadas en MVP.
- CDN/hosting pueden conservar logs de IP/requests: revisar retención y uso; “estático” no significa “sin tratamiento de datos”.
- Backup/versionado, artefacto anterior recuperable y prueba de rollback. Sin service worker/PWA: evita contenido clínico/operativo desactualizado por cachés offline.

## CMS: criterio de cambio

Evaluar si cliente necesita editar al menos mensualmente y no hay mantenedor, volumen de publicaciones crece o el flujo de aprobación editorial lo requiere. Comparar entonces costo total de CMS, permisos, previews y privacidad. No añadirlo solo por escalabilidad hipotética.

## Fuentes consultadas

- https://docs.astro.build/en/concepts/why-astro/
- https://nextjs.org/docs/app/guides/static-exports
- https://vite.dev/guide/static-deploy.html
- https://webflow.com/pricing

Alcance: [17](17-MVP-SCOPE.md). Presupuestos de carga/QA: [11](11-ACCESSIBILITY-AND-QA.md). Decisión y aprobación: [13](13-DECISION-LOG.md).
