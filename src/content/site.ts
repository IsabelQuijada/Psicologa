export interface Professional {
  id: string;
  name: string;
  initials: string;
  note: string;
}
export const professionals: Professional[] = [
  { id: "jaqueline", name: "Jaqueline Diaz", initials: "JD", note: "Presentación, formación y alcance de atención pendientes de validación." },
  { id: "john", name: "John Smith", initials: "JS", note: "Nombre público, presentación y formación pendientes de confirmación." },
];
export const steps = [
  { title: "Haz tus preguntas", text: "Consulta información y disponibilidad por WhatsApp. No necesitas compartir tu historia clínica." },
  { title: "Conoce las opciones", text: "Pregunta por profesionales, modalidades, costos y condiciones antes de tomar una decisión." },
  { title: "Confirma tu cita", text: "Enviar un mensaje no reserva un horario. La fecha y las condiciones se acuerdan directamente." },
];
export const faqs = [
  { id: "cita", question: "¿Cómo puedo solicitar una cita?", answer: "Puedes escribir al WhatsApp de contacto para consultar disponibilidad. El envío del mensaje no confirma una cita; es necesaria una confirmación directa." },
  { id: "costo", question: "¿Dónde consulto los costos y la duración?", answer: "Pregunta por el costo, la duración y las condiciones correspondientes a la atención que te interesa. Esta información todavía está pendiente de validación para el sitio." },
  { id: "datos", question: "¿Necesito contar mi situación por WhatsApp?", answer: "Para una primera consulta de información, evita enviar diagnósticos, estudios o detalles de salud. Puedes comenzar preguntando por disponibilidad y condiciones." },
  { id: "modalidad", question: "¿Qué servicios y modalidades están disponibles?", answer: "El catálogo de servicios y las modalidades de cada profesional están pendientes de confirmación. Consulta la disponibilidad actual antes de solicitar una cita." },
  { id: "urgencia", question: "¿Este WhatsApp atiende emergencias?", answer: "No es un canal de emergencias ni garantiza respuesta inmediata. Ante una emergencia llama al 911. En México también puedes contactar a Línea de la Vida: 800 911 2000." },
];
