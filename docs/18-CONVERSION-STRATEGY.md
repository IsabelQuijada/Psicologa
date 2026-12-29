# 18 · Conversión respetuosa y WhatsApp

## Objetivo y límites

Facilitar una **solicitud** de cita, no confirmar disponibilidad automáticamente. Un clic no prueba envío de mensaje; un mensaje no prueba cita; una cita confirmada no debe reportarse al analytics con identidad clínica.

**Número proporcionado por cliente:** +52 33 1150 0912.  
**Enlace base:** https://wa.me/523311500912

### Mensaje general y enlace propuesto

“Hola, me gustaría recibir información sobre las consultas psicológicas y la disponibilidad de citas.”

https://wa.me/523311500912?text=Hola%2C%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20las%20consultas%20psicol%C3%B3gicas%20y%20la%20disponibilidad%20de%20citas.

Formato internacional sin `+`, espacios ni antiguo `1` móvil. El texto se codifica como parámetro; no añadir identificadores de visitante ni respuestas clínicas.

## Jerarquía y ubicaciones

| Lugar | Acción principal | Alternativa / regla |
|---|---|---|
| Navbar desktop | Solicitar una cita | No añadir llamada si el número no está autorizado para voz |
| Hero | Solicitar una cita | Conocer al equipo; texto “Se abrirá WhatsApp” |
| Servicios | Conocer el servicio | CTA de cita en detalle, no dos botones fuertes por cada card |
| Equipo | Ver perfil | En perfil: consultar disponibilidad con nombre |
| Proceso | Consultar disponibilidad | Explicar confirmación manual |
| FAQ final | Consultar por WhatsApp | No ocultar respuestas para forzar contacto |
| Contacto / cierre | Solicitar una cita | Número visible seleccionable y opción de copiar si se implementa |
| Flotante | WhatsApp, nombre accesible claro | No popup, vibración, sonido ni pulso continuo |

En mobile elegir **un único mecanismo persistente**, preferentemente botón flotante de 48–56 px con etiqueta contextual accesible. No sumar barra fija inferior y flotante. Reservar espacio inferior, safe area y margen de 16–24 px; no tapar FAQ, enlaces legales, consentimiento o foco. Si un overlay existe, ocultar/reubicar el flotante.

## Mensajes contextuales: plantillas, no oferta confirmada

Solo habilitar cuando servicio/persona y texto estén aprobados:

| Contexto | Texto sugerido |
|---|---|
| Individual | Hola, me gustaría recibir información sobre terapia individual y disponibilidad de citas. |
| Pareja | Hola, me gustaría recibir información sobre terapia de pareja y disponibilidad de citas. |
| Familiar | Hola, me gustaría recibir información sobre terapia familiar y disponibilidad de citas. |
| Adolescencia | Hola, me gustaría conocer las condiciones de atención para adolescentes y disponibilidad de citas. |
| Infancia | Hola, me gustaría conocer las condiciones de atención infantil y disponibilidad de citas. |
| En línea | Hola, me gustaría recibir información sobre consultas en línea y sus requisitos. |
| Presencial | Hola, me gustaría recibir información sobre consultas presenciales y cómo solicitar una cita. |
| Jaqueline | Hola, me gustaría consultar la disponibilidad para una cita con Jaqueline Diaz. |
| John | Hola, me gustaría consultar la disponibilidad para una cita con John Smith. |

Confirmar nombre público antes de usarlo. El borrador puede revelar interés en un servicio a WhatsApp: ofrecer siempre opción general, advertir salida y permitir editar antes de enviar. No prellenar diagnósticos, edades, relaciones familiares o síntomas.

## Flujo y operación

1. Persona consulta servicio o perfil, condiciones y privacidad.
2. Activa enlace; se abre app o WhatsApp Web según dispositivo.
3. Revisa y, si desea, envía el borrador. El website no envía mensajes.
4. Responsable informa horario de atención y plazo real de respuesta; no prometer inmediatez.
5. Ofrece opciones y comunica precio, duración, políticas y profesional disponible.
6. Persona elige; clínica confirma fecha, zona horaria, modalidad, ubicación/enlace y condiciones.
7. Historia clínica y consentimientos se gestionan por procedimiento profesional separado, no formulario web público.

Definir ausencias, vacaciones, lista de espera y cancelaciones. Configurar dispositivos autorizados, control de acceso, verificación en dos pasos, bloqueo de pantalla y política de conservación de conversaciones/backups. No afirmar que WhatsApp es un expediente clínico ni un canal de emergencias.

## ¿Formulario?

**No en MVP.** Añadirlo introduce almacenamiento, spam, tratamiento de datos y riesgo de recibir historias sensibles. WhatsApp es suficiente solo si el equipo puede atenderlo. Como alternativa para quien no use WhatsApp, solicitar un correo administrativo o teléfono de voz autorizado; no inventarlo ni usar el número para llamadas sin confirmar.

Si luego se valida necesidad de formulario: nombre opcional, canal de respuesta y dato de contacto estrictamente necesarios; sin mensaje clínico libre, archivos, diagnóstico ni historial. Aviso de privacidad contextual, consentimiento aplicable, retención y responsable definidos, protección anti-spam accesible. Requisitos en [05](05-DESIGN-SYSTEM.md) y [11](11-ACCESSIBILITY-AND-QA.md).

## Medición con mínima información

**MVP recomendado sin analytics de terceros**, sin Meta Pixel, remarketing, session replay, heatmaps ni seguimiento entre sitios. Search Console agregado para SEO no requiere insertar un rastreador en cada visita.

Eventos opcionales posteriores, sujetos a revisión legal/técnica:

| Evento | Momento | Parámetros permitidos | No registrar |
|---|---|---|---|
| `contact_outbound` | Activación de enlace WhatsApp | ubicación genérica: hero/header/footer/floating; canal | URL completa, texto del mensaje, diagnóstico, servicio elegido, identidad |
| `contact_fallback` | Uso de alternativa aprobada | canal y ubicación genérica | teléfono/email de visitante |
| `navigation_action` | Uso de menú principal, si es necesario | destino por clase general: equipo/contacto/servicios | historial individual o ruta clínica detallada |

No autocapturar query strings, títulos/rutas de páginas clínicas, referrers de URL completa, IDs persistentes, IP cruda ni contenido de formularios. Aun “sin cookies” requiere evaluación de privacidad. Definir proveedor, tratamiento, retención mínima propuesta 30–90 días, acceso y exclusión de personal antes de activar.

Informe: clics agregados y disponibilidad operativa; no publicar una tasa “citas / clics” sin denominador confiable. La clínica puede contar solicitudes y citas en su sistema administrativo, sin transferir datos al website ni cruzar usuarios.

## QA específico

Validar dígitos y decodificación del borrador; app instalada/no instalada; Safari iOS, Chrome Android, desktop y navegadores internos sociales; retorno con botón atrás; ningún envío automático; enlace funcional con JS deshabilitado. Prueba manual hasta la pantalla de borrador, sin enviar a la clínica salvo autorización.

Aviso de crisis y recursos: [11](11-ACCESSIBILITY-AND-QA.md). Copy: [07](07-CONTENT-STRATEGY.md).
