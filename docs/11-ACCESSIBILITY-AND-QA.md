# 11 · Accesibilidad, privacidad, rendimiento y QA

**Estado:** especificación y checklist pendiente de ejecución sobre el sitio futuro. No se afirma conformidad WCAG ni cumplimiento legal de un website que todavía no existe.

## Accesibilidad · Objetivo WCAG 2.2 AA

| Área | Requisito verificable | Prueba / criterios relacionados |
|---|---|---|
| Estructura | `lang=es-MX`, landmarks, títulos descriptivos, secuencia de headings y lectura | Inspección semántica y lector; 1.3.1, 1.3.2, 2.4.2, 3.1.1 |
| Alternativas | Alt pertinente o vacío para decoración; texto no embebido en imágenes | 1.1.1, 1.4.5; logo con excepción de imagen de texto, no de nombre accesible |
| Contraste | Texto normal ≥4.5:1; grande ≥3:1; límites/estados esenciales ≥3:1 | 1.4.3, 1.4.11; medir todas las combinaciones reales |
| Teclado | Recorrido completo, sin traps, skip link, orden lógico | Tab/Shift+Tab/Enter/Espacio/Escape; 2.1.1, 2.1.2, 2.4.1, 2.4.3 |
| Foco | Visible y no oculto bajo flotante/header; no mover foco sin motivo | 2.4.7, 2.4.11; anillo de 3 px como diseño, no atribuirlo a requisito AA universal |
| Reflow/zoom | Zoom 200%, reflow a 320 CSS px y 400% en viewport adecuado | 1.4.4, 1.4.10; sin `user-scalable=no` o maximum-scale restrictivo |
| Espaciado | Ajustes de interlineado/espaciado no cortan contenido | 1.4.12; probar override de texto |
| Táctil | Meta 44–48 px, separación; mínimo AA 24×24 px o excepciones aplicables | 2.5.8; sin drag como único control, 2.5.7 |
| Comprensión | Etiquetas coherentes, ayuda consistente, sin presión ni cambio inesperado | 3.2.1–3.2.4, 3.2.6 |
| Componentes | Nombre/rol/estado anunciados; menú y FAQ coherentes | 4.1.2; mensajes de estado 4.1.3 si se añaden |
| Formularios futuros | Label, instrucciones, error asociado y sugerencia, evitar entrada redundante | 1.3.5, 3.3.1–3.3.3, 3.3.7; validar necesidad primero |
| Movimiento | `prefers-reduced-motion`, sin autoplay, parallax, destellos ni timers | Requisito de producto; comprobar criterios A/AA aplicables, no presentar todo como AA |
| Multimedia futura | Subtítulos y alternativas pertinentes | 1.2.x según medios; no multimedia en MVP |

La auditoría final cubre **todos los criterios A y AA aplicables**, no solo la tabla. Lo no aplicable se documenta con motivo. Auth no existe; no añadirlo para cumplir criterios de autenticación.

## Matriz de pruebas

| Tipo | Cobertura y método | Evidencia / aceptación |
|---|---|---|
| Funcional | Todas las rutas, navegación, anclas, menú, FAQ y retorno desde externos | Checklist por ruta y estados; sin errores bloqueantes |
| Responsive | 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920 px; retrato/paisaje | Capturas y registro de overflow, orden, targets y contenido largo |
| Cross-browser | Safari macOS/iOS, Chrome Windows/Android, Firefox, Edge; dos versiones estables recientes cuando sea viable | Versiones/dispositivo/fecha documentados; diferencias registradas |
| Navegadores sociales | Instagram/Facebook in-app sobre iOS y Android | Abrir WA, cancelar, volver; no perder acceso al contenido |
| Teclado | Todas las plantillas y overlays | Video o checklist de orden/foco; Escape y restauración según patrón |
| Lectores | VoiceOver + Safari; NVDA + Firefox/Chrome | Lectura, headings, links, FAQ y menú comprensibles |
| Automatizada a11y | axe u otra equivalente en todas las plantillas, estados abiertos/cerrados | Cero problemas serious/critical y revisión de demás; no sustituye prueba manual |
| Performance | Build de producción con Lighthouse/PageSpeed y DevTools bajo condiciones registradas | Mediana de tres corridas por plantilla clave; comparar presupuestos |
| SEO | HTML original, metadata, canonical, sitemap, robots, estatus y JSON-LD | URLs reales y sin placeholders; validadores sin errores relevantes |
| Enlaces | Crawl interno + revisión manual externos/teléfono/redes | Sin enlaces rotos, `#` vacíos ni destinos equivocados |
| WhatsApp | Número, borrador, codificación, app/web e in-app | Se llega al borrador esperado; no enviar mensaje sin autorización |
| Privacidad | Network/cookies/storage antes y después de interacción | Ningún tercero no aprobado; salida a WA solo por acción |
| Contenido | Nombres, credenciales, oferta, precios, políticas, ortografía, alt | Aprobación de ambos psicólogos y responsable operativo |
| Legal | Responsable, privacidad, publicidad de salud, permisos/avisos aplicables | Validación de profesional competente, no certificación del diseñador |
| Formularios | No aplicable MVP | Si cambia alcance: validación, error/red, anti-spam, consentimiento y retención |
| Resiliencia | JS deshabilitado, foto fallida, fuentes lentas, conexión lenta | Texto/contacto útiles, sin bloqueo de navegación |

