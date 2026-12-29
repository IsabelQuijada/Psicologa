# 13 · Registro de decisiones, supuestos y pendientes

**Versión:** 1.2. **Estado general:** el cliente autorizó implementar el plan. Versión local React + TypeScript y dirección A creada; publicación no autorizada.

## Actualización · Autorización de implementación

La instrucción posterior “implementalo” autoriza ejecutar el plan 19 con Next.js estático, CSS Modules, componentes reutilizables y tokens. Se implementó una versión de revisión sin inventar contenido clínico y sin publicar. Estado, pruebas y bloqueos editoriales/legales: [20](20-IMPLEMENTATION-STATUS.md). Los requisitos de aprobación de esta sección histórica ya están satisfechos para implementar, no para lanzar.

## Actualización · Plan React

La solicitud posterior del cliente confirma React + TypeScript, la opción A y los requisitos de componentes reutilizables, tokens y coherencia visual. Esto sustituye D02 y la recomendación Astro de D10 a continuación, conservadas como historial. El [plan 19](19-REACT-IMPLEMENTATION-PLAN.md) propone Next.js estático y CSS Modules; esos detalles, el alcance final y el inicio de desarrollo siguen pendientes de aprobación. La elección visual no autoriza modificar el logo ni suple los datos clínicos/legales faltantes.

## Regla de control

“Recomendado” no significa “aprobado”. Toda decisión necesita responsable, fecha, justificación, evidencia y alcance. No iniciar implementación hasta aprobación explícita de planificación, dirección visual y arquitectura técnica. El usuario autorizó elaborar la documentación, no publicar el website.

## Requerimientos confirmados por el encargo

| ID | Requerimiento | Fuente |
|---|---|---|
| R01 | Clínica en Guadalajara, Jalisco; español de México | Encargo |
| R02 | Presentar a Jaqueline Diaz y John Smith | Encargo; identidades/credenciales requieren validación documental |
| R03 | WhatsApp +52 33 1150 0912, enlace internacional | Encargo y coincidencia observada en Threads vinculado |
| R04 | Sin cursos/formación para público | Restricción expresa |
| R05 | Conservar logos y archivos existentes | Restricción expresa |
| R06 | Solo investigación, planificación y documentación; no frameworks/dependencias/producción | Restricción expresa |
| R07 | 19 documentos Markdown y README índice | Entregables solicitados |

## Decisiones propuestas

| ID | Tema | Recomendación y motivo | Estado / aprobador / dependencia |
|---|---|---|---|
| D01 | Marca institucional | Resolver marca personal vs clínica antes de header y dominio | Pendiente · cliente/ambos · Q01–06 |
| D02 | Dirección visual | A, calidez, con estructura contenida de B | Recomendada, no aprobada · cliente · D01 |
| D03 | Paleta UI | Mantener marca; añadir verde oscuro y texto oscuro por contraste | Recomendada · cliente · D02 |
| D04 | Tipografías | Lora + Source Sans 3 locales; no identificadas del logo | Recomendada · cliente/diseño · D02 |
| D05 | Navbar/logo pequeño | No reducir logo completo a tamaño ilegible; versión compacta o texto autorizado | Pendiente · titular de marca · D01 |
| D06 | Favicon | Solicitar versión reducida autorizada; no extraer J/cerebro unilateralmente | Pendiente · titular de marca |
| D07 | Navegación | Inicio, Servicios, Equipo, Contacto; fusionar Nosotros y FAQ integrada | Recomendada · cliente · oferta validada |
| D08 | Perfiles | Ambos completos en Equipo como base; páginas individuales si hay material suficiente | Recomendada · ambos · credenciales/nombres |
| D09 | Servicios | Solo aprobados; modalidades como dimensión distinta | Regla editorial propuesta · psicólogos |
| D10 | Stack | Astro estático + TypeScript + CSS nativo | Recomendado · cliente/técnico · presupuesto/mantenimiento |
| D11 | Backend/DB/CMS/auth | No en MVP; añadir solo por necesidad real | Recomendado · cliente/técnico · Q55–56 |
| D12 | Solicitud de cita | WhatsApp con confirmación manual y borrador neutro | Recomendado · administración · operación confirmada |
| D13 | Formulario | No en MVP por minimización de datos y mantenimiento | Recomendado · cliente/legal |
| D14 | Medición | Sin trackers de terceros al lanzar; Search Console agregado | Recomendado · cliente/legal · inventario de datos |
| D15 | Mapa | Enlace externo a ubicación validada, sin iframe automático | Recomendado · cliente · dirección |
| D16 | Fotografía | Personas/espacios propios, sin pacientes ni retratos ficticios | Recomendado · cliente/ambos · permisos |
| D17 | Legal | Revisión de privacidad y clasificación de publicidad individual/clínica | Bloqueante de publicación · asesor competente |
| D18 | Recursos de crisis | 911 y Línea de la Vida con fuentes oficiales; revalidar antes de lanzar | Recomendado · psicólogos · revisión de fuentes |
| D19 | MVP | Cinco páginas editoriales + 404; ampliado condicionado | Recomendado · cliente · presupuesto y contenido |
| D20 | Hosting/dominio | No elegir/contratar hasta confirmar titular, presupuesto y proveedor | Pendiente · cliente/técnico |

