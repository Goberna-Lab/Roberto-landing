import { useEffect, useState } from 'react'
import whatsapp from '../assets/icons/whatsapp.svg?raw'
import { WHATSAPP_URL } from '../data/contacto'
import './WhatsAppFloat.css'

/** Cuánto antes del final de la página sube el botón (px de ventana). */
const END_ZONE = 160

/**
 * Botón flotante de WhatsApp, abajo a la derecha en escritorio y en móvil.
 * Vive fuera del lienzo escalado (.page) para medir siempre lo mismo. Al llegar
 * al final sube para no tapar «volver arriba», que está en esa misma esquina.
 */
export function WhatsAppFloat() {
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const root = document.documentElement
      setAtEnd(innerHeight + scrollY >= root.scrollHeight - END_ZONE)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check) }
    check()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <a
      className={`wa-float ${atEnd ? 'is-raised' : ''}`}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp (se abre en una pestaña nueva)"
    >
      <span className="wa-float__ico" aria-hidden dangerouslySetInnerHTML={{ __html: whatsapp }} />
    </a>
  )
}
