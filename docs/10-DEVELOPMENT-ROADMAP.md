# 10 · Roadmap y backlog de implementación futura

**Estado:** estimación de planificación, no compromiso de calendario ni permiso de desarrollo. Trabajo de una persona con apoyo puntual de cliente, psicólogos, fotógrafo y asesor legal.

## Supuestos y estimación

- MVP base: cinco páginas editoriales + 404, FAQ integrada y ambos perfiles dentro de Equipo; alcance ampliado separado.
- Contenido en español, una sede, dos profesionales; sin backend, CMS, agenda, pagos o formularios.
- Las horas siguientes son **horas-persona**, no días de espera. Revisiones legales, fotografía, entrevistas adicionales, compra de dominio y tiempos de respuesta se cotizan/programan aparte.
- Rango inicial de fases 1–14: **153–256 h**. Es una estimación de proyecto completo, no horas ya consumidas. Sumar contingencia 15–25% según disponibilidad de contenidos y cambios.
- Dos perfiles separados: +8–14 h; cada página de servicio propia: +4–8 h, además de copy clínico/fotografía requeridos. Evitar doble conteo si se presupuestan dentro de un paquete ampliado.
- Fase 15: 2–4 h/mes orientativas, más cambios extraordinarios.
- Las actividades de accesibilidad y SEO comienzan desde diseño; fases dedicadas son validación transversal, no reparación tardía.

## Dependencias y puertas

```mermaid
flowchart TD
    P1["1 Discovery"] --> P2["2 Validación / G1"]
    P2 --> P3["3 Marca / G2"]
    P3 --> P4["4 Wireframes"]
    P4 --> P5["5 UI y aprobación G3"]
    P5 --> P6["6 Configuración técnica"]
    P6 --> P7["7 Design System"]
    P7 --> P8["8 Componentes"]
    P8 --> P9["9 Páginas"]
    P9 --> P10["10 Contenidos / G4"]
    P10 --> P11["11 SEO"]
    P10 --> P12["12 Accesibilidad"]
    P11 --> P13["13 QA"]
    P12 --> P13
    P13 --> P14["14 Deployment / G5"]
    P14 --> P15["15 Mantenimiento"]
```

La documentación actual aporta discovery y propuestas, pero no cierra G1/G2/G3. No iniciar fase 6 sin aprobación de planificación, dirección visual y arquitectura técnica.

## Fichas por fase

### F01 · Discovery e investigación

- **Objetivo:** comprender contexto, marca, referencia, competencia y vacíos.
- **Tareas/subtareas:** inventariar directorio; conservar originales; analizar SVG; revisar referencia/redes; comprobar geografía de competidores; etiquetar evidencia y limitaciones.
- **Dependencias:** acceso público/archivos aportados. **Prioridad:** P0 de planificación. **Esfuerzo:** 12–20 h.
- **Entregables:** documentos 00/01/14/15, registro de fuentes y hallazgos.
- **Aceptación:** inventario completo; tres competidores locales identificados; ninguna credencial/servicio inferido como real.
- **Riesgos:** redes restringidas, homónimos, fotos no autorizadas.
- **Decisiones pendientes:** capturas sociales, material fuente y canales oficiales. **Responsable:** diseño/UX; cliente aporta recursos.

### F02 · Validación de requerimientos

- **Objetivo:** cerrar oferta y restricciones reales.
- **Tareas/subtareas:** entrevistar a ambos psicólogos; confirmar nombres/cédulas y modalidad; definir costos/políticas, dirección y horarios; presupuesto, roles y MoSCoW; mapear datos.
- **Dependencias:** F01 y respuestas P0 de [12](12-CLIENT-QUESTIONNAIRE.md). **Prioridad:** P0. **Esfuerzo:** 6–10 h.
- **Entregables:** requerimientos aprobados, fichas de servicio/profesional, G1 y alcance.
- **Aceptación:** cada Must tiene responsable y fuente; incertidumbres de publicación identificadas; sin servicios no habilitados.
- **Riesgos:** desacuerdo de oferta, “John Smith” no confirmado, falta de datos legales.
- **Pendientes:** paquete base/ampliado y capacidad de respuesta WhatsApp. **Responsables:** cliente + psicólogos + UX.