## Supuestos de diseño, no hechos sobre usuarios

| ID | Hipótesis | Cómo validar |
|---|---|---|
| H01 | Mobile y entrada desde redes serán importantes | Datos agregados propios y pruebas in-app |
| H02 | Transparencia de costo/proceso reduce incertidumbre | Entrevistas y prueba de wireframe |
| H03 | Dos perfiles equilibrados generan más claridad | Tareas de comparación y feedback |
| H04 | WhatsApp es suficiente para primera versión | Capacidad operativa y necesidad de alternativa |
| H05 | Baja frecuencia de cambios permite prescindir de CMS | Responsable/frecuencia/presupuesto confirmados |
| H06 | Calidez sobria es más adecuada que estética institucional azul | Revisión cliente y prueba de percepción sin inducir respuesta |

## Hallazgos y limitaciones que no deben perderse

- Dos SVG originales; texto en paths, no fuente identificable; logo de Jaqueline, no marca genérica de equipo.
- Gris del logo sobre rosa original ≈4.40:1; no generalizar excepción de marca al texto UI.
- Instagram/Facebook no permitieron revisión directa completa; no se extrajo paleta social ni credenciales.
- Threads vinculado corroboró teléfono y mención presencial/online; confirmar vigencia y alcance.
- Competidores locales principales: Casa Mentalia, CADE y Psicólogos en GDL. Ekanda excluido por ser Guadalajara, España.
- Observación desktop de referencia y estilos; mobile real, teclado completo y CWV no auditados.
- Ley de datos actual identificada en fuente oficial indexada; lectura integral del PDF limitada por timeout.
- SALME/C5 con limitaciones de acceso: 075 no forma parte del bloque recomendado hasta verificarlo plenamente.
- No entrevistas o pruebas con usuarios ejecutadas; perfiles y métricas son propuestas.

## Registro de cambios

| Fecha | Cambio | Alcance / autorización |
|---|---|---|
| 25/12/2026 | Auditoría inicial y redacción de planificación v1.0 | Creación de README y docs; sin modificación de SVG ni implementación |

## Formato para futuras aprobaciones

ID · decisión exacta · alternativas consideradas · motivo · aprobador · fecha · documentos afectados · condiciones · impacto en alcance/costo/plazo · evidencia. Una aprobación de paleta no autoriza rediseñar logo ni construir backend.

## Siguiente revisión

1. Resolver P0 de [12](12-CLIENT-QUESTIONNAIRE.md).
2. Elegir A/B/C y relación de marca.
3. Aprobar sitemap, stack y paquete MVP.
4. Ajustar presupuesto y backlog.
5. Solicitar aprobación expresa antes de diseño final/desarrollo; detener hasta entonces.
