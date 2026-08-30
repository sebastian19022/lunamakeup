export type Testimonio = {
  nombre: string
  usuario: string | null
  tiempo: string | null
  texto: string
  foto: string
}

// Contenido y autoría reales, tomados de comentarios en Instagram — no inventar ni alterar.
export const testimonios: Testimonio[] = [
  {
    nombre: 'Deysi Martínez',
    usuario: 'deysi.martinez.7311',
    tiempo: '3 sem',
    texto: 'Mujeres se la recomiendo, la chica la hace muy bien y da un trato excelente 10 de 10',
    foto: 'assets/testimonios/testimonio-01-deysi.jpeg',
  },
  {
    nombre: 'Yandraya',
    usuario: 'yandrayafreisy',
    tiempo: '4 d',
    texto: 'Hoy fui y me encantó 💕 fue mejor de lo que pensaba',
    foto: 'assets/testimonios/testimonio-02-yandraya.jpeg',
  },
  {
    nombre: 'Vianca',
    usuario: 'vianca_estilo',
    tiempo: '1 sem',
    texto: 'Esta chica es el final 10/10 🥰',
    foto: 'assets/testimonios/testimonio-03-vianca.jpeg',
  },
  {
    nombre: 'Clienta anónima',
    usuario: null,
    tiempo: null,
    texto:
      'La recomiendo totalmente, tiene unas manos Dios la bendiga. Su trato y calidad como persona, ella y su esposo. Dios me bendiga esta pareja y que llueva más bendiciones sobre ellos ❤️',
    foto: 'assets/testimonios/testimonio-04-anonimo.jpeg',
  },
]
