# 00 · Visión general del proyecto

**Fecha de investigación:** 25 de diciembre de 2026. **Versión:** 1.0, propuesta para revisión.  
**Estado:** planificación documentada; no existe implementación ni autorización de publicación.

## Resumen ejecutivo

Crear un website en español de México para una clínica psicológica de dos profesionales en Guadalajara. La prioridad es ayudar a comprender la atención disponible, conocer quién atiende y solicitar una cita por WhatsApp sin presión comercial.

Recomendación, todavía no aprobada: dirección **A · Calidez y bienestar**, moderada con la claridad de B; sitio estático con **Astro, TypeScript y CSS**, sin backend, base de datos, cuentas ni reservaciones. Inicio, servicios, equipo y contacto concentran la navegación. Los detalles profesionales y de servicios se publican únicamente después de su validación.

## Convenciones de evidencia

| Etiqueta | Significado |
|---|---|
| Confirmado por cliente | Dato incluido expresamente en el encargo; no implica verificación documental |
| Observado | Contenido o característica visible en un archivo o fuente consultada |
| Indicio público | Fragmento indexado o contenido vinculado; requiere corroboración |
| Hipótesis | Supuesto de diseño o comportamiento que debe investigarse |
| Recomendación | Solución propuesta, pendiente de aprobación |
| Pendiente | Información insuficiente; no debe publicarse como hecho |

Las afirmaciones de terceros describen **lo que sus sitios publican**, no certifican calidad clínica, credenciales, resultados ni vigencia de precios. No se realizaron entrevistas, encuestas, pruebas de usuarios ni mediciones de volumen de búsqueda.

## Datos de referencia

| Campo | Estado y valor |
|---|---|
| Ubicación | Confirmado por cliente: Guadalajara, Jalisco, México |
| Nombre comercial / razón social | Pendiente |
| Dirección y horarios | Pendientes |
| Equipo | Confirmado por cliente: Jaqueline Diaz y John Smith; confirmar nombres completos y acentos |
| Formación, cédulas y experiencia | Pendientes para ambos |
| WhatsApp | Confirmado por cliente: +52 33 1150 0912 |
| Enlace | https://wa.me/523311500912 |
| Modalidades | Threads vinculado menciona presencial / online; confirmar oferta actual y por profesional |
| Servicios específicos | Todos pendientes de validación |
| Cursos o formación para público | Expresamente excluidos |
| Logotipos | Dos SVG de marca personal de Jaqueline; inventario en [14](14-BRAND-ASSETS.md) |

## Objetivos y señales de éxito

1. Confianza: credenciales verificadas, fotografías auténticas, límites del servicio y condiciones claras.
2. Comprensión: poder encontrar servicios, profesional, costos, ubicación y proceso sin contactar primero.
3. Contacto respetuoso: WhatsApp disponible en contexto, no ventanas insistentes.
4. Acceso: WCAG 2.2 AA, HTML útil sin JavaScript y carga ligera.
5. Descubrimiento local: información consistente entre sitio y Google Business Profile.

Metas iniciales de usabilidad propuestas: al menos 4 de 5 participantes identifican quién atiende y cómo solicitar cita sin ayuda; no son resultados actuales. Clic a WhatsApp es una **microconversión**, no una cita confirmada. No fijar una tasa comercial sin línea base.

## Alcance y límites

- Esta entrega: investigación documental, propuestas, especificaciones y backlog; 19 documentos y README.
- No incluye diseño final en Figma, código de producción, dominio, hosting contratado, publicación ni textos legales aprobados.
- No se modifican SVG originales ni se extraen símbolos para nuevas marcas sin permiso.
- No se trasladan cursos, cifras, fotos, testimonios, credenciales ni enfoques de IJPCC a la clínica.
- Los placeholders entre corchetes son internos; bloquean la publicación de la pieza correspondiente.

## Gobernanza y puertas de aprobación

| Puerta | Responsable propuesto | Evidencia necesaria |
|---|---|---|
| G1 · Requerimientos | Cliente y ambos psicólogos | Servicios, públicos, modalidades, responsables y presupuesto |
| G2 · Marca y UX | Cliente | Nombre y relación marca personal / clínica, sitemap, dirección visual |
| G3 · UI y técnica | Cliente + responsable técnico | Mockups responsive, tokens, stack, mantenimiento |
| G4 · Contenido y legal | Ambos psicólogos + asesor legal | Credenciales, copy clínico, privacidad y publicidad sanitaria |
| G5 · Lanzamiento | Cliente + QA | Checklist de [11](11-ACCESSIBILITY-AND-QA.md), accesos y rollback |

**La presente documentación no constituye aprobación de ninguna puerta.** No iniciar implementación hasta recibir aprobación explícita de planificación, dirección visual y arquitectura técnica.

## Riesgos principales

Marca individual frente a equipo de dos; “John Smith” requiere confirmar identidad pública; redes parcialmente restringidas; ausencia de dirección, fotos y credenciales; posible dependencia de WhatsApp; clasificación legal de publicidad individual frente a clínica.

El cuestionario en [12](12-CLIENT-QUESTIONNAIRE.md) y el registro en [13](13-DECISION-LOG.md) son la fuente de control. Roadmap: [10](10-DEVELOPMENT-ROADMAP.md). Alcance MVP: [17](17-MVP-SCOPE.md).
