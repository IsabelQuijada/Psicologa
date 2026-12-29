# 22 · Inspiración cromática · Alice Abadi

## Alcance de la observación

Referencia indicada por el cliente: https://aliceabadi.com/en. Se abrió la URL sin parámetros publicitarios, se inspeccionó la página en el navegador, una captura completa y estilos computados de HTML y SVG. No se descargaron sus fotografías, logotipos o ilustraciones para reutilizarlos. Algunos contenidos de la captura no aparecieron, posiblemente por animaciones de entrada: este documento analiza colores, no hace una auditoría funcional completa.

## Colores observados, no estimados

| Color | Evidencia y papel observado |
|---|---|
| `#F6E7E4` | Fondo de secciones principal/contacto |
| `#EC967A` | Navegación, botones, encabezado de contacto y fondo del footer |
| `#EAC7C0` | Relleno de curvas SVG |
| `#F0D7D2` | Otro relleno de curvas SVG |
| `#C2C8CA` | Texto/iconos y detalles secundarios |
| Negro y blanco | Lectura, espacios blancos y elementos sobre fondos |

La impresión cálida no procede de muchos colores intensos, sino de una familia coherente de salmón y rosa, superficies claras, blanco abundante y fotografía cálida. La jerarquía se consigue alternando superficies y acentos, sin verde dominante ni amarillo.

## Adaptación al proyecto

- Base propia casi blanca `#FFFAF8`, cards blancas y secciones rosa `#F6E7E4`.
- Superficie editorial `#F0D7D2`, salmón decorativo `#EC967A` y rosa de apoyo `#EAC7C0`.
- Primario coral profundo `#993E2E` y hover `#883827` para enlaces y botones.
- Texto cálido oscuro `#3D302D`, secundario `#65534E`.
- Eliminar jade, menta y amarillo de la revisión anterior.
- Conservar estructura, tipografía, componentes y logos originales del proyecto.

El salmón claro observado no se trasladó a texto pequeño o a botones con texto blanco: esos pares no tienen contraste suficiente para el objetivo AA. Se usa una variante oscura para roles funcionales y se comprueba cada combinación de texto/superficie con tests.

No se copian la composición de marca, las ondas, textos, fotografía o contenido profesional de Alice Abadi. Los tonos son inspiración para una aplicación propia mediante tokens. No se atribuyen servicios, métodos ni credenciales de la referencia al equipo de este proyecto.

## Fuente de verdad y validación

`src/design/tokens.ts` contiene la paleta actual; los archivos CSS se regeneran en build. Este documento sustituye la propuesta jade/menta de [21](21-PALETTE-REFINEMENT.md), conservada como historial.

Validar build, test de contrastes, tests de navegador y vista local antes de valorar el cambio. Esta adaptación no autoriza publicación.
