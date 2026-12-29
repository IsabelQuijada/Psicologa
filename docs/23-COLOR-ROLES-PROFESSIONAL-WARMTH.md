# 23 · Dirección cromática · Profesionalidad con calidez

## Motivo

El cliente considera que la revisión salmón mejora la anterior, pero aún no comunica la combinación deseada para un sitio de psicología. La captura muestra terracota repetido en navegación, títulos, acciones e ilustración: se propone distinguir funciones en lugar de reemplazar un monocromo por otro.

Esta decisión es una propuesta de diseño, no un resultado validado con usuarios ni una afirmación de efectos psicológicos universales de los colores. La confianza también depende de información profesional verificable, lenguaje, fotografías reales y transparencia operativa.

## Paleta y funciones

| Rol | Token / valor | Aplicación |
|---|---|---|
| Base luminosa | `color-background-page` · `#FFFDF9` | Marfil casi blanco, mayor superficie del sitio |
| Lectura | `color-text-primary` · `#293B40` | Títulos y texto; evita tanto negro duro como texto pastel |
| Lectura secundaria | `color-text-secondary` · `#526167` | Descripciones, navegación y etiquetas |
| Acción principal | `color-primary` · `#235B66` | Azul petróleo para CTA, enlaces y estado actual |
| Hover | `color-primary-hover` · `#194650` | Feedback funcional |
| Bloque de descanso | `color-background-subtle` · `#EDF4F2` | Alternancia muy clara sin teñir todo el sitio |
| Calidez de superficie | `color-background-editorial` · `#F6EEE7` | Ilustración y CTA editorial |
| Calidez decorativa | `color-decoration-peach` · `#EFBAA4` | Forma del hero, no textos pequeños |
| Apoyo natural | `color-decoration-sage` · `#D2E2DA` | Fondos de iniciales |
| Acento editorial | `color-accent` · `#93533E` | Numeración puntual, no navegación completa |

## Cambios de jerarquía

- La navegación es neutra; el destino actual y hover usan el primario con subrayado, sin depender solo del color.
- Los botones sólidos son la señal de acción más clara. Los secundarios conservan borde y fondo transparente.
- Las etiquetas dejan de competir con los botones por saturación.
- El texto de la ilustración vuelve a tinta oscura; no comparte coral con las acciones.
- La calidez se reparte entre marfil, durazno, arena y una base cálida de footer; no se concentra en una gran superficie rosa.
- Se conservan estructura, logotipos originales y componentes.
- Los alias semánticos de componente separan colores funcionales y decorativos desde `src/design/tokens.ts`.

## Validación

Las pruebas de contraste cubren textos sobre superficies, roles de componentes —incluido texto sobre el círculo decorativo— y contraste de bordes/foco. Complementar con pruebas de navegador y revisión visual móvil/escritorio.

La ilustración sigue siendo provisional. Una fotografía real autorizada del profesional o consultorio aportaría contexto humano sin depender de formas abstractas; no se incorpora material ficticio ni stock que suplante al equipo.

Esta propuesta sustituye la paleta monocroma de [22](22-ALICE-ABADI-COLOR-REFERENCE.md), conservando de la referencia su uso de superficies claras y calidez. Pendiente de valoración del cliente; no autoriza publicación.
