# 05 · Design System propuesto

**Referencia:** opción A de [04](04-VISUAL-DIRECTION.md). Especificación para desarrollo posterior, no librería implementada.

## Tokens

### Color

| Token | Valor | Regla |
|---|---|---|
| brand.original | `#777574` | Solo marca; no redefinir fills del SVG |
| background | `#FFF9F9` | Base |
| surface | `#FFFFFF` | Cards y overlays |
| primary | `#42645A` | CTA sólido / enlaces |
| primary.hover | `#345047` | Hover y pressed con feedback adicional |
| secondary | `#E7EEE8` | Bloques suaves |
| accent | `#9A5043` | Acento puntual |
| text | `#303432` | Texto principal |
| text.secondary | `#555B57` | Texto secundario, validar cada fondo |
| border.decorative | `#E3DFDF` | No delimitar por sí solo inputs funcionales |
| border.control | `#737A76` | Límite de control sobre fondo claro, verificar 3:1 |
| focus | `#275B82` | Anillo de 3 px y separación clara de 3 px |
| semantic.info | `#275B82` / `#EDF4F8` | Texto / fondo |
| semantic.success | `#2D654B` / `#EDF5EF` | Solo éxito real |
| semantic.warning | `#765417` / `#FFF4DC` | No crear urgencia comercial |
| semantic.error | `#9C3030` / `#FCEEEE` | Error con texto e icono, no solo color |
| disabled | `#E8E9E7` / `#626761` | Fondo / texto; no usar para enlaces disponibles |

Pares de referencia medidos en [04](04-VISUAL-DIRECTION.md). No usar opacidad global para crear estados: puede bajar contraste. Focus oscuro en superficies claras; sobre fondo oscuro usar separación blanca + anillo azul con contraste evaluado. No añadir modo oscuro sin identidad inversa y pruebas.

### Tipografía

| Token | Mobile | Desktop | Peso / line-height |
|---|---|---|---|
| font.heading | Lora, Georgia, serif | Igual | 500/600 |
| font.body | Source Sans 3, system-ui, sans-serif | Igual | 400/600 |
| display / H1 | 36 px | 56 px máximo | 500 / 1.15 |
| H2 | 28 px | 40 px | 500 / 1.2 |
| H3 | 22 px | 26 px | 600 / 1.3 |
| body | 18 px | 18 px | 400 / 1.6 |
| small | 16 px | 16 px | 400 / 1.5 |
| label / button | 16–18 px | 16–18 px | 600 / 1.4 |

Convertir a rem; interpolación fluida con límites en fase de desarrollo. No alturas fijas de texto, párrafos justificados ni mayúsculas largas. Medida de lectura 60–70ch y H1 18–24ch. Español completo, acentos y signos invertidos; fuentes locales WOFF2, `font-display: swap`, fallback ajustado.

### Layout y movimiento

| Familia | Tokens propuestos |
|---|---|
| Spacing | 4, 8, 12, 16, 24, 32, 48, 56, 64, 88, 104 px |
| Padding horizontal | 20 px mobile, 32 px tablet, 40 px desktop; mínimo 16 a 320 px |
| Sección | 56 px mobile, 72 tablet, 88 desktop; compacta 40/56 |
| Radio | Control 8 px; card 12 px; foto 16 px; pill 999 px solo etiquetas cortas |
| Sombra | Overlay `0 8px 24px rgba(48,52,50,.12)`; card normalmente sin sombra |
| Breakpoints | Base <640; sm 640; md 768; lg 1024; xl 1280 px; dependen de contenido, no de dispositivo |
| Grid | 4 / 8 / 12 columnas; gap 16 / 24 / 32 px; contenedor máx. 1200 px |
| Motion | Fast 120 ms, normal 180 ms, máximo 240 ms; ease-out |
| Reduced motion | Sin desplazamiento/scroll suave/transiciones decorativas; nada depende de animación |
| Capas | Base 0; header 10; flotante 20; panel/overlay 30; diálogo 40; evitar z-index arbitrarios |

Sin librería de animación. Sin transiciones de layout que desplacen lectura.

## Contrato común de componentes

HTML semántico primero; anchors navegan, buttons ejecutan acciones. Texto visible coincide con nombre accesible. Área táctil objetivo **44–48 px**; WCAG 2.2 AA exige 24×24 px o excepciones/espaciado aplicables, no confundir con la meta más generosa del proyecto. Ningún foco queda tapado.

Estados de controles aplicables: default, hover, focus-visible, active/pressed; disabled solo en botones cuando existe motivo y explicación. Enlaces externos siguen funcionando sin JavaScript. No “loading” ficticio al abrir WhatsApp.

## Catálogo de componentes

