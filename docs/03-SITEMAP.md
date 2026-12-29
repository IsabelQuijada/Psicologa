# 03 · Arquitectura de información y sitemap

**Recomendación pendiente de aprobación.** Para dos profesionales, fusionar Nosotros y Nuestros psicólogos en **Equipo**; FAQ en Inicio/Contacto en lugar de página vacía independiente.

## Sitemap recomendado

```mermaid
flowchart TD
    I["/ · Inicio"] --> S["/servicios/"]
    I --> E["/equipo/ · Clínica y profesionales"]
    I --> C["/contacto/"]
    E --> J["/equipo/jaqueline-diaz/ · Con datos aprobados"]
    E --> H["/equipo/john-smith/ · Nombre por confirmar"]
    S -.-> D["/servicios/slug-confirmado/ · Solo oferta validada"]
    I --> P["/aviso-de-privacidad/"]
    P -.-> K["/politica-de-cookies/ · Si aplica"]
    D --> J
    D --> H
    J --> C
    H --> C
```

Línea discontinua = ruta condicional, no servicio confirmado. Página 404 de utilidad técnica fuera de navegación.

### Navegación

Desktop: Inicio · Servicios · Equipo · Contacto + “Solicitar una cita” a WhatsApp. Mobile: marca aprobada, menú y panel desplegable con los mismos cuatro enlaces; CTA dentro del panel. Sin megamenú ni dropdown de servicios en MVP.

Footer: navegación, datos operativos confirmados, redes identificadas, aviso de privacidad y ayuda en crisis. Cookies solo si existe tratamiento que lo justifique. El enlace de marca vuelve a Inicio.

## Inventario de páginas y criterio de publicación

| Ruta | Objetivo | Contenido mínimo | MVP |
|---|---|---|---|
| `/` | Orientar y reducir incertidumbre | Propuesta, oferta real, equipo, proceso, FAQ, contacto | Must |
| `/servicios/` | Comparar atención disponible | Descripciones, públicos, modalidades y profesionales confirmados | Must |
| `/equipo/` | Presentar clínica y dos personas | Filosofía aprobada, dos fichas, formación/cédulas y servicios | Must |
| `/contacto/` | Resolver logística y acceso | WhatsApp, horarios, ubicación confirmada, políticas y crisis | Must |
| `/aviso-de-privacidad/` | Explicar tratamiento de datos | Texto legal revisado y responsable real | Must |
| `/equipo/jaqueline-diaz/` | Profundidad y búsqueda por nombre | Retrato, presentación, formación/cédula, experiencia, enfoque y servicios | Should, condicionada a expediente aprobado |
| `/equipo/john-smith/` | Igual profundidad y jerarquía | Mismos campos; verificar identidad/nombre público antes de fijar URL | Should, condicionada |
| `/servicios/[slug]/` | Información específica y SEO por intención | Contenido completo de plantilla y profesional responsable | Should, máximo 1–3 iniciales si se justifican |
| `/preguntas-frecuentes/` | Centralizar dudas al crecer | Solo si FAQ supera lo útil en Inicio/Contacto | Could, no crear ahora |
| `/nosotros/` | Historia institucional extensa | Solo si en futuro hay contenido propio sustancial | Won't for now |

**Perfiles individuales sí son recomendables** para compartir desde redes y para SEO por nombre, pero no por el simple hecho de crear páginas. En MVP reducido ambos perfiles completos pueden vivir como secciones con anclas en Equipo; no publicar páginas con “próximamente”. No duplicar biographies extensas en índice y detalle.

## Taxonomía de servicios

No mezclar dimensiones:

- **Formato de atención:** individual, pareja, familiar (posibles, no confirmados).
- **Público:** adultos, adolescentes, infancia (posibles, no confirmados).
- **Modalidad:** presencial/en línea (indicio público para Jaqueline, validar).
- **Enfoque terapéutico:** atributo de profesional/servicio, no asignarlo por inspiración de IJPCC.

No presentar “terapia online” y “terapia individual” como categorías mutuamente excluyentes. En catálogo pequeño bastan etiquetas informativas; no filtros interactivos.

## Modelo editorial reutilizable

### Profesional

Identificador, slug aprobado, nombre completo/público, pronombres si la persona desea, foto/alt, introducción, licenciatura/institución, cédula y fuente de comprobación, formación adicional distinguida entre concluida/en curso, experiencia con fechas verificadas, enfoque explicado, públicos, servicios, modalidades, idiomas confirmados, CTA y fecha de revisión. No almacenar documentación privada de identidad en el sitio.

### Servicio

Nombre/slug, resumen, objetivos razonables, para quién, situaciones orientativas sin autodiagnóstico, alcance/exclusiones, proceso, profesionales relacionados, modalidades, edad/territorio si aplica, costo/duración/políticas aprobadas, FAQ, CTA y revisor clínico.

Estado editorial propuesto: borrador → revisado clínicamente → revisado legalmente cuando corresponda → aprobado → publicable. Un servicio no aprobado no genera ruta, navegación, JSON-LD ni sitemap.

## Enlaces y prevención de páginas innecesarias

Inicio → servicio o Equipo; servicio ↔ profesionales que realmente lo ofrecen; perfil → servicios y WhatsApp contextual; Contacto accesible desde cualquier página. Breadcrumbs en detalles. Evitar enlaces a rutas sin publicar. Una sola versión canónica por página, sin variantes por barrio/keyword.

No crear cursos, formación, certificaciones para alumnos, bolsa de trabajo, blog desatendido, tests ni tienda. Estrategia SEO en [08](08-SEO-STRATEGY.md); wireframes en [06](06-WIREFRAMES.md); alcance en [17](17-MVP-SCOPE.md).
