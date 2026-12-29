# 01 · Referencia y presencia digital

**Consulta:** 25/12/2026. Investigación pública de alcance limitado; no auditoría integral.

## Método y fuentes

Se leyeron HTML y texto extraído de:

- https://ijpcc.com/
- https://ijpcc.com/nosotros/
- https://ijpcc.com/equipo-ijpcc/
- https://ijpcc.com/contacto/

Se observó Inicio en Chromium a un viewport de 1176 × 749 CSS px y se consultaron estilos computados. Se tomó una captura de viewport para inspección, conservada por la herramienta, no como asset del website. No se realizó prueba en teléfono físico, emulación mobile, auditoría de teclado completa ni benchmark Lighthouse. Las inferencias mobile se basan en estructura/HTML y se identifican como riesgos, no fallos probados.

## Evaluación de IJPCC

| Aspecto | Observación sustentada | Adaptación recomendada |
|---|---|---|
| Identidad | Instituto cognitivo-conductual-contextual; imagen institucional azul y blanca | Retener claridad profesional, no su identidad ni enfoque clínico |
| Colores | Encabezados del hero computados `#202020` y azul `#1F669B`; fondos blancos. CSS también contiene `#0067AC` y `#1B98E0`, cuya mera declaración no asegura uso visible | Priorizar los grises y rosa casi blanco del logo propio |
| Tipografía | Hero Quicksand, entre 40 y 59 px en observación; HTML carga Ubuntu, Quicksand y otras familias; menú tiene regla Raleway | Dos familias como máximo, menos pesos; no copiar todas las fuentes cargadas |
| Composición | Header amplio, hero texto/imagen con recorte circular, CTA oscuro redondeado y espacio blanco generoso | Hero estático más compacto, foto real de equipo o consultorio |
| Arquitectura | Inicio, Nosotros/Equipo, Entrenamientos con muchos subenlaces, Blog, Contacto | Cuatro destinos principales; sin Entrenamientos ni cursos |
| Contenido | Inicio orientado principalmente a formación y después atención clínica | Prioridad invertida: personas que buscan consulta, servicios y equipo |
| Jerarquía | Varios H1 en hero/carrusel; mensajes divididos entre varios títulos | Un H1 editorial por página y H2 por sección, sin títulos fragmentados |
| Componentes | Cards de cursos, perfiles extensos, bloques de servicios, contadores, reseñas, formulario | Cards de servicios, dos perfiles resumidos, FAQ y proceso; sin métricas no verificadas |
| Fotografías | Hero muestra persona usando tableta; equipo usa retratos; aparecen imágenes de aula | Retratos y espacios propios; evitar estética de formación o conferencia |
| Espacios | Amplia separación en hero, recorte de imagen de gran tamaño | Aire sin retrasar la información esencial en pantallas bajas |
| Animación | HTML referencia reproductor Depicter y contenido de slider | Sin autoplay, parallax ni contadores; estados discretos |
| Microinteracciones | Menús desplegables y CTA; no se verificó toda la interacción | Menú simple operable por teclado; hover nunca como único acceso |
| Conversión | Inscripciones y cita compiten; varios destinos WhatsApp distintos | Un número central y textos coherentes; CTA “Solicitar una cita” |
| Desktop | No se observó overflow horizontal en 1176 px durante la consulta; header y hero ocupan mucho alto | Ajustar cabecera y mostrar propósito + CTA sin scroll excesivo |
| Mobile | HTML incluye viewport con `user-scalable=no`; navegación larga es riesgo de carga cognitiva | Permitir zoom; menú de cuatro enlaces; validar 320–430 px |
| Accesibilidad | Restricción de zoom declarada; múltiples H1; varios alt extraídos son nombres de archivo o términos en inglés | Semántica, alt contextual, foco visible y contraste medido |
| Rendimiento | HTML declara numerosas hojas CSS, plugins, jQuery, fuentes y tracking. No hay CWV medidos | Reducir dependencias y presupuestar recursos; no afirmar lentitud con un puntaje inventado |

### Problemas de contenido comprobables en la extracción

