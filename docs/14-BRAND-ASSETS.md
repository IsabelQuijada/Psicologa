# 14 · Auditoría de recursos de marca

**Inspección:** 25/12/2026. Archivos originales preservados.

## Inventario completo

La raíz contenía únicamente `psicologa-logos/` y `.DS_Store`. El directorio de logos contiene dos archivos, sin subdirectorios. No había documentación ni conflictos de nombres en `docs/` o README al iniciar. No se encontraron PNG, JPG, PDF, fuentes, manual de marca, retratos o archivos editables de diseño.

| Archivo | Bytes | Formato | ViewBox | Proporción | Fondo |
|---|---:|---|---|---|---|
| [logo-jaqueline-diaz.svg](../psicologa-logos/logo-jaqueline-diaz.svg) | 18,091 | SVG | `62 12 1038 1038` | 1:1 | Círculo opaco, esquinas transparentes fuera del círculo |
| [logo-jaqueline-diaz-transparente.svg](../psicologa-logos/logo-jaqueline-diaz-transparente.svg) | 18,007 | SVG | `220 300 700 470` | 70:47 ≈ 1.489:1 | Transparente |

Dimensiones en **unidades vectoriales**, no resolución nativa en píxeles. Sin atributos width/height; al integrar se deben fijar tamaño y aspect ratio para evitar saltos. DPI no aplica al original; las exportaciones raster futuras se dimensionan por uso.

### Integridad inicial SHA-256

Se usa exclusivamente para verificar conservación de archivos:

- Circular: `61baede3a33fba54af0059ba4d5f3073c46cb11645909c5f81a999432aafb4d6`
- Transparente: `7f0b5363bbf9f0d2e89a58590d28733893bafaa2ac6c3b41bcef4ca1ac2792e0`

## Estructura, calidad y accesibilidad

Ambos incluyen `role="img"` y `aria-label="Jaqueline Diaz Psicóloga"`. La versión circular tiene un círculo y un trazado; la transparente contiene el mismo trazado. No se observaron imágenes raster embebidas, scripts ni fuentes externas en estos SVG.

Se generaron vistas previas temporales con Quick Look fuera del proyecto y se inspeccionaron visualmente. Son recursos de auditoría, no nuevas versiones de marca. El resultado muestra una J caligráfica grande, cerebro de línea continua, nombre en mayúsculas espaciadas y descriptor “PSICÓLOGA”.

Los contornos son poligonales y algo irregulares al ampliar: **ser vectorial no garantiza un dibujo de curvas perfectamente limpio**. Puede ser una vectorización previa, pero su origen no está confirmado. A tamaño normal conserva personalidad; no suavizar ni retrazar sin permiso.

### Tipografía

Todo el lettering está convertido a paths; no hay nodos `<text>` ni metadatos de familia tipográfica. J de carácter caligráfico; nombre y descriptor sans geométricos de trazos espaciados. No atribuir una fuente concreta. Las fuentes recomendadas para UI en [04](04-VISUAL-DIRECTION.md) son complementarias, no identificaciones del logotipo.

## Paleta extraída literalmente

| HEX | Papel original | Uso recomendado |
|---|---|---|
| `#777574` | J, cerebro y textos | Identidad, no texto pequeño sobre todos los fondos |
| `#FFF9F9` | Interior del círculo | Base cálida del sitio |
| `#E3DFDF` | Borde circular de 5 unidades | Separadores decorativos, no límites funcionales únicos |

Contraste sRGB calculado: `#777574` / `#FFF9F9` ≈ **4.40:1**, y sobre blanco ≈ **4.58:1**. La marca tiene excepción de contraste de texto en WCAG, pero no debe trasladarse ese gris al cuerpo pequeño sobre rosa suponiendo AA. Usar texto UI más oscuro. Paleta ampliada pendiente de aprobación.

## Proporciones y legibilidad

