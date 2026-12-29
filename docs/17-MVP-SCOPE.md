# 17 · Alcance del MVP

**Propuesta:** primera versión informativa y pequeña, no sistema de gestión clínica. Priorización MoSCoW pendiente de presupuesto y aprobación.

## Must have · Obligatorio para lanzar

| ID | Requerimiento | Justificación / aceptación |
|---|---|---|
| M01 | Marca y nombre de publicación aprobados | No lanzar como clínica con logo individual sin resolver su relación |
| M02 | Inicio | Propósito, oferta real, equipo, proceso y CTA claros |
| M03 | Servicios | Oferta confirmada, públicos y modalidades; sin categorías inventadas |
| M04 | Equipo con ambos perfiles completos en una página si hace falta | Credenciales, alcance y nombres comprobados; no perfiles ficticios |
| M05 | Contacto | WhatsApp, condiciones y ubicación/horarios aprobados; no mapa ficticio |
| M06 | Aviso de privacidad y revisión de publicidad sanitaria | Responsable, canales y obligaciones reales, aprobación profesional |
| M07 | WhatsApp consistente | Un número, mensaje neutro, cita confirmada manualmente |
| M08 | FAQ esencial | Primera cita, costo/duración/políticas y confidencialidad revisados |
| M09 | Mobile First y WCAG 2.2 AA como objetivo comprobable | Teclado, zoom, contraste, lector de pantalla y targets probados |
| M10 | SEO base y performance | HTML por ruta, metadatos, sitemap, canonical, imágenes dimensionadas |
| M11 | Información de crisis | Recursos oficiales verificados y aclaración de que WhatsApp no es emergencia |
| M12 | QA, HTTPS, propiedad de cuentas y mantenimiento asignado | Checklist sin bloqueantes; rollback y responsable |
| M13 | Aprobación explícita de planificación/UI/técnica antes de desarrollar | Ninguna implementación empieza automáticamente por terminar docs |

Para un lanzamiento local presencial, la dirección real y sus condiciones deben estar confirmadas. Si se decide una primera versión exclusivamente online, requiere **cambio de alcance aprobado**, elegibilidad territorial y revisión clínica/legal; no es salida automática por falta de domicilio.

## Should have · Aporta valor tras resolver lo obligatorio

| ID | Requerimiento | Condición |
|---|---|---|
| S01 | Dos páginas de perfil individuales | Datos y retratos suficientes; si no, anclas en Equipo resuelven MVP |
| S02 | 1–3 páginas de servicio de contenido propio | Oferta aprobada y suficiente para responder dudas sin duplicación |
| S03 | Fotografías profesionales propias | Presupuesto/licencias; alternativa tipográfica honesta si falta material |
| S04 | Alternativa administrativa a WhatsApp | Correo o voz autorizados y atendidos; deseable por inclusión |
| S05 | Favicon reducido aprobado | No usar modificación unilateral del logo |
| S06 | Google Business Profile verificado/actualizado | Elegibilidad, propiedad y dirección reales |
| S07 | Prueba de usabilidad de prototipo | Cinco personas y correcciones prioritarias, sin datos clínicos |

## Could have · Después de lanzamiento

- Página FAQ independiente si el volumen de preguntas lo justifica.
- Mapa click-to-load, solo con necesidad, ubicación y privacidad validadas.
- Contenido psicoeducativo con autor/revisor, calendario real y mantenimiento.
- Analítica agregada mínima tras evaluación legal; no seguimiento clínico individual.
- CMS si cliente requiere autonomía frecuente.
- Nuevas páginas de servicios cuando oferta crezca y contenido esté aprobado.

## Won't have for now · Fuera del alcance

Cursos, formación para público, certificaciones académicas ofrecidas, tienda, pagos, cuentas, autenticación, portal de pacientes, expedientes, formularios clínicos, tests diagnósticos, chatbot clínico, API de WhatsApp, reservas en tiempo real, testimonios, blog de relleno, píxeles de publicidad, session replay, feed social, video/audio autoplay y rediseño no autorizado del logotipo.

## Paquetes de lanzamiento

**Base recomendado:** cinco páginas editoriales (Inicio, Servicios, Equipo, Contacto, Privacidad) + 404 técnica. FAQ integrada y ambos perfiles dentro de Equipo.  
**Ampliado:** base + dos perfiles y hasta tres detalles de servicio aprobados. No obligar a crear páginas para todas las categorías del encargo.

No son precios ni entregables ya implementados. Cambiar de paquete afecta esfuerzo y aprobación.

## Mejoras por horizonte

| Momento | Trabajo |
|---|---|
| Antes de desarrollo | Resolver marca, oferta, credenciales, dirección y responsable; aprobar UX/UI/stack |
| Lanzamiento | Base completa, sin campos provisionales ni “próximamente” |
| 30–60 días | Revisar enlaces/consultas administrativas, indexación y barreras; sin prometer volumen de citas |
| 60–90 días | Evaluar perfiles/detalles pendientes, contenido y alternativa de contacto |
| Largo plazo opcional | CMS o agenda externa solo tras necesidad operativa, costos y privacidad |

## Control de cambios

Cualquier funcionalidad nueva debe justificar problema, responsable, mantenimiento, costo, tratamiento de datos y prueba de aceptación. No agregar backend para “futuro” ni formularios por costumbre.

Dependencias y horas: [10](10-DEVELOPMENT-ROADMAP.md). Aprobaciones: [13](13-DECISION-LOG.md).
