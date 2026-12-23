/** Páginas del sitio (ver App.tsx). */
export type Page = 'inicio' | 'medallas' | 'pines' | 'biblioteca'

/* La dirección se ve siempre limpia (…/catalogo/): la ruta actual se guarda en
   el estado del historial, así "atrás", "adelante" y recargar siguen andando.
   Un enlace con ruta (…/catalogo/#/medallas/1) abre su pantalla y se limpia. */
const CAMBIO = 'cambio-de-ruta'

const guardar = (ruta: string, modo: 'pushState' | 'replaceState') =>
  history[modo]({ ruta }, '', location.pathname + location.search)

/** Si la dirección trae un hash, lo pasa al historial y lo borra de la barra. */
function limpiar() {
  if (location.hash) guardar(location.hash.startsWith('#/') ? location.hash : '#/', 'replaceState')
}

export function rutaActual(): string {
  limpiar()
  return (history.state as { ruta?: string } | null)?.ruta ?? '#/'
}

/** Va a una ruta (`#/medallas`). Si ya se está en ella, vuelve a su sección o arriba. */
export function irA(ruta: string, reemplazar = false) {
  if (ruta === rutaActual()) {
    const seccion = document.getElementById(ruta.split('/')[2] ?? '')
    if (seccion) seccion.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  guardar(ruta, reemplazar ? 'replaceState' : 'pushState')
  window.dispatchEvent(new Event(CAMBIO))
}

/** Avisa cuando cambia la ruta: por un enlace, por "atrás"/"adelante" o por un hash escrito a mano. */
export function escucharRuta(avisar: () => void) {
  window.addEventListener(CAMBIO, avisar)
  window.addEventListener('popstate', avisar)
  return () => {
    window.removeEventListener(CAMBIO, avisar)
    window.removeEventListener('popstate', avisar)
  }
}