La versión circular dedica mucho espacio a margen; la transparente reduce ese vacío, pero no es un lockup horizontal compacto. El descriptor ocupa aproximadamente 26 unidades verticales frente a 470 del viewBox: a 140 px de ancho se reduce a unos 5.2 px; a 200 px, unos 7.4 px. En la circular, a 100 px de lado el descriptor resulta de unos 2.5 px. Son cálculos geométricos de tamaño, **no tests con usuarios**.

| Uso/tamaño a evaluar | Evaluación preliminar | Acción |
|---|---|---|
| 16/32 px | Nombre y cerebro completo demasiado finos para favicon | Solicitar símbolo reducido autorizado |
| Transparente 120–160 px ancho | Descriptor minúsculo; mala solución si se exige leerlo completo | No confiar en logo para comunicar especialidad |
| Transparente 200–240 px ancho | Nombre más reconocible, descriptor sigue pequeño; alto aproximado 134–161 px | Validar altura de navbar; preferir bloque de marca compacto autorizado |
| 280–360 px ancho | Mayor legibilidad para footer/hero | Confirmar en render 1×/2× y zoom |
| Circular 400 px y mayor | Aplicación social o institucional razonable | Evitar colocarlo pequeño en navbar |

No se declara un mínimo de uso aprobado. Prueba pendiente: 120/160/200/240/320 px, pantallas 1×/2×, fondos claros/oscuros y lectura del nombre por participantes.

## Matriz de aplicaciones

| Destino | Mejor original disponible | Limitación / propuesta condicionada |
|---|---|---|
| Navbar desktop | Transparente | No forzar 200 px de logo con 134 px de alto en header de 80 px. Pedir lockup compacto autorizado o usar nombre comercial en texto junto al recurso en contexto secundario |
| Navbar mobile | Transparente, solo si se admite que descriptor no sea legible y se comunica en HTML | Mejor nombre comercial en texto hasta contar con versión compacta aprobada. No extraer J unilateralmente |
| Footer claro | Transparente a mayor tamaño | Nombre y navegación en HTML; no duplicar alt innecesariamente |
| Footer oscuro | Circular sobre espacio suficiente | Conserva fondo claro y evita recoloración; alternativa: placa clara con logo transparente |
| Favicon | Ninguno adecuado tal cual a 16 px | Derivado simplificado necesita autorización; no producirlo ahora |
| Fondo claro | Transparente | Probar sobre blanco/rosa sin sombras o filtros |
| Fondo oscuro | Circular o transparente sobre placa clara | No invertir colores, usar CSS filter ni crear blanco no autorizado |
| Open Graph | Transparente dentro de composición clara de 1200×630 | Exportación raster futura; incluir marca/nombre confirmado y área segura |
| Avatar social | Circular | Original contiene nombre fino: validar recorte circular de plataforma y tamaño real |
| Portada/publicación social | Transparente sobre fondo claro | No interpretar autorización de uso como permiso de rediseño |

## Elementos reutilizables y restricciones

Reutilización **conceptual**: espacios amplios, líneas curvas, calidez del fondo y gesto continuo. Una línea decorativa original de UI puede evocar continuidad sin replicar cerebro ni convertirlo en patrón omnipresente. Reutilización literal/extracción de J o cerebro, recoloración, engrosado, cambio de texto, recorte o composición de nuevo lockup requieren autorización expresa.

La identidad actual es personal. Antes de diseñar header y OG resolver: ¿la clínica se presenta bajo Jaqueline, con John como colaborador, o tendrá marca propia? No cambiar el nombre del logo para “incluir” a John. Equilibrar tarjetas, fotografías y credenciales de ambos.

## Recursos futuros solicitados

Manual y archivos fuente, nombre autorizado, licencia de fuentes si existen, prueba de derechos de marca, versiones compacta y reducida aprobadas, versión inversa si existe, retratos y permisos fotográficos.

**Entrega de esta fase:** inventario y especificación, sin nuevos assets de marca ni cambios a originales. Registro de aprobaciones: [13](13-DECISION-LOG.md). Dirección visual: [04](04-VISUAL-DIRECTION.md).
