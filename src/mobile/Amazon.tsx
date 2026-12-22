import { asset } from '../asset'
import arrowSm from '../assets/icons/arrow-right-sm.svg?raw'
import { BOOKS } from '../data/biblioteca'
import { CategoryHero, FinalCta, Kicker, Svg, Title } from './ui'
import { flat } from './text'
import './amazon.css'

/** Libros que se compran en Amazon (#/amazon), en un carrusel que se desliza. Sin precios: Amazon cobra los suyos. */
export function Amazon() {
  return (
    <>
      <CategoryHero img={asset('biblioteca-hero.webp')} pos="20% 50%" title="Nuestros libros, en Amazon" />

      <section className="m-amz m-wrap">
        <Kicker>Biblioteca Goberna · Amazon</Kicker>
        <Title gold="Ediciones físicas." after=" Disponibles en Amazon" className="is-lib" />
        <p className="m-text" data-reveal>
          Elige un título y abre su página de compra en Amazon, en una pestaña nueva.
        </p>
      </section>

      <section className="m-amz__shelf">
        <ul className="m-amz__track" aria-label="Libros de la Biblioteca Goberna en Amazon">
          {BOOKS.map((b, i) => {
            const title = flat(b.title)
            return (
              <li key={b.img} className="m-amz__book">
                <a className="m-amz__case" href={b.amazon} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden>
                  <img src={b.img} alt="" loading="lazy" decoding="async" width={720} height={999} />
                </a>
                <p className="m-book__n">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="m-amz__title">{title}</h3>
                <a
                  className="m-amz__link" href={b.amazon} target="_blank" rel="noopener noreferrer"
                  aria-label={`Comprar ${title} en Amazon (se abre en una pestaña nueva)`}
                >
                  Comprar en Amazon
                  <Svg svg={arrowSm} className="m-amz__link-ico" />
                </a>
              </li>
            )
          })}
        </ul>
      </section>

      <FinalCta />
    </>
  )
}
