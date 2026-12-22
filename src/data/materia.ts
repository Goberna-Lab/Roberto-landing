import { asset } from '../asset'

/*
 * Materia & oficio: las 6 fotos de la grilla en orden de lectura (fila de
 * arriba y fila de abajo, de izquierda a derecha). Las celdas son cuadradas y
 * las fotos no: `pos` (object-position) encuadra la medalla dentro de la celda
 * y deja fuera las marcas de agua de las esquinas (03 y 04).
 * Reemplazan a materia.webp y sus recortes (pedido del 22-dic-2026).
 */
export type MateriaPhoto = { src: string; alt: string; pos: string }

export const MATERIA: MateriaPhoto[] = [
  { src: asset('materia-01.webp'), alt: 'Medalla Consultor Político Internacional, en plata, en su estuche', pos: 'center 60%' },
  { src: asset('materia-02.webp'), alt: 'Medalla Especialista en Operaciones Clandestinas en su estuche', pos: 'center 60%' },
  { src: asset('materia-03.webp'), alt: 'Medalla de bronce Consultor Político Empresarial en su estuche', pos: '60% center' },
  { src: asset('materia-04.webp'), alt: 'Medallas Asesor Presidencial en sus estuches', pos: '37% center' },
  { src: asset('materia-05.webp'), alt: 'Medalla Asesor Presidencial en su estuche', pos: 'center 60%' },
  { src: asset('materia-06.webp'), alt: 'Tres medallas Goberna en sus estuches', pos: 'center' },
]
