import { useRef, useState } from 'react'
import { TW } from '../components/typewriter'
import { asset } from '../asset'
import arrowSm from '../assets/icons/arrow-right-sm.svg?raw'
import amazonLogo from '../assets/icons/amazon.svg?raw'
import prevSvg from '../assets/icons/carousel-prev.svg?raw'
import nextSvg from '../assets/icons/carousel-next.svg?raw'
import { Icon, Txt } from '../components/ui'
import { FinalCta } from '../components/sections'
import { BOOKS } from '../data/biblioteca'
import './Amazon.css'

/** Libros a la vista y que avanza cada flecha: dos páginas de cuatro */
const STEP = 4

/*
 * Libros de la Biblioteca Goberna que se compran en Amazon (#/amazon). No hay
 * pantalla del XD: el encabezado repite el de la Biblioteca y los libros van en
 * un carrusel de cuatro en cuatro, cada portada en su vitrina y con el enlace
 * dorado de la web. Sin precios: los de la web son en soles y Amazon cobra los suyos.
 */
export function Amazon() {
  const track = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false, progress: 0 })
  const onScroll = () => {
    const t = track.current
    if (!t) return
    const max = t.scrollWidth - t.clientWidth
    setEdge({ start: t.scrollLeft <= 2, end: t.scrollLeft >= max - 2, progress: max > 0 ? t.scrollLeft / max : 0 })
  }
  const go = (dir: number) => {
    const t = track.current
    const [a, b] = [t?.children[0], t?.children[1]] as (HTMLElement | undefined)[]
    if (t && a && b) t.scrollBy({ left: dir * STEP * (b.offsetLeft - a.offsetLeft), behavior: 'smooth' })
  }

  return (
    <main>
      <section className="sec" style={{ height: 700 }}>
        <div className="bg" style={{ left: 0, top: 0, width: 1920, height: 700, backgroundImage: `url(${asset('biblioteca-hero.webp')})` }} />
        <Txt x={1720} y={338} f="p" w={500} s={72} lh={80} up align="r" c="var(--ivory)" as="h1" className="tw-title">
          <TW text={'Nuestros libros,\nen Amazon'} />
        </Txt>
      </section>

      <section className="sec amz">
        <div className="amz__head">
          <Txt x={200} y={119} w={600} s={18} lh={22} ls={140} up c="var(--navy)">Biblioteca Goberna · Amazon</Txt>
          <Txt x={200} y={265} f="p" w={500} s={64} lh={71} c="var(--navy)" as="h2" className="tw-title">
            <span className="it gold"><TW text={'Ediciones físicas.\n'} /></span>
            <TW text="Disponibles en Amazon" />
          </Txt>
          <Txt x={1206} y={213} s={17} lh={32} ls={32} c="var(--ink)" width={514}>
            Elige un título y abre su página de compra en Amazon, en una pestaña nueva.
          </Txt>
          <Icon svg={amazonLogo} box={[1206, 300, 132.2, 39.8]} className="amz__logo" />
        </div>

        <ul ref={track} className="amz__track" aria-label="Libros de la Biblioteca Goberna en Amazon" onScroll={onScroll}>
          {BOOKS.map((b, i) => {
            const title = b.title.replace('\n', ' ')
            return (
              <li key={b.img} className="amz__book">
                <a className="amz__case" href={b.amazon} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden>
                  <img src={b.img} alt="" loading="lazy" decoding="async" />
                </a>
                <p className="amz__n">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="amz__title">{title}</h3>
                <a className="amz__link" href={b.amazon} target="_blank" rel="noopener noreferrer" aria-label={`Comprar ${title} en Amazon (se abre en una pestaña nueva)`}>
                  Comprar en Amazon
                  <span className="amz__link-ico" aria-hidden dangerouslySetInnerHTML={{ __html: arrowSm }} />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="amz__nav">
          <div className="amz__bar" aria-hidden>
            <span style={{ width: `${(STEP / BOOKS.length) * 100}%`, translate: `${edge.progress * (BOOKS.length / STEP - 1) * 100}% 0` }} />
          </div>
          <button type="button" className="amz__arrow" onClick={() => go(-1)} disabled={edge.start} aria-label="Libros anteriores" dangerouslySetInnerHTML={{ __html: prevSvg }} />
          <button type="button" className="amz__arrow" onClick={() => go(1)} disabled={edge.end} aria-label="Más libros" dangerouslySetInnerHTML={{ __html: nextSvg }} />
        </div>
      </section>

      <FinalCta />
    </main>
  )
}
