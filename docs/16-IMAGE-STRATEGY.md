# 16 · Estrategia de imágenes

## Principio

La confianza se apoya en personas y espacios reales. No hay fotografías aportadas en el directorio inspeccionado. Ninguna imagen de redes o competidores se considera autorizada para reutilización. No generar retratos ficticios de los psicólogos ni instalaciones inexistentes.

Dirección propuesta: luz natural suave, temperatura cálida moderada, color de piel fiel, fondos despejados, encuadre a altura de ojos. Sin blancos hospitalarios dominantes, dramatización de sufrimiento, poses de “paciente triste”, mandalas ni recursos esotéricos.

## Especificación por contexto

Dimensiones en píxeles para **archivo maestro recomendado**, no tamaño de descarga obligatorio. Derivados responsive se producen después de aprobación.

| Sección | Imagen / composición | Orientación y ratio | Maestro recomendado | Accesibilidad / tratamiento |
|---|---|---|---|---|
| Hero Inicio | Ambos profesionales o consultorio sin pacientes, espacio negativo para recorte | Horizontal 3:2; recorte mobile 4:3 aprobado | 2400×1600; derivado 1600×1200 | Texto fuera de foto; alt describe equipo o espacio, no emociones inferidas |
| Equipo | Ambos en mismo plano, relevancia equivalente | 3:2 | 2400×1600 | Nombre y contexto; no atribuir cargos no confirmados |
| Card profesional | Retrato medio, mirada cercana, hombros completos | Vertical 4:5 | 1600×2000 | Alt “Jaqueline Diaz” / nombre aprobado; puede ser vacío si adyacente repite exactamente y la foto no aporta información adicional |
| Perfil individual | Retrato de misma sesión, sin exceso de retoque | 4:5 | 1600×2000 mínimo | Recorte nunca corta ojos/manos relevantes; no “especialista” en alt sin respaldo |
| Presentación clínica | Habitación real, perspectiva ordenada, luz natural | 3:2 o 4:3 | 2400×1600 o 2000×1500 | Describir consultorio; no afirmar insonorización por imagen |
| Servicios | Preferentemente sin imagen por card; icono funcional o detalle del espacio si ayuda | 4:3 opcional | 1600×1200 | No fotografías que etiqueten diagnósticos; decorativa con alt vacío |
| Detalle de servicio | Espacio relevante, o ninguna imagen | 3:2 | 2000×1334 | No escena clínica escenificada presentada como paciente real |
| Proceso / FAQ | Generalmente sin foto | No aplica | No aplica | Claridad de texto primero |
| Contacto | Fachada y acceso real; opcional sala de espera | Horizontal 4:3 | 2000×1500 | Alt útil para reconocer entrada; describir accesibilidad comprobada en texto |
| Open Graph | Composición clara con marca/nombre confirmado y frase breve | 1.905:1 | 1200×630 | JPG/PNG compatible, evitar SVG para preview social; texto también en metadata |
| Social avatar | Logo circular original en composición aprobada | 1:1 | 1080×1080 exportado después | Validar legibilidad en 40–80 px |
| Footer | SVG original, no foto | Ratio original | Vector | Nombre accesible sin lectura redundante |

## Shot list para solicitar al cliente

### Imprescindible para diseño final

- 3–5 retratos por profesional, misma iluminación, ropa elegida por la persona; horizontal y vertical.
- 2–3 fotos conjuntas con espacio a ambos lados para recorte.
- 3 ángulos de cada consultorio; encuadre general y detalle.
- 2 fotos de recepción/sala de espera sin personas, pantallas o documentos identificables.
- Fachada, puerta y acceso desde la calle cuando dirección y seguridad estén aprobadas.
- Lista de elementos que no deben mostrarse por privacidad o seguridad.
- Nombre del fotógrafo, licencia de uso web/redes, duración/alcance y autorizaciones de las personas retratadas.

### Deseable

Detalles reales de mobiliario/materiales; zona de acceso accesible si existe; foto horizontal pensada para OG. No fotografiar estacionamiento ajeno ni prometer disponibilidad por una foto.

## Privacidad y derechos

No fotografiar pacientes, familiares o menores por defecto, aunque aparezcan de fondo. No reutilizar capturas de testimonios. Si en futuro se considera una persona usuaria, exigir autorización expresa adecuada y evaluación ética/legal; tener consentimiento no obliga a publicarla.

Retirar expedientes, nombres en pizarrones, recetas, pantallas, diplomas con datos innecesarios y calendarios. Eliminar GPS y metadatos personales de exportaciones públicas; conservar autoría/licencia en registro interno. No subir maestros privados a repositorio público.

## Preparación técnica futura

- Maestro original conservado aparte; derivados WebP/AVIF con fallback según soporte probado.
- `srcset` orientativo 400/640/960/1440/1920 para hero; retratos 320/480/640/960; `sizes` por layout real.
- Imágenes con width/height y aspect ratio para evitar CLS.
- Hero LCP cargado prioritariamente, no lazy; resto lazy bajo el primer viewport.
- Presupuesto propuesto: hero mobile ≤180 KB; retrato de card ≤70 KB; OG ≤300 KB. Calidad visual manda: ajustar dimensiones antes de sobrecomprimir piel.
- No cargar dos recortes de hero innecesariamente; usar art direction y probar descargas reales.
- Nombres descriptivos sin keyword stuffing: `jaqueline-diaz-retrato.webp`, no `mejor-psicologa-guadalajara-curacion.webp`.
- No filtros de color CSS sobre rostro; tratamiento de color uniforme en derivados.
- Sin feed de Instagram, mapa o video embebido de carga automática en MVP.

## Alternativa si faltan fotos

Hero tipográfico sobre fondo de marca, sin imagen, y diseño de Equipo con información aprobada. No usar avatar que parezca persona real. La falta de fotos reduce confianza visual y debe registrarse como riesgo, pero no se resuelve inventándolas.

Aprobaciones: ambos profesionales revisan su retrato y recorte; cliente aprueba fotos del espacio. Control de assets en [14](14-BRAND-ASSETS.md); QA en [11](11-ACCESSIBILITY-AND-QA.md).
