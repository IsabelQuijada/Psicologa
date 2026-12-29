# difEstilos · Catálogo de paletas

Registro de las paletas utilizadas en el website, con nombres para recuperarlas fácilmente.

**Paleta actual: Luminosa** · identificador `luminosa`  
Actualizado: 29 de diciembre de 2026.

Este documento es una referencia de diseño, no un selector de temas. No cambia la apariencia por sí solo: la fuente activa sigue siendo `src/design/tokens.ts`. Los nombres de las paletas históricas se asignan aquí para identificarlas; no significan aprobación del cliente.

## Índice rápido

| Nombre | Identificador | Combinación | Estado |
|---|---|---|---|
| [Luminosa](#1-luminosa--actual) | `luminosa` | Coral vivo + lavanda + blanco cálido | Implementada actualmente |
| [Frambuesa cálida](#2-frambuesa-cálida) | `frambuesa-calida` | Crema + durazno + frambuesa | Histórica; percibida como apagada |
| [Petróleo y arena](#3-petróleo-y-arena) | `petroleo-arena` | Petróleo + arena + durazno + salvia | **Rechazada explícitamente; no reactivar sin autorización nueva** |
| [Salmón editorial](#4-salmón-editorial) | `salmon-editorial` | Rosa claro + salmón + coral profundo | Histórica; mejoró la anterior, pero no convenció |
| [Jade vital](#5-jade-vital) | `jade-vital` | Jade + menta + durazno + amarillo | Histórica; sustituida |
| [Calidez natural](#6-calidez-natural) | `calidez-natural` | Verde apagado + salvia + rosa casi blanco | Inicial; percibida como apagada |

Las alternativas B y C de la investigación inicial no se implementaron; no se presentan aquí como paletas usadas. Se conservan en [04 · Dirección visual](04-VISUAL-DIRECTION.md).

---

## 1. Luminosa · Actual

**Intención:** una experiencia más viva, acogedora y clara. Superficies suaves con acentos intensos, sin convertir toda la interfaz en pastel.

### Colores y aplicación

| Función | Color | Aplicación |
|---|---|---|
| Fondo principal | `#FFFCF8` | Blanco cálido del sitio |
| Superficie | `#FFFFFF` | Cards |
| Lavanda luminosa | `#EAE2FF` | Secciones alternas, hero, iniciales y CTA editorial |
| Coral intenso | `#C44336` | Botón principal con texto blanco |
| Coral hover | `#A8352B` | Interacción del botón principal |
| Coral de enlace | `#B43A30` | Enlaces, botón secundario y acentos de texto |
| Coral luminoso | `#FF866B` | Círculo decorativo del hero |
| Amarillo mantequilla | `#FFE6A3` | Trazo decorativo puntual del hero |
| Ciruela oscura | `#352B3D` | Títulos y texto principal |
| Gris ciruela | `#655B6D` | Descripciones y lectura secundaria |
| Borde decorativo | `#DED5E8` | Separadores y cards |
| Borde funcional | `#85728F` | Límites de controles |
| Foco | `#643F83` | Contorno de foco visible |
| Lavanda del footer | `#F3EDFF` | Cierre visual del sitio |
| Ayuda en footer | `#FFFCF8` | Franja de recursos de emergencia |

**Importante:** el coral del botón y el de los enlaces son distintos a propósito. `#C44336` funciona con texto blanco en botones, pero no alcanza 4.5:1 como texto pequeño sobre `#EAE2FF`. Para ese caso se usa `#B43A30`.

### Snapshot completo de tokens de color

Bloque de referencia para restaurar **solo las entradas de color** dentro de `tokens` en `src/design/tokens.ts`. Mantener el resto de los tokens de tipografía, espaciado y medidas.

```ts
// Paleta: luminosa
"color-background-page": "#fffcf8",
"color-background-surface": "#ffffff",
"color-background-subtle": "#eae2ff",
"color-background-editorial": "#eae2ff",
"color-text-primary": "#352b3d",
"color-text-secondary": "#655b6d",
"color-primary": "#c44336",
"color-primary-hover": "#a8352b",
"color-link": "#b43a30",
"color-on-primary": "#ffffff",
"color-accent": "#b43a30",
"color-decoration-coral": "#ff866b",
"color-decoration-lavender": "#eae2ff",
"color-decoration-butter": "#ffe6a3",
"color-border": "#ded5e8",
"color-control-border": "#85728f",
"color-focus": "#643f83",
"color-navigation": "var(--color-text-secondary)",
"color-eyebrow": "var(--color-text-secondary)",
"color-art-background": "var(--color-background-editorial)",
"color-art-circle": "var(--color-decoration-coral)",
"color-art-line": "var(--color-decoration-butter)",
"color-art-caption": "var(--color-text-primary)",
"color-portrait-background": "var(--color-decoration-lavender)",
"color-cta-background": "var(--color-background-editorial)",
"color-footer-background": "#f3edff",
"color-footer-support": "var(--color-background-page)",
```

### Reglas para mantener su carácter

- Conservar el blanco cálido como base; no cubrir todas las páginas de lavanda.
- Reservar el coral intenso principalmente para acciones; no teñir todos los títulos.
- Usar el coral luminoso y el amarillo como decoración, no como texto pequeño ni fondos de botones con texto blanco.
- Mantener el texto oscuro sobre las superficies claras.
- Conservar el footer lavanda suave con redes discretas y una sola acción principal de contacto.
- No añadir azul petróleo.

**Estilo de componentes vigente:** botones redondeados tipo píldora, sin flechas; CTA “Hablemos por WhatsApp”; Lora en títulos y Source Sans 3 en lectura. Estos rasgos son independientes de la paleta.

Referencias: [25 · Coral y lavanda](25-CORAL-LAVENDER-PALETTE.md) y [26 · Footer](26-FOOTER-UX-REFINEMENT.md).

---

## 2. Frambuesa cálida

**Identificador:** `frambuesa-calida`  
**Intención original:** cercanía mediante crema, durazno y pétalo, con acciones frambuesa.

| Función | Color |
|---|---|
| Fondo principal | `#FFFDF9` |
| Cards | `#FFFFFF` |
| Secciones suaves | `#FFF3EB` |
| Superficie editorial / hero / CTA | `#FDE7DF` |
| Primario y enlaces de aquella versión | `#9D3F61` |
| Hover | `#82314E` |
| Texto principal | `#44363C` |
| Texto secundario | `#685760` |
| Acento de texto | `#96503D` |
| Decoración albaricoque | `#F7BEA6` |
| Pétalo / fondo de iniciales | `#F5E1E9` |
| Trazo del hero | `#C66D72` |
| Borde decorativo | `#EDDFDF` |
| Borde funcional | `#916C7C` |
| Foco | `#873953` |
| Fondo del footer | `#FFF6F0` |

**Valoración:** el cliente percibió la paleta como “muerta”. Se conserva para comparar, no como recomendación actual.

**Para reutilizar:** no aumentar la cantidad de fondos durazno esperando resolver la falta de vitalidad. Revisar la distribución de saturación y el contraste entre secciones.

Referencia: [24 · Cálida y acogedora](24-WARM-WELCOMING-PALETTE.md).

---

## 3. Petróleo y arena

**Identificador:** `petroleo-arena`  
**Estado: rechazado explícitamente para este website.** Conservar solo como historial. No reintroducirlo por considerarlo más “profesional”.

| Función | Color |
|---|---|
| Fondo principal | `#FFFDF9` |
| Cards | `#FFFFFF` |
| Secciones suaves | `#EDF4F2` |
| Superficie editorial / hero / CTA | `#F6EEE7` |
| Primario y enlaces de aquella versión | `#235B66` |
| Hover | `#194650` |
| Texto principal | `#293B40` |
| Texto secundario | `#526167` |
| Acento editorial | `#93533E` |
| Durazno decorativo | `#EFBAA4` |
| Salvia / fondo de iniciales | `#D2E2DA` |
| Trazo del hero | `#A66C55` |
| Borde decorativo | `#E0E5E1` |
| Borde funcional | `#657B80` |
| Foco | `#245FA3` |
| Fondo del footer | `#F8F5F0` |

**Intención de aquella revisión:** separar acciones frías de superficies cálidas. No coincidió con la preferencia del cliente.

Referencia histórica: [23 · Profesionalidad con calidez](23-COLOR-ROLES-PROFESSIONAL-WARMTH.md).

---

## 4. Salmón editorial

**Identificador:** `salmon-editorial`  
**Intención original:** adaptar una familia de rosas y salmones observada en la referencia indicada por el cliente, sin reutilizar sus assets.

| Función | Color |
|---|---|
| Fondo principal | `#FFFAF8` |
| Cards | `#FFFFFF` |
| Secciones suaves | `#F6E7E4` |
| Superficie editorial | `#F0D7D2` |
| Primario final, enlaces y acento | `#993E2E` |
| Hover | `#883827` |
| Texto principal | `#3D302D` |
| Texto secundario | `#65534E` |
| Salmón decorativo | `#EC967A` |
| Rosa / fondo de iniciales | `#EAC7C0` |
| Borde decorativo | `#EAD7D0` |
| Borde funcional | `#936F64` |
| Foco | `#79514C` |

**Valoración:** “se ve mejor pero no me convence”. El terracota se repetía en demasiados elementos y debilitaba la jerarquía.

**Para reutilizar:** reservar el coral profundo para funciones concretas; evitar que navegación, títulos, botones e ilustración tengan el mismo protagonismo cromático. El primario preliminar `#A34634` se corrigió a `#993E2E` por contraste; usar el valor final.

Referencia: [22 · Inspiración cromática](22-ALICE-ABADI-COLOR-REFERENCE.md).

---

## 5. Jade vital

**Identificador:** `jade-vital`  
**Intención original:** dar más vitalidad a la primera versión mediante jade, menta y detalles cálidos.

| Función | Color |
|---|---|
| Fondo principal | `#FFFDF7` |
| Cards | `#FFFFFF` |
| Secciones menta | `#DCF5E8` |
| Superficie editorial durazno | `#FFE4D2` |
| Primario y enlaces de aquella versión | `#08745E` |
| Hover | `#055C4B` |
| Texto principal | `#243E36` |
| Texto secundario | `#4C6258` |
| Acento de texto | `#B63F35` |
| Coral decorativo | `#E57053` |
| Amarillo decorativo | `#FFCA70` |
| Borde decorativo | `#D9E7DC` |
| Borde funcional | `#587467` |
| Foco | `#175FA3` |

**Estado:** sustituida por la exploración salmón. No es la dirección vigente.

**Para reutilizar:** coral y amarillo claros son decorativos; el jade oscuro asume las acciones. No confundir esta versión con el azul petróleo.

Referencia: [21 · Más luz y vitalidad](21-PALETTE-REFINEMENT.md).

---

## 6. Calidez natural

**Identificador:** `calidez-natural`  
**Intención original:** continuidad con el fondo cálido del logo y una apariencia tranquila mediante verde apagado y salvia.

| Función | Color |
|---|---|
| Fondo principal | `#FFF9F9` |
| Cards | `#FFFFFF` |
| Secciones salvia | `#E7EEE8` |
| Superficie editorial beige | `#F4EDE7` |
| Primario y enlaces de aquella versión | `#42645A` |
| Hover | `#345047` |
| Texto principal | `#303432` |
| Texto secundario documentado en el sistema inicial | `#555B57` |
| Acento terracota | `#9A5043` |
| Borde decorativo | `#E3DFDF` |
| Borde funcional documentado en el sistema inicial | `#737A76` |
| Foco documentado en el sistema inicial | `#275B82` |

**Valoración:** la primera versión se percibió apagada y triste.

**Alcance del registro:** los valores principales corresponden a la dirección inicial y su primera revisión. Los valores identificados como “documentados en el sistema inicial” son especificaciones históricas, no una copia completa del archivo de tokens de aquella implementación.

Referencias: [04 · Dirección visual](04-VISUAL-DIRECTION.md), [05 · Design System](05-DESIGN-SYSTEM.md) y comparación de [21](21-PALETTE-REFINEMENT.md).

---

## Cómo recuperar una paleta

Ejemplos de instrucciones para una futura revisión:

> “Aplica la paleta **Luminosa** de `docs/difEstilos.md`, conservando estructura, textos y logotipos.”

> “Prepara una variante de **Salmón editorial**, sin cambiar todavía la paleta activa.”

1. Identificar la paleta por nombre o identificador y comprobar su estado. **Petróleo y arena requiere una autorización nueva que revoque el rechazo anterior.**
2. Modificar solo los colores en `src/design/tokens.ts`, no los CSS generados.
3. Mantener los nombres semánticos que consumen los componentes actuales. Los nombres decorativos históricos no deben copiarse a ciegas: asignar cada valor a su función vigente.
4. Completar los roles que no existían en versiones anteriores: `color-link`, colores del footer y sus alias de componente. Las tablas históricas son registros cromáticos, **no presets intercambiables ni snapshots completos**.
5. Resolver los alias del hero, iniciales, CTA y footer. No dejar referencias a tokens eliminados.
6. Separar color de botón y color de enlace si el contraste lo requiere, como en Luminosa. Usar blanco sobre primarios oscuros solo tras verificarlo.
7. Actualizar la descripción accesible de la ilustración si cambian sus colores.
8. Ejecutar:

   ```bash
   npm run build
   npm test
   npm run check:styles
   npm run test:e2e
   ```

   Las pruebas de navegador requieren el sitio servido en el puerto 3000 con el build actualizado.

9. Revisar visualmente móvil y escritorio, hover, teclado y foco. Las pruebas automáticas no certifican por sí solas el cumplimiento WCAG.
10. Registrar la nueva versión aquí y actualizar el nombre de la paleta actual en el README. Un cambio visual no autoriza publicación.

### Reglas compartidas

- No recolorear ni alterar los SVG originales del logo.
- No usar el color como única señal de enlace, estado o información importante.
- Texto normal: objetivo de contraste mínimo 4.5:1; límites funcionales y foco: comprobar al menos 3:1 contra superficies adyacentes pertinentes.
- No heredar automáticamente los antiguos bordes, flechas, fuentes o layouts al recuperar una paleta: son decisiones independientes.
- No atribuir efectos emocionales garantizados a los colores. La intención visual se debe contrastar con valoración real del cliente y usuarios.
- No cambiar redes sociales, WhatsApp, contenido clínico, políticas ni estado de revisión al cambiar colores.