## Rendimiento

Metas CWV de campo a percentil 75, separando mobile/desktop: **LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1**. Sin tráfico suficiente CrUX puede no mostrar datos; no inventar resultado ni confundir Lighthouse con campo.

Laboratorio previo: LCP/CLS bajo perfil documentado; TBT orientativo ≤200 ms, sin afirmar que es INP. Meta de score Lighthouse performance ≥90 como señal auxiliar, no sustituto de experiencia o conformidad.

### Presupuestos iniciales propuestos

- JS propio comprimido transferido ≤30 KB por página; ideal menos, sin framework cliente por defecto.
- CSS transferido ≤40 KB.
- Fuentes iniciales ≤150 KB sumadas y máximo dos familias; ajustar al WOFF2 real.
- Hero mobile ≤180 KB; imágenes iniciales y otros recursos: objetivo total de primera carga ≤600 KB.
- Sin iframe de mapas, feed social, chat, tracking o video antes de interacción.
- Tamaños/reserva de espacio de imágenes; no lazy en imagen LCP; lazy bajo el fold.
- Fuentes locales, fallbacks similares, caching de assets versionados y revalidación HTML.

Los presupuestos son recomendaciones a validar con imágenes reales, no mediciones actuales. Reducir dimensiones/cantidad antes de degradar excesivamente calidad.

## Privacidad y obligaciones en México

**No es asesoría legal.** Un sitio sin formulario todavía puede tratar IP y logs a través del hosting; WhatsApp añade un tercero y puede recibir datos de salud espontáneamente.

La búsqueda oficial identifica la **LFPDPPP publicada en 2025**, con texto listado como vigente y última reforma 14/11/2025 en Cámara de Diputados. La descarga directa del PDF tuvo timeout durante esta investigación: no se realizó lectura jurídica integral artículo por artículo. No reutilizar referencias desactualizadas al INAI como autoridad vigente sin revisión.

### Revisión legal obligatoria antes de publicar

| Tema | Definir / comprobar | Responsable |
|---|---|---|
| Responsable de datos | Persona física o moral, domicilio, representación y contacto de privacidad | Cliente + legal |
| Aviso integral | Datos, finalidades, consentimiento aplicable, derechos ARCO, revocación/limitación y cambios; transferencias/proveedores según corresponda | Legal |
| WhatsApp y hosting | Flujo de datos, proveedores, jurisdicciones, backups, logs, acceso y retención | Legal + técnico + administración |
| Datos sensibles | Evitar recopilación web; procedimiento clínico separado y consentimiento requerido | Psicólogos + legal |
| Menores | Elegibilidad, responsables, consentimiento/asentimiento y límites | Psicólogos + legal, solo si se atienden |
| Cookies/storage | Inventario real; no banner decorativo si no hay tecnologías que lo requieran; consentimiento informado para no esenciales cuando aplique | Legal + técnico |
| Publicidad sanitaria | Clasificar clínica frente a ejercicio individual; determinar permiso/aviso, textos, cédulas/instituciones y leyendas exigibles | Legal / especialista regulatorio |
| Prestación profesional | Credenciales y alcance, obligaciones de establecimiento y expediente/atención si aplican | Clínica + legal |
| Derechos de imagen/marca/fuentes | Licencias y autorizaciones de retratos, logo y fotografías | Cliente |
| Confidencialidad | No prometer absoluta; límites profesionales/legales explicados y aprobados | Psicólogos + legal |
| Online | Territorio, requisitos, atención a menores y crisis, condiciones de plataforma | Psicólogos + legal |

COFEPRIS distingue aviso para actividades profesionales y permiso para servicios de salud; la página de permisos menciona excepción de servicios otorgados individualmente. **No asumir que dos psicólogos con marca de clínica solo requieren el aviso individual**. Resolver clasificación y trámites con asesor competente antes del lanzamiento o campaña; no completar trámites sin autorización.

### Recomendación de mínima exposición

Sin formulario, píxel Meta, publicidad personalizada, session replay, estadísticas de síntomas ni recolección de diagnósticos. Fuentes locales y enlaces sociales simples. Mostrar aviso de salida a WhatsApp y no transferir URL clínica como referrer (propuesta técnica en [09](09-TECHNICAL-ARCHITECTURE.md)). Una herramienta “sin cookies” no elimina obligaciones legales.

