# 21 · Revisión de paleta · Más luz y vitalidad

El cliente valoró la estructura, pero percibió la paleta inicial como apagada y triste. Se conserva la estructura, la tipografía y los SVG originales; se modifica la paleta UI desde los tokens.

| Rol | Antes | Nueva propuesta implementada |
|---|---|---|
| Fondo | Rosa grisáceo `#FFF9F9` | Marfil luminoso `#FFFDF7` |
| Primario | Verde apagado `#42645A` | Jade `#08745E` |
| Superficie suave | Salvia grisácea `#E7EEE8` | Menta `#DCF5E8` |
| Fondo editorial | Beige `#F4EDE7` | Durazno `#FFE4D2` |
| Acento de texto | Terracota `#9A5043` | Coral oscuro `#B63F35` |
| Decoración | Tonos desaturados | Coral `#E57053` y amarillo cálido `#FFCA70` |

El jade mantiene legibilidad para controles; coral y amarillo más claros se reservan para decoración sin información esencial. El texto usa verde profundo en vez de gris. No se recolorean ni modifican los logos.

Fuente única: `src/design/tokens.ts`. La prueba de contraste verifica los pares de texto sobre las superficies claras, además del blanco sobre botones normal/hover. La composición del hero usa durazno, amarillo y coral para dar un punto visual más vivo sin añadir imágenes falsas.

Esta revisión está disponible para valoración del cliente; no implica aprobación para publicar.
