# 06 · Wireframes de baja fidelidad

**Estado:** documentación visual en ASCII; no mockups finales. Mobile First. Todos los nombres de servicios son placeholders internos hasta validación.

## Leyenda y patrones comunes

`[WA]` = enlace a WhatsApp, solicitud no confirmación. `[→]` = enlace interno. `[IMG]` = fotografía propia pendiente. `FAQ +` = accordion. “Profesional A/B” se reemplaza por información aprobada, no se publica así.

| Viewport de diseño | Grid | Cabecera | Orden |
|---|---|---|---|
| Mobile 390 px, verificar mínimo 320 | 4 col, 20 px margen | Marca aprobada + Menú | Una columna; texto y CTA antes de imagen |
| Tablet 768 px | 8 col, 32 px margen | Menú si navegación no cabe | Cards en 2 columnas; hero apilado si texto largo |
| Desktop 1440 px | 12 col, máx. 1200 | Marca + 4 enlaces + WA | Hero 7/5 col; lectura no mayor a 70ch |

Todas las páginas: skip link → header → main → footer; flotante WA no tapa contenido. No slider ni scroll horizontal de cards.

## 1 · Inicio

### Mobile

```text
┌──────────────────────────────┐
│ Marca aprobada        Menú   │
├──────────────────────────────┤
│ Psicología · Guadalajara     │
│ H1: Un espacio para hablar…  │
│ Párrafo breve                │
│ [Solicitar una cita · WA]    │
│ [Conocer al equipo →]        │
│ [IMG equipo/consultorio]     │
├──────────────────────────────┤
│ H2: La clínica               │
│ Presentación breve           │
│ H2: Servicios                │
│ [Servicio validado →]        │
│ [Servicio validado →]        │
│ H2: Qué se puede trabajar    │
│ 3 objetivos, sin promesas    │
│ H2: Conoce al equipo         │
│ [Foto + Jaqueline + perfil →]│
│ [Foto + John + perfil →]     │
│ H2: Cómo empezar             │
│ 1 Contactar 2 Acordar 3 Cita  │
│ FAQ + + + +                  │
│ Ubicación/modalidad y costo* │
│ CTA final [WA]               │
│ Footer + legal + crisis      │
└──────────────────────────────┘
```

`*` Solo datos confirmados; no esconder información operativa hasta el contacto si ya existe.

### Tablet

```text
[Marca                           Menú]
[H1 + párrafo + WA + equipo →          ]
[IMG horizontal                       ]
[Presentación                         ]
[Servicio 1 →        ][Servicio 2 →    ]
[Objetivos en dos columnas             ]
[Jaqueline →         ][John →          ]
[Paso 1              ][Paso 2] [Paso 3* ]
[FAQ en columna legible                ]
[Datos prácticos      ][CTA WA         ]
[Footer en dos columnas                ]
```

Paso 3 a ancho completo si no caben tres bloques. Sin forzar tres columnas a 768 px.

### Desktop

```text
[Marca | Inicio Servicios Equipo Contacto | WA]
[H1 + texto + WA + equipo → ][IMG equipo       ]
[Presentación breve: identidad y forma de trato]
[Servicio 1 → ][Servicio 2 → ][Servicio 3 →    ]
[Objetivo 1   ][Objetivo 2   ][Objetivo 3      ]
[Foto + Jaqueline →         ][Foto + John →   ]
[Paso 1          ][Paso 2          ][Paso 3   ]
[Introducción FAQ ][Accordion de preguntas    ]
[Datos prácticos  ][CTA final WA              ]
[Marca | Navegación | Contacto | Legal/crisis  ]
```

### Intención de cada sección

