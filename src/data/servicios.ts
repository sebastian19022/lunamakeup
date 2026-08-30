export type Servicio = {
  nombre: string
  duracion: string
  precio: string
}

export type CategoriaServicios = {
  id: string
  etiqueta: string
  servicios: Servicio[]
}

// Datos reales, transcritos tal cual del catálogo de la marca — no inventar ni alterar precios.
export const categoriasServicios: CategoriaServicios[] = [
  {
    id: 'maquillaje',
    etiqueta: 'Maquillaje',
    servicios: [
      { nombre: 'Combo Quinceañera', duracion: '1h 30min', precio: 'RD$4,000' },
      { nombre: 'Maquillaje suave', duracion: '35 min', precio: 'RD$2,000' },
      { nombre: 'Maquillaje social', duracion: '45 min', precio: 'RD$2,500' },
      { nombre: 'Maquillaje glamuroso', duracion: '1h', precio: 'RD$3,000' },
      { nombre: 'Maquillaje de cobertura completa', duracion: '40 min', precio: 'RD$3,200' },
      { nombre: 'Maquillaje Boda', duracion: '1h', precio: 'RD$3,500' },
      { nombre: 'Maquillaje glamuroso completo', duracion: '1h 10min', precio: 'RD$3,500' },
      { nombre: 'Maquillaje de cumpleaños', duracion: '35 min', precio: 'RD$2,500' },
      { nombre: 'Maquillaje para embarazadas', duracion: '45 min', precio: 'RD$2,800' },
      { nombre: 'Maquillaje en la televisión', duracion: '40 min', precio: 'RD$3,500' },
      { nombre: 'Maquillaje piel madura', duracion: '35 min', precio: 'RD$3,000' },
      { nombre: 'Maquillaje de graduación', duracion: '40 min', precio: 'RD$2,500' },
    ],
  },
  {
    id: 'cejas-pestanas',
    etiqueta: 'Cejas y pestañas',
    servicios: [
      { nombre: 'Depilación con cera de cejas', duracion: '20 min', precio: 'RD$300' },
      { nombre: 'Pestañas por grupito', duracion: '35 min', precio: 'RD$700' },
      { nombre: 'Pestañas más tintado', duracion: '40 min', precio: 'RD$900' },
      { nombre: 'Depilación con navaja más tintado', duracion: '30 min', precio: 'RD$350' },
      { nombre: 'Depilación con cera más tintado de cejas', duracion: '35 min', precio: 'RD$500' },
    ],
  },
  {
    id: 'depilacion-cera',
    etiqueta: 'Depilación con cera',
    servicios: [
      { nombre: 'Depilación con cera de cejas', duracion: '20 min', precio: 'RD$300' },
      { nombre: 'Axilas', duracion: '20 min', precio: 'RD$400' },
      { nombre: 'Bozo', duracion: '15 min', precio: 'RD$250' },
      { nombre: 'Áreas Largas', duracion: '30 min', precio: 'RD$1,000' },
      { nombre: 'Áreas Cortas', duracion: '35 min', precio: 'RD$700' },
    ],
  },
  {
    id: 'peinado',
    etiqueta: 'Peinado',
    servicios: [
      { nombre: 'Postura de cola', duracion: '30 min', precio: 'RD$1,000' },
      { nombre: 'Ondas Pelo corto', duracion: '20 min', precio: 'RD$500' },
      { nombre: 'Ondas Pelo largo', duracion: '30 min', precio: 'RD$800' },
    ],
  },
  {
    id: 'clases',
    etiqueta: 'Clases',
    servicios: [
      { nombre: '8 Técnicas', duracion: '1h 30min', precio: 'RD$8,000' },
      { nombre: '14 Técnicas', duracion: '1h 30min', precio: 'RD$10,000' },
      { nombre: '20 Técnicas', duracion: '1h 30min', precio: 'RD$14,200' },
      { nombre: '26 Técnicas', duracion: '1h 30min', precio: 'RD$17,000' },
    ],
  },
]

export const enlaceAgenda = 'https://lunaq0z6.setmore.com/lunacastaneda'
