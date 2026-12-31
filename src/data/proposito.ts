/**
 * Bloque «El propósito» (observaciones del 30-dic-2026): una sola idea y tres
 * accesos a los productos, compartidos por escritorio y mobile.
 */
export const PURPOSE = {
  gold: 'Piezas que representan',
  rest: 'prestigio, distinción académica y legado.',
  links: [
    { title: 'Reconocimiento', text: 'Medallas, placas y trofeos.', cta: 'Ver colección', href: '#/medallas' },
    { title: 'Identidad', text: 'Pines y accesorios institucionales.', cta: 'Ver colección', href: '#/pines' },
    { title: 'Conocimiento', text: 'Libros y ediciones especiales.', cta: 'Explorar libros', href: '#/biblioteca' },
  ],
} as const