### F03 · Identidad visual

- **Objetivo:** resolver cómo la marca personal representa al equipo.
- **Tareas/subtareas:** elegir dirección A/B/C; aprobar colores nuevos y fuentes; evaluar usos de logo; solicitar versiones compacta/reducida existentes o autorización de adaptación.
- **Dependencias:** G1 y definición de nombre. **Prioridad:** P0. **Esfuerzo:** 8–12 h.
- **Entregables:** dirección validada, matriz de assets y muestras de componentes.
- **Aceptación:** relación marca/clínica aprobada; logo original intacto; usos mobile y favicon resueltos o alternativa explícita aprobada.
- **Riesgos:** esperar lockup inexistente, asumir permiso de rediseño.
- **Pendientes:** autor de marca, licencia, necesidad de diseñador de identidad aparte. **Responsables:** diseño + cliente.

### F04 · Wireframes

- **Objetivo:** validar orden y rutas antes de alta fidelidad.
- **Tareas/subtareas:** refinar Inicio/Equipo/Servicios/Contacto/legal y detalles condicionales; mobile/tablet/desktop; menú/FAQ/salida WA; tree test y prueba de tareas según presupuesto.
- **Dependencias:** F02–03. **Prioridad:** P1. **Esfuerzo:** 10–16 h.
- **Entregables:** wireframes anotados, flujo y hallazgos de validación.
- **Aceptación:** encontrar quién atiende, servicios y cita sin bloqueos; no confundir crisis con agenda; mismas rutas en móvil y escritorio.
- **Riesgos:** diseñar para contenido inexistente, añadir páginas de relleno.
- **Pendientes:** páginas de perfil independientes y profundidad por servicio. **Responsable:** UX con revisión clínica.

### F05 · Diseño UI de alta fidelidad

- **Objetivo:** aprobar experiencia visual y estados reales.
- **Tareas/subtareas:** mockups con foto/copy representativos; definir tokens; contrastes; foco/hover/menú abierto; validación en tres tamaños; revisión de ambos profesionales.
- **Dependencias:** F03–04 y material autorizado. **Prioridad:** P1. **Esfuerzo:** 18–30 h.
- **Entregables:** diseño UI editable, prototipo, especificación responsive y G3.
- **Aceptación:** Inicio y todas las plantillas aprobadas, estados y recortes revisados, sin claim clínico improvisado.
- **Riesgos:** cambios tardíos de marca/fotos; prototipo no accesible no valida sitio final.
- **Pendientes:** herramienta de diseño, rondas de revisión y fechas. **Responsables:** diseño + cliente.

### F06 · Configuración técnica

- **Objetivo:** preparar base mantenible **solo después de autorización**.
- **Tareas/subtareas:** crear repositorio privado del cliente; seleccionar versiones soportadas; inicializar stack aprobado; scripts/checks; hosting preview y documentación de entornos; no producción automática.
- **Dependencias:** G3 y aprobación explícita de planificación/stack. **Prioridad:** P1. **Esfuerzo:** 4–8 h.
- **Entregables:** proyecto mínimo y pipeline de preview.
- **Aceptación:** build reproducible con lockfile; cuentas del cliente y sin secretos; docs/originales privados fuera del despliegue.
- **Riesgos:** proveedor no permite condiciones comerciales deseadas; permisos mal asignados.
- **Pendientes:** hosting, dominio, titular, acceso y responsable técnico. **Responsable:** frontend.

### F07 · Desarrollo del Design System

- **Objetivo:** traducir tokens y semántica aprobados a estilos reutilizables.
- **Tareas/subtareas:** tipografía local, colores, grid, spacing, focus, reduced-motion; página interna de muestras; validar contrastes de estados.
- **Dependencias:** F05–06. **Prioridad:** P1. **Esfuerzo:** 8–12 h.
- **Entregables:** tokens, estilos base y documentación de uso.
- **Aceptación:** valores consistentes, prueba a 320 px/zoom y sin fuentes externas innecesarias.
- **Riesgos:** proliferación de variantes, peso de fuentes.
- **Pendientes:** subconjuntos/font weights exactos. **Responsable:** frontend/diseño.

### F08 · Desarrollo de componentes

