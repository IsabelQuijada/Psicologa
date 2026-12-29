# 02 · UX Research y experiencia de las personas

**Estado:** hipótesis fundamentadas en el encargo y revisión documental, no personas validadas por investigación primaria.

## Preguntas de investigación

¿Qué se necesita saber para considerar una cita? ¿Cómo se comprueba confianza? ¿Qué dudas impiden escribir? ¿Se comprende la diferencia entre servicio, modalidad y enfoque? ¿WhatsApp excluye a alguien? ¿Se percibe que se presenta a dos profesionales de manera equitativa?

## Perfiles hipotéticos

| Perfil / contexto | Necesidades y motivación | Preocupaciones / barreras | Conducta digital hipotética | Información antes de contactar |
|---|---|---|---|---|
| Primera búsqueda de acompañamiento, adulto | Comprender cómo empezar sin saber nombrar el problema | Juicio, costo, incertidumbre, confidencialidad | Búsqueda móvil, lectura fragmentada, comparación de 2–3 sitios | Quién atiende, primera sesión, costo, duración, límites de confidencialidad |
| Persona que llega desde redes de Jaqueline | Corroborar información y saber si puede consultar con ella | Ruptura entre marca personal y clínica; duda sobre quién responde | Navegador interno de Instagram/Facebook; botón atrás | Perfil, modalidades actuales, disponibilidad administrativa, CTA específico |
| Persona que compara profesionales | Elegir por formación, enfoque, logística y afinidad | Credenciales vagas, promesas, foto de stock | Busca nombres, cédulas y ubicación; puede usar desktop | Formación verificable, servicios por profesional, políticas y pagos |
| Familiar/cuidador que busca orientación | Saber si atienden la edad/situación de alguien más | Privacidad de tercero, consentimiento y alcance | Google/WhatsApp, necesita explicar poco | Públicos admitidos, proceso para menores si aplica, quién solicita cita |
| Persona que requiere modalidad online | Acceso sin traslado, compatibilidad de horario/dispositivo | Privacidad en casa, plataforma y jurisdicción | Móvil y videollamada; compara con presencial | Requisitos técnicos, elegibilidad territorial, costo y manejo de desconexión |
| Persona en crisis | Localizar ayuda inmediata, sin obstáculos | Esperar un chat no monitoreado; confundir citas con emergencias | Puede no leer toda la página | Recursos oficiales, mensaje claro de que WhatsApp no es emergencia |

Los perfiles de menores, pareja o familia **no confirman que se atiendan esos servicios**. No asignar edad, ingresos, género o diagnóstico sin evidencia. Considerar baja visión, dificultades motoras, neurodivergencia, baja conectividad y alfabetización digital en todos los perfiles.

## Customer journeys propuestos

| Recorrido | Descubrimiento → evaluación → decisión → contacto → confirmación | Abandono posible | Respuesta de diseño |
|---|---|---|---|
| Primera consulta | Google → Inicio → proceso/FAQ → equipo → WhatsApp → clínica ofrece horarios | No encuentra costo; miedo a relatar historia | Condiciones visibles; mensaje administrativo neutro |
| Referencia social | Instagram → perfil de Jaqueline o Inicio → modalidades → WhatsApp | Página tarda; no reconoce nombre/foto | Hero ligero, continuidad de tono, enlace directo al perfil |
| Comparación | Google por nombre → perfil → credenciales → servicio → Contacto | Bio genérica, especialidad sin sustento | Evidencia autorizada, alcance concreto y servicios relacionados |
| Familiar | Búsqueda → Servicios → edad/modalidad → FAQ → consulta administrativa | Servicio no disponible o lenguaje estigmatizante | Mostrar solo oferta real; canal de consulta sin recoger historia de tercero |
| Online | Búsqueda → servicio → requisitos → profesional → WhatsApp | No sabe si vive en zona elegible o tiene privacidad | Condiciones territoriales y técnicas confirmadas, sin prometer equivalencia universal |
| Crisis | Cualquier entrada → aviso de ayuda inmediata → llamada a recurso oficial | Confunde solicitud de cita con atención urgente | Enlace visible y consistente; no capturar el caso para conversión |

### Blueprint de solicitud

Persona lee → pulsa enlace externo → WhatsApp muestra borrador → persona decide enviarlo → responsable administrativo responde en horario → informa costo/políticas y propone opciones → persona acepta → clínica confirma cita y pasos siguientes.

La web solo controla hasta la salida. **No equivale a reservación automática**. La clínica debe definir responsable, plazo orientativo, manejo de ausencia y protección de conversaciones.

## Principios de UX sensible al contexto

- No “últimos lugares”, cuenta regresiva, urgencia comercial ni popups de salida.
- No afirmar “sabemos lo que sientes” ni diagnosticar por navegación.
- Una acción principal por bloque; alternativa informativa clara.
- No obligar a escoger enfoque clínico; explicar opciones en lenguaje cotidiano.
- No usar testimonios de pacientes para compensar falta de credenciales.
- No ocultar información incómoda: precio, cancelación y alcance deben resolverse.
- No animaciones sorpresa, autoplay, audio ni movimiento continuo.
- Privacidad: no pruebas clínicas ni texto libre solicitando síntomas.
- La ayuda en crisis es información de seguridad, no CTA comercial.

## Plan de validación pendiente

1. Entrevista de 45–60 min con cada psicólogo: oferta, límites, proceso y dudas frecuentes; sin compartir expedientes.
2. Cinco entrevistas de 20–30 min con potenciales usuarios adultos que consientan; no reclutar personas en crisis para este estudio ni presionar a pacientes actuales.
3. Card sorting ligero de etiquetas y tree test: encontrar costos, profesional y modalidad.
4. Prueba moderada de wireframe mobile con cinco personas, incluyendo necesidades de acceso cuando sea posible.
5. Revisión de alta fidelidad y contenido por ambos profesionales; aprobación explícita.

**Tareas:** encontrar cómo solicitar cita; explicar qué ocurre después del clic; identificar formación; encontrar duración/costo; localizar ayuda urgente; volver al sitio desde WhatsApp sin perder contexto.

**Métricas propuestas:** éxito sin ayuda, error de destino, tiempo orientativo por tarea, claridad percibida (1–5), comentarios textuales y barreras observadas. No inferir significancia estadística con cinco participantes.

**Criterios preliminares:** 4/5 completan tareas principales, cero confusiones críticas entre cita y emergencia, ninguna barrera de teclado en recorrido principal. Ajustar tras piloto.

**Privacidad del estudio:** consentimiento separado, mínimo registro, pseudónimos, acceso restringido y borrado en plazo acordado (propuesta 30 días tras síntesis). Sin grabar sin permiso ni recoger diagnósticos. El reporte agregado no incluye relatos identificables.

## Vacíos y decisiones

No hay datos propios de tráfico, consultas, dispositivos ni usuarios. Prioridad mobile es requisito del encargo e hipótesis plausible, no porcentaje medido. Confirmar públicos, capacidad online y alternativa a WhatsApp antes de cerrar sitemap y MVP.

Relacionados: [03 · Sitemap](03-SITEMAP.md), [06 · Wireframes](06-WIREFRAMES.md), [18 · Conversión](18-CONVERSION-STRATEGY.md).
