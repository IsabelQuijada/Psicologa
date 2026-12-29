# 08 · SEO y posicionamiento local

**Fecha:** 25/12/2026. Estrategia inicial, no estudio de volúmenes ni garantía de posiciones.

## Evidencia y alcance

Se observaron resultados públicos y contenido de competidores; no hubo acceso a Keyword Planner, Search Console del cliente, herramientas de demanda, rankings geolocalizados ni datos de tráfico. Las keywords siguientes son **propuestas semánticas**. No asignarles volumen, dificultad, CPC o posición inventados.

## Mapa de intención propuesto

| Grupo | Consultas potenciales | Página objetivo | Condición |
|---|---|---|---|
| Local general | psicólogos en Guadalajara; clínica psicológica en Guadalajara; terapia psicológica en Guadalajara; psicoterapia en Guadalajara | Inicio | Validar nombre, ubicación real y denominación de servicios |
| Marca | [nombre comercial] | Inicio / Contacto | Nombre aprobado |
| Profesional | Jaqueline Diaz psicóloga; variantes con acento | Perfil de Jaqueline o sección Equipo | Nombre completo, formación y consentimiento |
| Profesional | [nombre público confirmado de John] psicólogo | Perfil o Equipo | No optimizar “John Smith” hasta confirmar identidad |
| Servicio | terapia individual en Guadalajara | Detalle del servicio | Solo si se confirma |
| Servicio | terapia de pareja en Guadalajara | Detalle del servicio | Solo si se confirma |
| Servicio | terapia familiar / adolescentes / infantil en Guadalajara | Detalle pertinente | Oferta, edades y profesional responsable confirmados |
| Modalidad | terapia en línea / psicólogo online | Servicio o sección modal | Oferta, territorio y requisitos aprobados |
| Información operativa | cuánto cuesta una consulta psicológica; primera sesión; duración | FAQ de páginas relevantes | Respuestas propias, no páginas de relleno |

No usar keywords de servicios excluidos, psiquiatría inexistente, cursos o “emergencias 24/7”. No crear páginas por colonias sin presencia o contenido real. Distinguir municipio Guadalajara de zona metropolitana; dirección confirmada determina NAP y copy.

## Investigación definitiva pendiente

1. Validar oferta y nombre con clínica.
2. Consultar demanda con segmentación México/Jalisco/Guadalajara, rango de fechas y herramienta documentados.
3. Revisar intención real de resultados sin asumir que todos los “Guadalajara” son México.
4. Asignar una intención principal por página, consolidar sinónimos.
5. Tras lanzamiento revisar impresiones/clics y consultas agregadas a 30/60/90 días, sin perfilar visitantes.

## Metadatos de ejemplo, no finales

`[Marca]`, nombres y servicios se reemplazan únicamente con datos aprobados. Orientación editorial de 45–60 caracteres para title y 140–160 para descripción; Google puede reescribirlos y el ancho depende de caracteres.

| Ruta | Meta title propuesto | Meta description propuesta |
|---|---|---|
| `/` | Psicólogos en Guadalajara · [Marca] | Conoce al equipo y la atención psicológica disponible en Guadalajara. Consulta información sobre el proceso y solicita disponibilidad por WhatsApp. |
| `/servicios/` | Servicios de psicología en Guadalajara · [Marca] | Revisa la atención disponible, quién la ofrece y cómo solicitar una cita. Conoce modalidades y condiciones antes de contactar al equipo. |
| `/equipo/` | Nuestro equipo de psicología · [Marca] | Conoce a Jaqueline Diaz y [nombre aprobado], su formación y forma de trabajo. Revisa sus perfiles y los servicios que ofrece cada profesional. |
| `/equipo/jaqueline-diaz/` | Jaqueline Diaz · Psicóloga en Guadalajara | Conoce la formación y forma de trabajo de Jaqueline Diaz, los servicios disponibles y cómo consultar horarios para una cita en Guadalajara. |
| `/equipo/john-smith/` | [Nombre aprobado] · Psicólogo en Guadalajara | Conoce la formación y forma de trabajo de [nombre aprobado]. Revisa la atención disponible y consulta información para solicitar una cita. |
| `/servicios/terapia-individual/` | Terapia individual en Guadalajara · [Marca] | Información sobre terapia individual, profesionales que la ofrecen y proceso de atención en [Marca]. Consulta modalidades y disponibilidad de citas. |
| `/contacto/` | Contacto y citas en Guadalajara · [Marca] | Consulta cómo solicitar una cita, horarios y ubicación de [Marca] en Guadalajara. WhatsApp +52 33 1150 0912 para información administrativa. |
| `/aviso-de-privacidad/` | Aviso de privacidad · [Marca] | Conoce cómo [responsable real] trata tus datos personales y los medios disponibles para ejercer tus derechos. |

Si “ubicación”, modalidad o servicio no está confirmado, adaptar el texto; no publicar metadata que prometa más de lo visible.

## SEO on-page y técnico