- **Objetivo:** construir piezas accesibles y reutilizables.
- **Tareas/subtareas:** navbar/menu, botones/links, cards, hero, FAQ, breadcrumbs, CTA/footer y WhatsApp; estados, sin JS y pruebas aisladas.
- **Dependencias:** F07. **Prioridad:** P1. **Esfuerzo:** 18–28 h.
- **Entregables:** catálogo funcional, tests de interacción necesarios.
- **Aceptación:** teclado/foco/lector correctos, cards sin enlaces anidados, WA sin envío automático.
- **Riesgos:** overlays tapan foco, animación innecesaria.
- **Pendientes:** flotante vs mecanismo persistente único. **Responsable:** frontend + QA.

### F09 · Desarrollo de páginas

- **Objetivo:** ensamblar las rutas del alcance aprobado.
- **Tareas/subtareas:** layouts, Inicio, Servicios, Equipo, Contacto, Privacidad y 404; rutas condicionales; enlaces y estados vacíos no publicados.
- **Dependencias:** F08 y modelos editoriales F02. **Prioridad:** P1. **Esfuerzo:** 16–26 h.
- **Entregables:** navegación completa en preview.
- **Aceptación:** cada ruta responde y puede abrirse directamente; sin páginas de cursos ni placeholders públicos.
- **Riesgos:** cambio de slugs/nombres; duplicación entre listado/detalle.
- **Pendientes:** ampliación de perfiles/servicios. **Responsable:** frontend.

### F10 · Integración de contenidos

- **Objetivo:** sustituir toda pieza provisional por contenido aprobado.
- **Tareas/subtareas:** copy revisado, CV/cédulas, oferta/políticas, fotos/alt, privacidad/crisis; confirmar datos con responsables; revisión de metadatos visibles y no visibles.
- **Dependencias:** F09; aprobación clínica/legal y licencias. Puede prepararse desde F02. **Prioridad:** P0 de publicación. **Esfuerzo:** 12–20 h.
- **Entregables:** contenido final y acta G4.
- **Aceptación:** cero placeholders/credenciales inventadas; fichas y condiciones coherentes con WhatsApp.
- **Riesgos:** el mayor bloqueo de calendario suele ser contenido pendiente, no código.
- **Pendientes:** dirección, horarios, costos, texto legal y recursos fotográficos. **Responsables:** clínica + frontend/editorial.

### F11 · SEO

- **Objetivo:** permitir descubrimiento correcto, sin prometer ranking.
- **Tareas/subtareas:** titles/descriptions, canonical, OG, sitemap/robots, headings, JSON-LD correcto, NAP, Search Console y plan GBP autorizado.
- **Dependencias:** F09–10 y dominio. **Prioridad:** P1. **Esfuerzo:** 8–12 h.
- **Entregables:** matriz de metadata, validaciones y plan local.
- **Aceptación:** rutas indexables publicables sin duplicados/errores; schema solo datos visibles confirmados.
- **Riesgos:** staging indexado, municipio equivocado, tipos schema inventados.
- **Pendientes:** propiedad de GBP y demanda verificada. **Responsable:** frontend/SEO + cliente.

### F12 · Accesibilidad

- **Objetivo:** evaluar todos los criterios A/AA aplicables.
- **Tareas/subtareas:** axe, contraste, teclado, lector, zoom/reflow, espaciado, menú/FAQ, foco y targets; remediar; documentar no aplicables.
- **Dependencias:** UI real y contenido F09–10; trabajo transversal desde F03. **Prioridad:** P0/P1 según defecto. **Esfuerzo:** 10–18 h.
- **Entregables:** auditoría manual/automática y correcciones.
- **Aceptación:** sin incumplimientos A/AA aplicables pendientes para declarar conformidad; recorrido principal usable.
- **Riesgos:** score automático confundido con certificación.
- **Pendientes:** participantes con necesidades de acceso y entorno NVDA. **Responsables:** frontend + QA accesibilidad.

### F13 · Testing

