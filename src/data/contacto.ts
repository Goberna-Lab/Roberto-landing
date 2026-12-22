/** Correo de "Solicitar información" (pendiente de confirmar el definitivo, ver README). */
export const MAIL = 'informes@goberna.pe'

/** Enlace mailto con asunto, p. ej. el nombre de la pieza consultada. */
export const mailto = (subject = 'Solicitud de información — Colección Goberna') =>
  `mailto:${MAIL}?subject=${encodeURIComponent(subject)}`

/**
 * «Descargar catálogo PDF» oculto en toda la web mientras no se confirme si va
 * (pedido del 22-dic-2026). Para volver a mostrarlo: `true`.
 */
export const SHOW_CATALOG = false

/** Botón flotante de WhatsApp: número de ventas con el mensaje ya escrito. */
export const WHATSAPP_URL =
  'https://api.whatsapp.com/send?phone=51970356062&text=Hola%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n%20de%20los%20productos%20de%20colecci%C3%B3n%20de%20Goberna.%20https%3A%2F%2Fgrupogoberna.com%2Fcatalogo%2F'