- HTML prerenderizado legible, `lang="es-MX"`; un H1 claro por página, H2 por tema y H3 por tarjeta/subtema.
- Slugs cortos, minúsculas, guiones y sin acentos; elegir trailing slash consistente.
- Canonical absoluta al dominio propio aprobado, autorreferencial en páginas únicas, sin parámetros de campañas.
- Una sola variante HTTPS canónica www/no-www; 301 para alternativas. 404 real, no redirigir todo a Inicio.
- Sitemap XML solo con URLs publicadas, canónicas, indexables y respuesta 200; `lastmod` refleja cambios reales.
- Robots.txt permite assets y páginas públicas; incluir URL de sitemap al tener dominio.
- Staging protegido por acceso cuando sea posible y `noindex`; no confiar en robots.txt para ocultar contenido privado.
- Verificar que producción no herede bloqueo/noindex. No incluir `/docs/`, assets privados, CV/documentos de identidad en despliegue.
- Open Graph: `og:title`, descripción, URL, tipo website/profile según contexto, imagen JPG/PNG 1200×630 y locale `es_MX`; nombre oficial. Previews sociales probadas.
- Imágenes con nombres descriptivos, dimensiones, `srcset`, alt pertinente y compresión; no rellenar alt con keywords.
- Enlaces internos descriptivos, breadcrumbs en detalles; no huérfanos ni rutas vacías.
- Sin necesidad de AMP, búsqueda interna, Indexing API ni soluciones “AI SEO” en MVP.

## Google Business Profile

Revisar si existe perfil, quién es propietario y si hay duplicados **antes de crear nada**. No se creó ni modificó perfil.

1. Confirmar elegibilidad de sede física real, señalización y forma de atención; no registrar oficina virtual ni dirección inventada.
2. Nombre tal como se usa realmente, sin añadir “mejores psicólogos” ni keywords al nombre.
3. NAP consistente: nombre, dirección completa con municipio/CP y teléfono; distinguir horario de atención y respuesta administrativa.
4. Elegir categoría principal exacta disponible y secundarias mínimas, acordes con oferta real.
5. Publicar fotos propias autorizadas, enlace al dominio canónico, servicios confirmados y datos operativos vigentes.
6. Google contempla perfiles de profesionales y organización cuando se cumplen sus requisitos. Evaluar elegibilidad y perfiles existentes de cada persona; no crear tres fichas automáticamente.
7. No solicitar reseñas mediante presión, incentivos, selección de pacientes satisfechos o revelación de condición terapéutica. En salud mental, validar ética y privacidad antes de cualquier programa de reseñas.
8. Respuestas públicas nunca confirman que alguien es paciente ni revelan tratamiento. No importar testimonios a la web por defecto.

Fuente consultada: https://support.google.com/business/answer/3038177?hl=es

## Datos estructurados: especificación, no código generado

| Entidad | Tipo propuesto | Datos necesarios / límite |
|---|---|---|
| Sitio | `WebSite` | Dominio, nombre y `inLanguage`; sin SearchAction si no existe buscador |
| Organización | `Organization` inicialmente; `LocalBusiness` si describe sede real | Nombre, URL, logo y contacto verificados; para elegibilidad local Google requiere nombre y dirección |
| Clínica de salud | Evaluar `MedicalClinic` si corresponde realmente a su naturaleza | No inferir título médico ni especialidad médica a partir de “psicología”; aprobación clínica/legal |
| Profesional | `Person`, en su página o entidad identificada | Nombre, foto, trabajo y credenciales verificadas; no `Physician` para psicólogos |
| Servicio | `Service` con provider y área reales | Solo servicios ofrecidos; precio como Offer únicamente si real y visible |
| Navegación | `BreadcrumbList` | Misma ruta visible |

La URL `https://schema.org/Psychologist` respondió 404 en esta consulta: **no inventar ese tipo**. `MedicalClinic` sí está definido, pero eso no obliga a utilizarlo. No forzar `medicalSpecialty: Psychiatry`, calificaciones o disponibilidad no comprobadas. `sameAs` solo para cuentas vinculadas inequívocamente y autorizadas; no perfil de homónimo.

No marcar reseñas propias como AggregateRating para obtener estrellas. Validar sintaxis con Schema.org Validator y elegibilidad aplicable con Rich Results Test; una validación correcta no garantiza rich results.

**FAQ:** conservar preguntas visibles por su utilidad UX. La consulta del antiguo documento FAQPage redirigió al changelog de Google, que informa retirada de la función de rich results en mayo de 2026 y eliminación de documentación en junio. No priorizar FAQPage ni prometer resultados enriquecidos.

## Confianza editorial en salud

Biografías, cédulas comprobadas, revisores y fecha de revisión para contenido clínico; lenguaje limitado al alcance profesional. Separar información general de consulta/diagnóstico. No publicar artículos generados masivamente ni diagnósticos orientados solo a keywords.

## Medición y mantenimiento

Search Console con propiedad del cliente; inspección de URL y sitemap tras publicar. Revisar indexación y problemas técnicos semanalmente el primer mes, mensualmente después. Comparar tendencias agregadas; no garantía de rankings o plazo fijo de posicionamiento.

## Fuentes técnicas consultadas

- https://developers.google.com/search/docs/appearance/structured-data/local-business
- https://schema.org/MedicalClinic
- https://schema.org/Psychologist · consulta 404, limitación registrada.
- https://developers.google.com/search/docs/appearance/structured-data/faqpage · redirección al registro de actualizaciones.
- https://developers.google.com/search/updates
- https://web.dev/articles/vitals

Sitemap editorial: [03](03-SITEMAP.md). Datos pendientes: [12](12-CLIENT-QUESTIONNAIRE.md). Privacidad y QA: [11](11-ACCESSIBILITY-AND-QA.md).