- **Objetivo:** validar calidad integral antes de publicar.
- **Tareas/subtareas:** matriz responsive/cross-browser/in-app, enlaces WA, SEO, red/privacidad, performance, resiliencia, copy y aprobación legal.
- **Dependencias:** F11–12, G4. **Prioridad:** P0 de salida. **Esfuerzo:** 18–32 h.
- **Entregables:** reporte QA, bugs con severidad y checklist G5 preparado.
- **Aceptación:** cero P0/P1; los P2 documentados no habilitan afirmar AA si incumplen; números oficiales revalidados sin llamar.
- **Riesgos:** no contar con teléfonos físicos o usar solo dev server.
- **Pendientes:** dispositivos y quién firma aceptación. **Responsable:** QA + cliente.

### F14 · Deployment

- **Objetivo:** publicar de forma controlada y reversible.
- **Tareas/subtareas:** aprobación G5; DNS/HTTPS, headers/cache, dominio canónico, publicación y smoke test; Search Console/sitemap; comprobar versión anterior/rollback y transferencia de accesos.
- **Dependencias:** F13 sin bloqueantes; trámites y contenido aprobados. **Prioridad:** P0 de lanzamiento. **Esfuerzo:** 5–12 h.
- **Entregables:** sitio publicado, manual breve de operación y registro de lanzamiento.
- **Aceptación:** dominio y rutas correctos, sin noindex residual, enlaces/WA válidos, responsable puede solicitar cambios y recuperar versión anterior.
- **Riesgos:** DNS/renovación, publicar preview incorrecto.
- **Pendientes:** ventana de lanzamiento y encargado del número. **Responsables:** técnico + cliente.

### F15 · Mantenimiento

- **Objetivo:** conservar exactitud, seguridad y utilidad.
- **Tareas/subtareas:** revisión mensual de enlaces/costos/horarios, actualizaciones de dependencias con preview, backups/rollback; revisión trimestral de crisis y privacidad; semestral de contenido/perfiles y regresión de accesibilidad.
- **Dependencias:** F14 y contrato/responsable. **Prioridad:** recurrente; incidencias críticas inmediatas. **Esfuerzo:** 2–4 h/mes orientativas.
- **Entregables:** bitácora de cambios y reportes de revisión.
- **Aceptación:** datos actuales, alertas atendidas según SLA acordado, ningún servicio retirado sigue en sitemap/CTA.
- **Riesgos:** mantenimiento sin dueño, tarjetas o cuentas personales no transferidas.
- **Pendientes:** SLA, costo, responsables y proceso de baja/cambio de profesional. **Responsables:** mantenedor y clínica.

## Backlog inicial por épica

| Épica | Historias priorizadas | Criterio de terminado |
|---|---|---|
| E1 · Datos y confianza | Confirmar nombre; validar CV/cédulas; resolver relación de marca | Fuente, responsable y aprobación por campo |
| E2 · Orientación | Como visitante puedo reconocer oferta y entender proceso | Tareas de UX completables sin ayuda |
| E3 · Profesionales | Puedo comparar ambos perfiles sin datos inventados | Jerarquía equivalente y alcance específico |
| E4 · Contacto | Puedo pedir información sin enviar historia clínica | Enlace correcto; confirmación manual explicada |
| E5 · Acceso y seguridad | Puedo navegar con teclado/zoom y encontrar ayuda urgente | Matriz AA y crisis aprobadas |
| E6 · Publicación | Puedo encontrar datos consistentes en búsqueda y sitio | Metadatos/NAP correctos y sin contenido privado |

Cada ticket futuro debe incluir ID, historia, fuente, subtareas, dependencia, prioridad, horas/rango, owner, aceptación, evidencia de prueba y estado. No crear tickets de funcionalidades excluidas.

## Definition of Ready / Done

**Ready:** datos y diseño necesarios disponibles, aprobación de alcance, dependencias resueltas, aceptación verificable y responsable asignado.  
**Done:** revisado en preview, tests pertinentes pasados, copy aprobado, sin secretos/PII, documentación actualizada y aprobación del responsable; “code complete” no significa publicable.

Orden propuesto de revisión por el cliente: [12](12-CLIENT-QUESTIONNAIRE.md) → [13](13-DECISION-LOG.md) → [04](04-VISUAL-DIRECTION.md) → [03](03-SITEMAP.md) → [09](09-TECHNICAL-ARCHITECTURE.md) → alcance/presupuesto.
