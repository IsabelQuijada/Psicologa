export const site = {
  title: "Atención psicológica en Guadalajara",
  location: "Guadalajara, Jalisco",
  review: true,
  contact: {
    display: "+52 33 1150 0912",
    international: "523311500912",
    message: "Hola, me gustaría consultar información y disponibilidad para una cita.",
  },
  social: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/psicologajakydiaz/" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/PsicJaquelineDiaz/" },
  ],
} as const;

export const navigation = [
  { href: "/", label: "Inicio" },
  { href: "/servicios/", label: "Servicios" },
  { href: "/equipo/", label: "Equipo" },
  { href: "/contacto/", label: "Contacto" },
] as const;