| Orden | Objetivo | Contenido necesario | Componentes / CTA |
|---:|---|---|---|
| 1 Hero | Confirmar lugar, propósito y acción | H1, ubicación general, resumen y foto | Hero, primary/secondary |
| 2 Clínica | Dar contexto humano sin historia inventada | 60–100 palabras aprobadas | Section heading, párrafo |
| 3 Servicios | Elegir información sin diagnóstico | Oferta validada, público, modalidad | Service cards → catálogo/detalle |
| 4 Objetivos | Mostrar posibilidades realistas | 3 objetivos condicionales revisados | Lista, no métricas |
| 5 Equipo | Saber quién atiende | Dos retratos, resumen y credenciales | Psychologist cards → perfil o ancla |
| 6 Proceso | Reducir incertidumbre | Contacto, condiciones, confirmación | Lista numerada, WA contextual |
| 7 FAQ | Resolver barreras | Primera sesión, costos, duración, privacidad | Accordion |
| 8 Datos/CTA | Facilitar decisión informada | Dirección/horarios/costo aprobados | Banner WA y Contacto |
| 9 Footer | Navegación, legal y ayuda | Información verificada | Footer, crisis |

## 2 · Equipo, incluyendo Nosotros

### Mobile / Tablet / Desktop

```text
MOBILE                     TABLET
[Marca / Menú]             [Marca / Menú]
[H1 Equipo]                [H1 + presentación]
[Filosofía breve]          [Filosofía / valores]
[Historia si existe]      [IMG del equipo]
[IMG equipo]              [Jaqueline →][John →]
[Jaqueline →]             [Forma de trabajo]
[John →]                  [WA + footer]
[Forma de trabajo]
[WA / footer]

DESKTOP
[Header]
[H1 + filosofía         ][IMG equipo]
[Historia real y valores, sin misión de relleno]
[Foto/ficha Jaqueline → ][Foto/ficha John →]
[Enfoque o enfoques confirmados, diferencias]
[Cómo elegir / consulta administrativa WA]
[Footer]
```

Objetivos: presentar a ambas personas y la clínica sin páginas redundantes. Contenido: historia, filosofía, misión si existe, valores con prácticas observables, formación resumida, vínculos a servicios. Si no hay páginas de perfil en MVP, sustituir cards por dos perfiles completos con anclas, manteniendo el mismo orden y accesibilidad.

## 3 · Perfil profesional reutilizable

Aplicar **idéntica estructura** a Jaqueline y John; nombre y slug solo después de validación.

```text
MOBILE                    TABLET
[Header]                  [Header / breadcrumb]
[Inicio > Equipo > Nombre][H1 + intro       ]
[H1 Nombre]               [IMG][Datos clave]
[Presentación]            [Formación       ]
[IMG retrato 4:5]         [Enfoque/servicios]
[Formación y cédula]      [Modalidades/FAQ  ]
[Experiencia con fechas]  [WA / footer     ]
[Enfoque explicado]
[Servicios →]
[Modalidades/públicos]
[FAQ perfil]
[WA con nombre / footer]

DESKTOP
[Header / breadcrumb]
[H1 + intro + datos     ][IMG retrato 4:5]
[Formación y cédula     ][Modalidad/públicos]
[Experiencia y enfoque  ][WA con nombre   ]
[Servicios relacionados, solo los que ofrece]
[FAQ / otro profesional → / Footer]
```

Jerarquía: nombre y presentación → respaldo verificable → cómo trabaja → para quién/modalidad → siguiente paso. No listado interminable de cursos sin relevancia; distinguir formación concluida y en curso. Sidebar desktop no fija si puede tapar el footer o resultar problemática al zoom.

## 4 · Catálogo de servicios

```text
MOBILE                     TABLET
[Header]                   [Header]
[H1 Servicios]             [H1 + introducción]
[Resumen de oferta]        [Servicio 1][Servicio 2]
[Servicio 1 →]             [Servicio 3][Servicio 4]
[Servicio 2 →]             [Modalidades]
[Servicio 3 →]             [Elegir profesional →]
[Modalidades confirmadas]  [WA + footer]
[¿No sabes cuál elegir?]
[Equipo →] [WA]            DESKTOP
[Footer]                   [Header / H1 / resumen]
                           [Servicio 1][2][3]
                           [Presencial][Online]*
                           [Proceso + Equipo → + WA]
                           [Footer]
```

