// ============================================================
//  CLIENTE: Barbería Dianoia (Burgos) — borrador para la demo
//  Fuentes: ficha de Google Maps (capturas de mezia, 2026-12-23)
//  y su web de reservas barberiadianoia.pidecita.app.
//  PENDIENTE DE CONFIRMAR: ver comentarios "PENDIENTE".
// ============================================================
window.NEGOCIO = {
  nombre: "Barbería Dianoia",
  lema: "Pelo en orden, vida en orden.",
  ciudad: "Burgos",
  direccion: "C. Francisco Salinas 31 bis, 09003 Burgos",
  mapsUrl: "https://maps.app.goo.gl/W7zgxHKMENko1FRR9",
  // PENDIENTE: enlace directo de reseña (el dueño lo saca en su Perfil de
  // Empresa → "Pedir reseñas"). Mientras, la ficha de Maps.
  resenaUrl: "https://maps.app.goo.gl/W7zgxHKMENko1FRR9",
  telefono: "641 96 94 29",
  whatsapp: "34641969429", // PENDIENTE: confirmar que usa WhatsApp en ese número
  instagram: "", // PENDIENTE: no encontrado
  // Ya tienen reservas online: los botones de cita van aquí.
  reservaUrl: "https://barberiadianoia.pidecita.app",
  // Web de prueba en GitHub Pages (los QR de las placas usan esta URL)
  urlPublica: "https://meziane-ouakli.github.io/barberia-dianoia",

  // Colores del rótulo: azul marino con letras blancas y el poste rojo.
  colores: {
    base: "#17245e",
    acento: "#d3202f",
    claro: "#ffffff",
  },

  // PENDIENTE: solo se conoce el jueves (10:00–20:30). El resto es provisional.
  horario: [
    { dias: "Lunes a viernes", d: [1, 2, 3, 4, 5], h: ["10:00", "20:30"] },
    { dias: "Sábado", d: [6], h: null },
    { dias: "Domingo", d: [0], h: null },
  ],

  aviso: "",

  hoja: { servicios: "", horario: "", datos: "" },

  // Precios de su web de reservas (duraciones no publicadas).
  servicios: [
    { categoria: "Cortes", servicio: "Corte de pelo", descripcion: "Corte limpio y acabado diario", minutos: 0, precio: 14 },
    { categoria: "Barba", servicio: "Barba", descripcion: "Perfilado preciso y arreglo cuidado", minutos: 0, precio: 12 },
    { categoria: "Combos", servicio: "Corte + barba", descripcion: "Servicio completo en una visita", minutos: 0, precio: 22 },
    { categoria: "Extras", servicio: "Cejas", descripcion: "Repaso final para cerrar el look; se añade a cualquier servicio", minutos: 0, precio: 1, suplemento: true },
  ],
};