| Componente | Propósito y anatomía | Variantes / estados | Responsive | Accesibilidad y reglas |
|---|---|---|---|---|
| Navbar | Marca enlazada, lista de cuatro destinos, CTA | Desktop / mobile; enlace actual, foco | Menú colapsado según espacio, no por ocultar contenido | `nav` nombrado, `aria-current`; skip link previo; logo no forzado a cabecera pequeña |
| Mobile navigation | Toggle, panel y enlaces, CTA | Cerrado / abierto; Escape cierra | Panel en flujo preferido, no modal innecesario | Button con `aria-expanded`/`aria-controls`; contenido cerrado no enfocable; foco vuelve al toggle si se cierra con Escape |
| Hero | Eyebrow opcional, H1, párrafo, CTA y foto | Con foto / solo texto | Texto antes de foto; dos columnas desde lg | Un H1, no carrusel, foto no contiene texto esencial; LCP sin lazy |
| Primary button-link | Acción principal de navegación | Sólido; default/hover/focus/active | Ancho completo solo donde ayuda en mobile | Anchor para WhatsApp; nombre “Solicitar una cita”; no estado disabled en anchor |
| Secondary button-link | Acción alternativa | Outline / suave; mismos estados | Apilado bajo primario en mobile | Solo uno junto al principal; contraste de borde y texto |
| Text link | Navegación contextual | Inline subrayado / enlace de card | Ajusta en líneas, no truncar significado | Propósito claro fuera de contexto: “Ver perfil de Jaqueline”, no solo “Más” |
| Service card | Explorar oferta: título, resumen, etiquetas, enlace | Simple / con imagen opcional | 1 columna mobile, 2 tablet, hasta 3 desktop | Título H3 bajo H2; un enlace principal; no card con enlaces anidados |
| Psychologist card | Foto, nombre, introducción, credencial breve, enlace | Índice / compacto | 1 / 2 / 2 columnas, misma jerarquía para ambos | No distintivos “mejor” o disponibilidad no comprobada; alt y nombre no redundantes |
| Section heading | H2/H3, descripción y acción opcional | Izquierda / centrado breve | Evitar títulos que salgan de pantalla | Nivel por estructura, no tamaño; sin H vacíos |
| Image | Foto, ratio, alt, pie opcional | Retrato 4:5, espacio 3:2, decorativa | `srcset`/`sizes`, recorte aprobado | Width/height, alt contextual; `alt=""` para decoración; no crop de rostro |
| Breadcrumbs | Camino en detalles | Dos/tres niveles; actual sin enlace | Wrap permitido | `nav` con etiqueta “Ruta de navegación”, lista ordenada, separadores decorativos |
| FAQ accordion | Pregunta + indicador + respuesta | Cerrado/abierto; varios abiertos | Una columna en todo viewport | Preferir `details/summary`; teclado nativo; no poner CTA dentro de summary; contenido disponible sin JS |
| Formulario (futuro) | Labels, campos mínimos, ayuda, aviso, submit | Vacío, válido, error, envío, éxito real | Una columna; teclado apropiado | Labels persistentes, autocomplete, errores asociados, resumen de errores, `aria-live` prudente; sin datos clínicos ni CAPTCHA visual obligatorio |
| Alerta informativa | Icono opcional, título corto, texto, enlace | Info / warning / error / success | Texto completo sin truncar | No `role=alert` en información estática; no rojo para todo; recurso de crisis no popup |
| CTA banner | Título, explicación y acción | Claro / verde oscuro | Apilar; alineación izquierda | Fondo/texto contrastado, sin falsa urgencia, una acción principal |
| Footer | Identidad, navegación, datos, legal, crisis | Claro preferido / oscuro condicionado | Bloques apilados, 2–4 columnas desktop | `footer`, enlaces descriptivos, fechas reales; no dirección inventada |
| Social links | Icono y nombre de red | Texto + icono / compacto | Targets separados | Nombre accesible; sin feed embebido; distinguir cuenta de Jaqueline de cuenta institucional |
| WhatsApp flotante | Enlace directo con icono y etiqueta | Compacto / etiqueta expandida por foco si no tapa contenido | 48–56 px, safe area y margen reservado | No pulso, no chat automático; nombre “Consultar por WhatsApp”; nunca único contacto |

### Decisiones de interacción

- Navbar no sticky por defecto en mobile; si se valida sticky, probar foco, zoom y anclas con offset.
- Panel mobile en flujo evita focus trap. Si posteriormente se hace modal, aplicar gestión de foco, fondo inert y cierre accesible; no mezclar ambos patrones.
- Cards no se elevan/desplazan al hover; subrayado de enlace y borde bastan.
- FAQ debe soportar abrir varias preguntas y copiar respuestas.
- Copy-to-clipboard opcional: solo tras acción, con feedback accesible; el número sigue disponible como texto.
- Formulario futuro no forma parte del MVP ni justifica backend en esta fase.

## Gobernanza

Antes de desarrollar: aprobar tokens y 8 componentes representativos en mobile/desktop, incluyendo estados y contenido largo. Mantener nombres semánticos; revisar nuevas variantes antes de añadirlas. Pruebas y criterios de aceptación: [11](11-ACCESSIBILITY-AND-QA.md).