`*` Bloques de modalidad, no servicios adicionales ficticios. El número de cards depende de oferta aprobada; si hay solo un servicio, desarrollar ese contenido, no rellenar con categorías.

## 5 · Detalle de servicio condicional

```text
MOBILE                    TABLET
[Header / breadcrumb]     [Header / breadcrumb]
[H1 Servicio]             [H1 + resumen]
[Resumen y para quién]    [Para quién][Cómo funciona]
[WA + Equipo →]           [Objetivos / límites]
[Objetivos posibles]      [Profesional A][B]*
[Situaciones orientativas][Costo/modalidad/FAQ]
[Proceso y límites]       [WA / footer]
[Profesionales →]*
[Modalidad/costo/duración]
[FAQ]
[WA + Contacto → / footer]

DESKTOP
[Header / breadcrumb]
[H1 + resumen + WA         ][Foto propia opcional]
[Para quién / situaciones  ][Datos prácticos     ]
[Objetivos y proceso, sin promesas               ]
[Profesional que atiende → ][Otro, solo si aplica]
[FAQ                       ][Contacto → + WA    ]
[Footer]
```

`*` Mostrar solo profesionales habilitados para ese servicio. Objetivo de cada bloque: identificar pertinencia sin diagnosticar, entender proceso, verificar quién atiende y resolver logística. Si no hay imagen útil, omitirla; no usar stock para completar layout.

## 6 · Contacto y FAQ operativa

```text
MOBILE                     TABLET
[Header]                   [Header / H1]
[H1 Contacto]              [WA y número][Horarios]
[WA y número visible]     [Dirección y accesos]
[Horario de respuesta]     [Foto / mapa enlazado]
[Dirección y cómo llegar]  [FAQ operativa]
[IMG fachada]              [Crisis / legal]
[Enlace mapa, no iframe]   [Footer]
[Costos/pagos/políticas]
[FAQ operativa]            DESKTOP
[Ayuda inmediata]          [Header / H1]
[Privacidad / Footer]      [WA/número/horario][Dirección/fachada]
                           [Costo/políticas ][Cómo llegar]
                           [FAQ operativa  ][Ayuda inmediata]
                           [Privacidad / Footer]
```

Sin formulario en MVP. Dirección, mapa y accesibilidad física solo cuando estén comprobados. Crisis visible sin necesidad de abrir WhatsApp. Si la clínica aún no confirma dirección, no mostrar pin genérico ni mapa del centro de Guadalajara.

## 7 · Legal y 404

```text
MOBILE                 TABLET                    DESKTOP
[Header]               [Header]                  [Header]
[H1]                   [H1 / fecha]              [H1 / fecha]
[Fecha de revisión]    [Índice de secciones]     [Índice][Texto 70ch]
[Índice de secciones]  [Texto a 65ch]            [Contacto ARCO*]
[Texto por H2]         [Contacto ARCO*]          [Footer]
[Contacto ARCO*]       [Footer]
[Footer]
```

`*` Solo aviso de privacidad, con canal real revisado legalmente. Cookies reutiliza plantilla si aplica. No publicar texto legal de ejemplo. 404: título claro, “No encontramos esta página”, enlaces a Inicio/Servicios/Contacto, sin CTA insistente ni redirección automática.

## Estados y navegación que deben prototiparse

Menú cerrado/abierto; FAQ cerrada/abierta; enlace activo; foco y hover; imágenes ausentes (layout limpio, no retrato ficticio); texto largo; servicio con un solo profesional; ausencia de mapa; salida/retorno de WhatsApp. No existe “cita agendada” en web.

**Validación siguiente:** revisión de orden con psicólogos y prueba de cinco tareas de [02](02-UX-RESEARCH.md). El contenido no debe quedar subordinado al dibujo.
