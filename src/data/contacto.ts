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

/** WhatsApp de ventas con el mensaje ya escrito (y el enlace al catálogo al final). */
export const whatsapp = (text: string) =>
  `https://api.whatsapp.com/send?phone=51970356062&text=${encodeURIComponent(`${text} https://grupogoberna.com/catalogo/`)}`

/** Botón flotante de WhatsApp y cierre de cada página. */
export const WHATSAPP_URL = whatsapp('Hola, quiero más información de los productos de colección de Goberna.')

/** «Solicitar información» de una pieza: WhatsApp con su nombre (pedido del 23-dic-2026). */
export const askPiece = (name: string) => whatsapp(`Hola, quiero más información de la pieza «${name}».`)
