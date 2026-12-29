# 20 · Implementación local y verificación

## Estado

El cliente autorizó implementar el plan React + TypeScript y dirección A. Se creó una versión local de revisión con Next.js y exportación estática. **No se publicó ni contrató infraestructura.**

## Entregado

- Cinco páginas editoriales, navegación responsive, menú accesible y 404.
- Componentes compartidos para contenedores, secciones, enlaces de botón, encabezados, equipo, FAQ, proceso y CTA.
- Tokens centralizados con CSS y breakpoints generados; PostCSS compila media queries desde esos tokens.
- CSS Modules, fuentes locales Lora y Source Sans 3, con licencias incluidas.
- WhatsApp único, mensaje neutro, sin envío automático ni llamadas de prueba.
- Originales de marca conservados. La copia pública del logo no se modificó.
- Composición abstracta original en lugar de fotos falsas; iniciales en vez de retratos no disponibles.
- Sin backend, formularios, agenda, analytics, cuentas ni servicios inventados.
- Dependencias instaladas con lockfile y exportación en `out/`.

## Comprobaciones ejecutadas

| Comprobación | Resultado |
|---|---|
| Build de Next.js | Correcto, rutas estáticas |
| TypeScript estricto | Sin errores |
| Tests unitarios | 4 aprobados |
| Tests de navegador Chromium | 8 aprobados |
| Responsive | Las cinco páginas sin overflow horizontal a 320, 375, 768, 1024 y 1440 px |
| Menú | Apertura, Escape y retorno de foco comprobados |
| FAQ | Apertura nativa comprobada |
| axe A/AA automático | Sin violaciones detectadas en las cinco rutas |
| Recursos | Sin solicitudes externas al cargar Inicio en prueba |
| 404 | HTTP 404 comprobado en el servidor local de archivos |
| Estilos | Check de tokens y ausencia de estilos inline aprobado |
| Dependencias | npm informó 0 vulnerabilidades durante instalación |

Se corrigieron durante QA un desbordamiento en cards a 320 px, encabezados principales ausentes y un nombre accesible que no coincidía con el texto visible. Una inspección visual en el navegador integrado verificó Inicio en viewport estrecho.

Estas pruebas **no certifican WCAG** ni reemplazan revisión manual completa, lector de pantalla, Safari/Firefox, dispositivos físicos, revisión clínica/legal o medición de campo. No se midieron Core Web Vitals de usuarios reales.

## Pendientes que bloquean publicación

1. Nombre comercial, relación de marca personal/equipo y aprobación de cabecera. La frase “Un espacio para ti” es editorial provisional.
2. Nombres públicos, credenciales, biografías y alcance real de ambos profesionales.
3. Catálogo de servicios, públicos y modalidades.
4. Dirección, horarios, costos, duración, políticas y capacidad de respuesta.
5. Fotos, autorizaciones y aplicaciones finales de identidad.
6. Responsable y aviso de privacidad válido; revisión de publicidad sanitaria.
7. Dominio, canonical, sitemap, Open Graph definitivo, hosting, headers y preview protegido.
8. Revisión final de accesibilidad y rendimiento, mantenimiento y autorización expresa de publicación.

El build actual es un **preview**, no una entrega editorial publicable. Está marcado `noindex, nofollow` y `robots.txt` impide rastreo, pero estas medidas no son control de acceso. No subir documentación interna ni información sensible. Para un preview remoto debe configurarse protección de acceso del proveedor.

## Operación

Consultar comandos y puntos de edición en [README](../README.md). Editar solo `src/design/tokens.ts` para cambiar decisiones visuales; no modificar directamente archivos generados. Verificar los tokens con build, tests y screenshots después de cada cambio.