- Texto de relleno en inglés (“Far far away…”), fragmentos de plantilla y mezcla de idiomas.
- Contadores aparecen como cero en extracción; podrían depender de JavaScript. No se concluye que permanezcan en cero al renderizar.
- “17 años” en Inicio frente a “más de 14 años” en Nosotros: inconsistencia editorial observada, no cálculo de antigüedad.
- Meta title “Home - IJPCC”; descripción y Open Graph contienen aviso de cambios de slider. No trasladar mensajes internos a metadatos.
- El CTA de cita en Inicio usa un teléfono diferente al habitual del sitio y un formato aparentemente incompleto; requiere validación del propietario, no se envió mensaje.
- La ficha de equipo es extensa: para dos personas conviene introducción breve y profundidad en páginas individuales.
- Contacto publica teléfono, dirección, estacionamiento, formulario y aviso de privacidad. Son buenos tipos de información, pero no se deben copiar sus datos ni su texto legal.

### Qué reutilizar conceptualmente

Separación visual por secciones; presentación humana del equipo; contacto visible; tarjetas para explorar; conexión entre información institucional y solicitud de cita. Sustituir cursos por servicios **confirmados**, no simplemente cambiar sus etiquetas.

### Qué descartar

Catálogo académico, inscripciones, LMS, credenciales institucionales ajenas, cifras de pacientes, grandes menús, claims de liderazgo, testimonios y grandes carruseles. Una clínica pequeña necesita transparencia, no simular una institución grande.

## Instagram y Facebook

| Fuente | Acceso y evidencia | Límites |
|---|---|---|
| https://www.instagram.com/psicologajakydiaz/ | Acceso directo sin contenido útil; resultados indexados muestran “Jaky \| Psicóloga Jaqueline Díaz” | No se inspeccionó feed completo, biografía íntegra ni paleta social |
| https://www.facebook.com/PsicJaquelineDiaz/ | Acceso directo sin contenido útil; versión móvil/mbasic muestra login | No se verificaron sección Información, servicios, horarios o fotos |
| https://www.threads.com/@psicologajakydiaz | Página pública vinculada a Instagram; bio: psicóloga y mamá, presencial/online y WhatsApp 3311500912 | Fuente complementaria; no sustituye aprobación de servicios |
| Fragmentos indexados de Instagram | Reflexiones sobre dolor, cambios, vínculos y agradecimiento; un fragmento de bio menciona análisis funcional | No convertir fragmento truncado en grado o credencial |

Fuentes complementarias de publicaciones visibles:

- https://www.threads.com/@psicologajakydiaz/post/Dg04YGmEiXE · maternidad y salud mental.
- https://www.threads.com/@psicologajakydiaz/post/Dc2XUgDjGXJ · afrontamiento y significado.
- https://www.threads.com/@psicologajakydiaz/post/Dbqkc7_HPCY · lenguaje informal y hashtag cognitivoconductual.
- https://www.instagram.com/reel/DAHpMQdufDv/ · resultado indexado, no video revisado.
- https://www.instagram.com/p/DC6rvj4OPJa/ · resultado indexado.

### Interpretación prudente

- **Observado:** comunicación personal, primera persona, emojis y temas de maternidad, emociones y psicoterapia en Threads.
- **Hipótesis:** cercanía y psicoeducación pueden orientar el tono del sitio; no prueban una especialidad en maternidad, un público exclusivo ni un enfoque clínico.
- **Confirmación cruzada:** el WhatsApp coincide con el del encargo.
- **No verificado:** cédulas, titulación, institución de formación, precios, edades atendidas, dirección, cartera de servicios y toda la información de John.
- Un perfil de Doctoralia de nombre similar apareció en búsqueda; no se vinculó de manera inequívoca y **no se incorporaron sus datos**.

### Material solicitado para cerrar la investigación social

Capturas de biografía y sección Información; 9–12 publicaciones representativas con fecha/caption; destacados de servicios, contacto y formación; lineamientos de marca; originales fotográficos y permisos. No solicitar contraseñas ni mensajes privados de pacientes. Confirmar si las redes personales serán redes de la clínica o se distinguirán.

## Consecuencia de diseño

Conservar calidez personal y lenguaje sencillo, pero dar lugar equivalente a los dos profesionales y evitar intimidad excesiva o bromas clínicas en copy institucional. Detalles de marca en [14](14-BRAND-ASSETS.md), propuestas en [04](04-VISUAL-DIRECTION.md), competidores en [15](15-COMPETITOR-ANALYSIS.md).