## Información de crisis verificada

Fuentes oficiales consultadas el 25/12/2026:

- **CONASAMA:** https://www.gob.mx/conasama/articulos/linea-de-la-vida-800-911-2000 · lectura completa. Confirma **800 911 2000**, servicio gratuito de orientación en salud mental y adicciones, 24 horas, 365 días.
- **Gobierno de México 911:** https://www.gob.mx/911/articulos/que-es-9-1-1-conoce-mas-de-911emergencias?idiom=es · contenido obtenido por búsqueda oficial. Confirma **911**, emergencias 24/7.
- SALME `https://salme.jalisco.gob.mx/` presentó error de transporte. `https://c5jalisco.gob.mx/prensa/81` tuvo timeout; fragmento indexado menciona 075, pero **no se recomienda publicarlo aún** sin corroboración oficial completa y vigente.
- No publicar SAPTEL u otros números copiados de competidores. No se verificó aquí su fuente oficial operativa.

### Texto propuesto, sujeto a revisión clínica final

> **¿Necesitas ayuda inmediata?**  
> Si hay peligro inmediato para tu vida o la de otra persona, llama al **911**. Para orientación en salud mental en México, puedes comunicarte con **Línea de la Vida: 800 911 2000**, servicio gratuito disponible las 24 horas.  
> El WhatsApp de la clínica es un canal de información y citas; no es un servicio de emergencias ni garantiza respuesta inmediata.

Enlaces `tel:911` y `tel:+528009112000`, números visibles en texto y fuente informativa enlazada. No realizar llamadas de prueba a líneas de emergencia. Revalidar fuentes en revisión previa a lanzamiento y después cada trimestre; mostrar alcance México, no número universal para personas en otros países. En online internacional, acordar protocolo local separado.

Ubicación: Contacto, FAQ sobre urgencias y enlace “Ayuda inmediata” consistente en footer. No popup invasivo ni redirección desde contenido emocional. No medir estas llamadas como conversiones comerciales.

## Severidad y salida

- **P0:** datos sensibles expuestos, destino de contacto incorrecto, riesgo clínico/legal crítico → bloquea lanzamiento.
- **P1:** navegación principal rota, barrera de teclado/lector en recorrido crítico, servicio/credencial falso, falta de aprobación → bloquea.
- **P2:** defecto no crítico con alternativa → corregir antes de lanzar o aceptación explícita con responsable/fecha; no permite declarar AA si incumple criterio aplicable.
- **P3:** mejora cosmética → backlog acordado.

### Checklist previa al lanzamiento

- [ ] Aprobadas planificación, marca, UI y arquitectura antes de desarrollo.
- [ ] Nombre y relación marca personal/clínica resueltos.
- [ ] Ambos profesionales confirmaron nombre, CV, cédula, foto y alcance.
- [ ] Solo servicios reales; sin placeholders ni formación ofrecida al público.
- [ ] Costos, duración, modalidades, políticas, dirección y horarios confirmados.
- [ ] WhatsApp correcto en todos los enlaces; app y web probadas sin envío automático.
- [ ] Alternativa de contacto evaluada, limitaciones comunicadas.
- [ ] Privacidad, publicidad sanitaria y demás obligaciones revisadas profesionalmente.
- [ ] Recursos de crisis revalidados; WhatsApp no presentado como emergencia.
- [ ] Teclado, lector, contraste, zoom, reflow, menú/FAQ y reduced-motion probados.
- [ ] Ningún incumplimiento A/AA aplicable pendiente para afirmar conformidad.
- [ ] Matriz mobile/tablet/desktop, browsers e in-app registrada.
- [ ] HTML/metadata/canonical/OG/schema/sitemap/robots correctos y sin `noindex` de staging.
- [ ] Imágenes/fuentes optimizadas y sin EXIF/GPS o archivos privados.
- [ ] Network/cookies/almacenamiento sin terceros no aprobados.
- [ ] Presupuestos y pruebas de laboratorio documentados; sin CWV de campo ficticios.
- [ ] HTTPS/headers/404/caching/rollback y propiedad de cuentas comprobados.
- [ ] Cero P0/P1 abiertos; acta de aprobación final y responsable de mantenimiento.

**No se ha marcado ninguna casilla como completada:** todas dependen de la implementación futura.

## Fuentes de norma y regulación

- https://www.w3.org/TR/WCAG22/ · lectura de referencia.
- https://web.dev/articles/vitals · lectura de métricas y percentiles.
- https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf · resultado oficial indexado; descarga directa limitada.
- https://www.gob.mx/cofepris/acciones-y-programas/autorizacion-publicitaria · lectura.
- https://www.gob.mx/cofepris/acciones-y-programas/permiso-publicitario · lectura.

Roadmap y responsables propuestos: [10](10-DEVELOPMENT-ROADMAP.md).
