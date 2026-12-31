import logo from '../assets/icons/logo.svg'
import { Txt } from './ui'
import './Header.css'

/* Categorías por su nombre (observaciones del 30-dic-2026). `cx`: centro del texto; `hit`: x y ancho de la zona de clic */
const NAV = [
  { label: 'Medallas y reconocimientos', href: '#/medallas', cx: 955, hit: [790, 330] },
  { label: 'Pines distintivos', href: '#/pines', cx: 1240, hit: [1130, 220] },
  { label: 'Editorial Goberna', href: '#/biblioteca', cx: 1480, hit: [1370, 220] },
  { label: 'Contacto', href: '#contacto', cx: 1672, hit: [1602, 140] },
] as const

export function Header({ opacity, active }: { opacity: number; active?: string }) {
  return (
    <header className="header" style={{ ['--bg-op' as string]: opacity }}>
      <div className="header__inner">
        <a href="#/" className="header__logo" aria-label="Goberna — inicio">
          <img src={logo} alt="Goberna" width={186} height={46.76} />
        </a>
        <nav>
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className={`header__link ${active === n.href ? 'is-active' : ''}`}
              style={{ left: n.hit[0], width: n.hit[1] }}
            >
              <Txt x={n.cx - n.hit[0]} y={31} w={500} s={18} lh={22} ls={20} align="c" as="span">
                {n.label}
              </Txt>
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
