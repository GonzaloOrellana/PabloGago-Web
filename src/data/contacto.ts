const WHATSAPP_MENSAJE = [
  "Hola Pablo, quisiera reservar un turno.",
  "Nombre y apellido: ",
  "Edad: ",
  "Motivo de consulta: ",
].join("\n");

export const WHATSAPP_URL = `https://wa.me/5491156426761?text=${encodeURIComponent(WHATSAPP_MENSAJE)}`;
