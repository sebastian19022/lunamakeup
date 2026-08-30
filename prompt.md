# LUNA MAKE-UP ARTIST — Landing Page de Lujo

## 0. Cómo usar este documento

Este `prompt.md` es el brief completo para construir, con Claude Code, la landing page del negocio **LUNA MAKE-UP ARTIST**. Todas las imágenes reales del negocio ya están incluidas en la carpeta `assets/` de este mismo paquete, organizadas por uso. Úsalas tal cual — no generes ni sustituyas imágenes de stock.

**Skills a utilizar en este proyecto (ya instaladas):**

Usa las skills instaladas **UI UX PROMAX**, **Emil Kowalski** y **Frontend Design** para este proyecto:

- **UI UX PROMAX** → dirección visual general, layout, tipografía, jerarquía, sistema de color.
- **Emil Kowalski** → animaciones, micro-interacciones, easing, transiciones y el efecto de profundidad/parallax con el mouse.
- **Frontend Design** → sistema de diseño distintivo: paleta con propósito, tipografía con personalidad y carácter, y asegurar que el sitio no se sienta genérico ni de plantilla.

Antes de escribir código: arma un mini plan de diseño (paleta con hex exactos, tipografías, concepto de layout por sección) y revísalo contra este brief para confirmar que no se ve como un default genérico (fondo crema + serif + terracota, tarjetas SaaS redondeadas idénticas, eyebrows en mayúsculas, "→" al final de los botones, etc.). Solo entonces empieza a construir.

---

## 1. El negocio

- **Nombre / marca:** LUNA — Make-up Artist
- **Instagram:** [@luna_ink_rd](https://www.instagram.com/luna_ink_rd/) — 75 publicaciones, 1,428 seguidores
- **Especialidad (bio real de Instagram):** Maquilladora. Micropigmentación y Neutralización, Depilación con cera, Pestañas, Peinado.
- **Ubicación:** Santo Domingo, República Dominicana (coordenadas exactas en la sección 7).
- **Tono de marca:** femenino, elegante, cálido, profesional pero cercano — no clínico, no frío. Las clientas reales hablan de "manos de Dios", trato excelente, resultados que superan lo esperado. Ese calor humano debe sentirse en la escritura del sitio, no solo en las fotos.
- **Idioma del sitio:** español (República Dominicana / neutro LatAm), sin traducir a otros idiomas.

La imagen de marca es de **alta gama**: uniforme negro con logo bordado "MAKE-UP LUNA ARTIST", trabajo de precisión (micropigmentación de cejas, lifting de pestañas, lip blush), fotografía de producto profesional. El sitio debe transmitir ese mismo nivel: **debe verse y sentirse como una landing que costó 30,000 dólares**, no una plantilla gratuita.

---

## 2. Assets incluidos (usar exactamente estos archivos)

Toda la carpeta `assets/` viaja junto a este `prompt.md`. Estructura:

```
assets/
├── hero/
│   ├── hero-principal.png          → Foto vertical de Luna sosteniendo el equipo de
│   │                                  micropigmentación (pluma/dermógrafo), guante negro,
│   │                                  uniforme LUNA. Foto insignia de la marca.
│   │                                  USO: Hero principal (primera sección del sitio).
│   └── hero-servicios.png          → Foto vertical de Luna de brazos cruzados, uniforme
│                                      LUNA negro, mirada segura y profesional.
│                                      USO: Hero de la sección de Servicios / Agenda tu cita.
│
├── marca-referencia/
│   └── instagram-perfil-referencia.png
│                                    → Captura del perfil de Instagram @luna_ink_rd
│                                      (75 publicaciones, 1,428 seguidores, bio de servicios).
│                                      SOLO como referencia de datos (seguidores, bio, handle).
│                                      NO mostrar la captura cruda en el sitio: úsala para
│                                      construir un bloque de prueba social con esos datos
│                                      reales, diseñado a la altura del resto del sitio.
│
├── trabajos-loop/                  → Fotos reales de clientas después de su servicio,
│   ├── clienta-01.jpeg               listas para el LOOP INFINITO (marquee) descrito en
│   ├── clienta-02.jpeg               la sección 5.3. Son 6 fotos, todas en formato retrato.
│   ├── clienta-03.jpeg               USO: sección "Trabajos Realizados".
│   ├── clienta-04.jpeg
│   ├── clienta-05.jpeg
│   └── clienta-06.jpeg
│
├── portafolio-detalle/             → Close-ups de precisión del trabajo de micropigmentación.
│   ├── detalle-cejas-pestanas.jpeg   Incluye antes/después en circle-crop (ya vienen editadas
│   └── detalle-labios.jpeg           así por la propia Luna — respeta ese estilo si las usas
│                                      a tamaño grande, o recórtalas limpio si las integras en
│                                      un grid nuevo).
│                                      USO: galería de detalle / resultados de micropigmentación.
│
├── testimonios/                    → Capturas reales de comentarios de Instagram (con
│   ├── testimonio-01-deysi.jpeg      nombre de usuaria, texto y corazón "del autor").
│   ├── testimonio-02-yandraya.jpeg   USO: sección de Testimonios. Se puede usar la imagen
│   ├── testimonio-03-vianca.jpeg     recortada dentro de una tarjeta con tu propio diseño,
│   └── testimonio-04-anonimo.jpeg    o extraer el texto y re-tipografiarlo — decide lo que
│                                      luzca más premium, pero el contenido/autoría es real
│                                      y no debe inventarse ni alterarse.
│
└── servicios-referencia/           → Capturas de precios reales tomadas de la app de citas.
    ├── servicios-peinado.png         SOLO como fuente de datos: los precios y duraciones ya
    ├── servicios-maquillaje.png      están transcritos en la sección 4 de este documento.
    ├── servicios-depilacion-cera.png No mostrar estas capturas en el sitio — construir tablas
    ├── servicios-cejas-pestanas.png  de precios propias, con el sistema visual del sitio.
    └── servicios-clases.png
```

**Regla de oro:** las fotos de personas (hero, loop de clientas, detalle, testimonios) son las protagonistas del sitio — no las opaques con overlays oscuros pesados, filtros raros o recortes agresivos que corten mal la cara. Trátalas como lo haría una revista de belleza de alta gama.

---

## 3. Sistema de color

Colores de marca (hex exactos, no aproximar):

| Rol | Hex | Uso |
|---|---|---|
| Primario (rosa principal) | `#d9a8a3` | Fondos hero, acentos, botones sobre fondo oscuro |
| Secundario (rosa oscuro / terracota) | `#c4786a` | Fondos hero alternos, hovers, degradados |
| Oscuro (texto / recuadros) | `#121011` | Texto principal, fondos de sección oscuros, footer |

**Reglas de degradado:** los dos rosas (`#d9a8a3` → `#c4786a`) deben combinarse en degradados suaves y direccionales (nunca un gradiente genérico de esquina a esquina sin razón — dale una dirección que acompañe la composición: diagonal siguiendo el gesto de una foto, radial detrás de un rostro, etc.). No uses ningún rosa que no derive de esta pareja de colores — nada de rosas neón, pasteles random, ni magentas.

`#121011` no es "negro puro": es un negro cálido con leve peso rosado. Úsalo para texto sobre fondos claros, para recuadros/tarjetas oscuras, y como fondo completo en las secciones oscuras descritas abajo. Sobre `#121011`, el texto y acentos en los rosas de marca deben tener suficiente contraste (usa una variante más clara del primario si hace falta para accesibilidad, pero mantente dentro de la misma familia).

Blanco (`#FFFFFF` o un blanco cálido cercano, ej. `#FBF8F7`) se usa en las secciones "blancas" descritas en la sección 5, siempre con texto en `#121011` y acentos en los rosas.

**No** por defecto: uses el crema genérico tipo `#F4F1EA` con acento terracota tipo `#D97757` — ese patrón es un cliché de IA y además no es la paleta de esta marca. Cíñete estrictamente a los tres colores de arriba y sus variantes tonales.

---

## 4. Catálogo de servicios (datos reales — transcribir tal cual, no inventar precios)

Organiza esto en un sistema de categorías/tabs o acordeón elegante, no como una lista plana. Moneda: pesos dominicanos (RD$).

### Maquillaje
| Servicio | Duración | Precio |
|---|---|---|
| Combo Quinceañera | 1h 30min | RD$4,000 |
| Maquillaje suave | 35 min | RD$2,000 |
| Maquillaje social | 45 min | RD$2,500 |
| Maquillaje glamuroso | 1h | RD$3,000 |
| Maquillaje de cobertura completa | 40 min | RD$3,200 |
| Maquillaje Boda | 1h | RD$3,500 |
| Maquillaje glamuroso completo | 1h 10min | RD$3,500 |
| Maquillaje de cumpleaños | 35 min | RD$2,500 |
| Maquillaje para embarazadas | 45 min | RD$2,800 |
| Maquillaje en la televisión | 40 min | RD$3,500 |
| Maquillaje piel madura | 35 min | RD$3,000 |
| Maquillaje de graduación | 40 min | RD$2,500 |

### Cejas y pestañas (incluye micropigmentación de cejas)
| Servicio | Duración | Precio |
|---|---|---|
| Depilación con cera de cejas | 20 min | RD$300 |
| Pestañas por grupito | 35 min | RD$700 |
| Pestañas más tintado | 40 min | RD$900 |
| Depilación con navaja más tintado | 30 min | RD$350 |
| Depilación con cera más tintado de cejas | 35 min | RD$500 |

### Depilación con cera
| Servicio | Duración | Precio |
|---|---|---|
| Depilación con cera de cejas | 20 min | RD$300 |
| Axilas | 20 min | RD$400 |
| Bozo | 15 min | RD$250 |
| Áreas Largas | 30 min | RD$1,000 |
| Áreas Cortas | 35 min | RD$700 |

### Peinado
| Servicio | Duración | Precio |
|---|---|---|
| Postura de cola | 30 min | RD$1,000 |
| Ondas Pelo corto | 20 min | RD$500 |
| Ondas Pelo largo | 30 min | RD$800 |

### Clases / Formación (cursos de técnicas para maquilladoras)
| Servicio | Duración | Precio |
|---|---|---|
| 8 Técnicas | 1h 30min | RD$8,000 |
| 14 Técnicas | 1h 30min | RD$10,000 |
| 20 Técnicas | 1h 30min | RD$14,200 |
| 26 Técnicas | 1h 30min | RD$17,000 |

### Micropigmentación (servicio insignia — sin precio publicado)
La bio de Instagram y las fotos de portafolio (cejas en polvo/microblading, lip blush) confirman que **Micropigmentación y Neutralización** es un servicio real y central de la marca, pero no hay lista de precios capturada para él. Trátalo como el servicio "hero" del catálogo: dale presencia visual fuerte usando `detalle-cejas-pestanas.jpeg` y `detalle-labios.jpeg`, pero en vez de un precio fijo usa una llamada a "Agenda tu valoración" o "Consultar disponibilidad" que lleve al botón de agendar (sección 6). No inventes un precio.

---

## 5. Estructura de secciones

El sitio es de una sola página larga (long-form landing) con navegación ancla. Cada sección "hero-like" (full-bleed, gran formato) debe sentirse **viva**: fondo con degradado animado sutil, textura, o elemento en movimiento lento — no un fondo de color plano estático.

Distribución de color por sección (mezcla obligatoria de tonos, como pidió la marca):

1. **Hero Principal** — fondo en degradado del rosa primario hacia el secundario (`#d9a8a3` → `#c4786a`), usando `hero/hero-principal.png`. Es la primera impresión: nombre de la marca, una línea de posicionamiento (no genérica — que hable de precisión, transformación, manos expertas), y CTA secundario hacia "Ver servicios". Aquí es donde más se debe notar el efecto de profundidad/parallax con el mouse (Emil Kowalski).

2. **Sobre Luna** — fondo **blanco/crudo cálido**, texto en `#121011`. Bio corta basada en la información real (maquilladora, especialista en micropigmentación, pestañas, cejas, cera), acompañada de cifras reales como prueba social (1,428 seguidores, cientos de clientas atendidas) presentadas con tipografía protagonista, no como iconitos de stock.

3. **Hero de Servicios** — fondo en el rosa **secundario/oscuro** (`#c4786a`, puede degradar hacia `#121011` en un borde para dar profundidad), usando `hero/hero-servicios.png`. Aquí va el **botón "Agenda tu cita aquí"**, ver sección 6. Este hero debe sentir urgencia y deseo sin ser agresivo — es la sección bisagra entre "mirar" y "actuar".

4. **Catálogo de servicios** — fondo blanco/crudo con acentos rosa, tablas de precios de la sección 4 en un sistema de tabs o acordeón (Maquillaje / Cejas y pestañas / Depilación / Peinado / Clases). Cada cambio de tab debe animar con una transición suave, no un corte brusco.

5. **Trabajos Realizados — loop infinito** (ver detalle completo en 5.3 más abajo) — fondo **oscuro** (`#121011`), para que las fotos de las clientas resalten como en una vitrina. Encabezado breve tipo "Resultados reales, clientas reales".

6. **Detalle de precisión (micropigmentación)** — fondo con degradado del rosa primario, usando `detalle-cejas-pestanas.jpeg` y `detalle-labios.jpeg` a gran formato, con texto sobrio explicando la técnica (tintado + pestañas por grupito, lip blush). Esta sección vende la habilidad técnica de Luna.

7. **Testimonios** — fondo blanco/crudo. Las 4 capturas reales convertidas en tarjetas de testimonio con diseño propio (nombre de usuaria, texto, fecha relativa "3 sem", corazón "del autor" tal como aparece en Instagram — es una prueba social genuina, mantenla fiel).

8. **CTA final — Agenda tu cita** — fondo **negro** (`#121011`) puro y dramático. Texto principal en el rosa primario (`#d9a8a3`). El botón de agendar cita en este bloque debe ser un recuadro sólido en el rosa de marca (ver sección 6) — es el cierre del argumento de venta, debe sentirse inevitable, no otra repetición del CTA anterior.

9. **Ubicación** — fondo blanco/crudo con el mapa embebido (sección 7) dentro de un marco con acento rosa, más dirección/zona y quizás horario si se puede inferir razonablemente (si no hay dato real de horario, no inventar uno específico — usar lenguaje como "Agenda en línea, respondemos rápido por Instagram").

10. **Footer** — fondo negro (`#121011`), enlace a Instagram @luna_ink_rd, repetición discreta del botón de agendar cita, créditos mínimos.

### 5.1 Reparto de heros por color (checklist rápido)
- Rosa primario: Hero Principal (sección 1), Detalle de precisión (sección 6)
- Rosa oscuro/secundario: Hero de Servicios (sección 3)
- Negro `#121011`: Trabajos Realizados loop (sección 5), CTA final (sección 8), Footer (sección 10)
- Blanco/crudo: Sobre Luna (2), Catálogo (4), Testimonios (7), Ubicación (9)

### 5.2 Tipografía y escritura
- Máximo dos familias tipográficas (una de display/titulares con carácter propio — que hable de belleza y precisión sin caer en script cursivo cliché de "beauty salon"; una de texto, legible en párrafos cortos).
- Nada de eyebrows en mayúsculas tipo "SERVICIOS —"; nada de "→" al final de los botones; nada de acentuar una sola palabra del titular con cursiva/color.
- Botones con verbo de acción claro en español natural: "Agenda tu cita", "Ver servicios", "Escríbenos" — no "Submit" ni "Book now".
- Copy en español dominicano cálido, directo, sin relleno corporativo.

### 5.3 Loop infinito de clientas (marquee) — especificación técnica
- Usa las 6 imágenes de `assets/trabajos-loop/`.
- Movimiento continuo, sin cortes, **de derecha a izquierda** (las fotos se desplazan hacia la izquierda) — loop perfecto (duplica el set de imágenes para que el ciclo sea invisible, técnica estándar de marquee infinito).
- Velocidad **lenta y elegante** (no un ticker de noticias) — cada imagen debe sentirse como que se puede apreciar mientras pasa. Piensa 40–60s por ciclo completo, ajustable, nunca menos de ~25s.
- Al pasar el mouse sobre una foto individual, esta puede resaltar levemente (escala sutil, sombra) sin romper el flujo del resto del loop; pausar el loop completo al hover es aceptable si se siente intencional y no torpe.
- Las fotos deben mantener proporción retrato consistente, con bordes/esquinas tratados con el mismo lenguaje visual del resto del sitio (define un radio de esquina propio del sistema, no el default de cualquier librería de UI).
- Debe funcionar igual de bien en mobile (ancho de tarjeta menor, misma lógica de loop).

---

## 6. Botón de agendar cita

- Texto del botón: **"Agenda tu cita aquí"**
- Enlace (abrir en nueva pestaña): `https://lunaq0z6.setmore.com/lunacastaneda`
- Debe aparecer como mínimo en: Hero de Servicios (sección 3), CTA final (sección 8), y idealmente fijo/discreto en el header o como botón flotante en mobile para que nunca esté a más de un scroll de distancia.
- Variantes de color según el fondo de la sección donde vive:
  - Sobre fondo rosa oscuro (Hero Servicios): botón en blanco o en `#121011` con texto en rosa/blanco — el que dé mejor contraste y jerarquía.
  - Sobre fondo negro (CTA final): botón sólido en el rosa primario `#d9a8a3` con texto en `#121011`.
- El botón debe tener una micro-interacción propia al hover/tap (no solo un cambio de color plano) — coherente con la dirección de animación de Emil Kowalski descrita abajo.

---

## 7. Ubicación (Google Maps)

Incluir el iframe real proporcionado por la marca, dentro de una sección con marco/tratamiento visual propio (no pegarlo "pelado" sin diseño alrededor):

```html
<iframe
  src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3783.039878014439!2d-69.91117492480817!3d18.527099982567687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTjCsDMxJzM3LjYiTiA2OcKwNTQnMzEuMCJX!5e0!3m2!1ses-419!2sdo!4v1788127580849!5m2!1ses-419!2sdo"
  width="600"
  height="450"
  style="border:0;"
  allowfullscreen=""
  loading="lazy"
  referrerpolicy="strict-origin-when-cross-origin">
</iframe>
```

Hazlo responsive (envuélvelo en un contenedor con aspect-ratio en vez de dejar el width/height fijos de 600×450), y dale las esquinas/tratamiento visual del resto del sitio.

---

## 8. Animación y movimiento (dirección "Emil Kowalski")

Principio general: **todo dura más de lo que un default cualquiera duraría.** Nada de transiciones de 150–200ms tipo "snap" de librería de componentes. Esto es una landing de lujo: el movimiento debe sentirse como seda, con intención y peso.

Lineamientos concretos:
- Easing personalizado (curvas cubic-bezier con salida suave, nada de `ease` o `linear` genérico de navegador). Piensa en curvas tipo `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out) o similares, consistentes en todo el sitio.
- Duraciones de referencia (ajustables, pero como piso mínimo, nunca más rápido que esto):
  - Micro-interacciones (hover de botón, ícono): ≥ 400ms
  - Transiciones de estado (cambio de tab, apertura de acordeón): ≥ 600ms
  - Entradas de sección al hacer scroll: ≥ 900ms–1.2s, con easing de salida suave
  - Transición del hero principal al cargar la página: puede ser la secuencia más larga y orquestada del sitio (1.5–2.5s), un único momento "wow" bien coreografiado — no repitas ese nivel de espectáculo en cada sección.
- Efecto de profundidad/parallax con el mouse: al menos en el Hero Principal (y opcionalmente en el Hero de Servicios y en la sección de Detalle de precisión), los elementos deben reaccionar sutilmente al movimiento del cursor, dando sensación de capas/profundidad — desplazamiento pequeño y suave, nunca brusco ni mareante.
- Sigue el principio de "un solo momento orquestado por sección" en vez de saturar cada tarjeta con fade-in + slide-up genérico simultáneo — elige con intención qué anima y por qué.
- Respeta `prefers-reduced-motion`: cuando esté activo, reduce o elimina el parallax y las animaciones no esenciales, sin romper la usabilidad.
- El loop de clientas (sección 5.3) es la excepción de "movimiento continuo no disparado por el usuario" — es intencional y forma parte del concepto, no un adorno.

---

## 9. Estándar de calidad ("landing de $30,000")

- Responsive impecable desde 360px de ancho hasta desktop grande — probar especialmente el loop infinito, las tablas de precios y el mapa en mobile.
- Contraste de texto accesible (AA mínimo) en todas las combinaciones de color definidas en la sección 3, incluso sobre las fotos (usar scrims/degradados sutiles detrás del texto cuando haga falta, no cajas planas genéricas).
- Foco de teclado visible en todos los elementos interactivos (botones, enlaces, tabs del catálogo).
- Imágenes optimizadas (peso razonable, lazy loading donde aplique) sin perder nitidez en las fotos hero.
- Sin lorem ipsum ni placeholders visibles en la versión final — todo el copy debe estar terminado, en español, con la voz de marca descrita en la sección 1.
- Sin elementos de "plantilla genérica": revisar contra la lista de clichés de IA (fondo crema + terracota #D97757, tarjetas SaaS idénticas con la misma sombra gris, eyebrows en mayúsculas, flechas "→" en botones, numeración 01/02/03 donde el contenido no es realmente una secuencia).

---

## 10. Checklist final (Claude Code debe verificar esto antes de dar el proyecto por terminado)

- [ ] Los tres colores de marca (`#d9a8a3`, `#c4786a`, `#121011`) están implementados exactamente en hex, sin sustituciones aproximadas.
- [ ] Existen degradados entre `#d9a8a3` y `#c4786a` en al menos los heros correspondientes (no en todo el sitio de forma indiscriminada).
- [ ] Hay al menos una sección con fondo rosa primario, una con fondo rosa oscuro/secundario, dos o más con fondo negro `#121011` (incluyendo obligatoriamente el CTA final), y varias secciones en blanco/crudo — según el reparto de la sección 5.1.
- [ ] El botón "Agenda tu cita aquí" enlaza exactamente a `https://lunaq0z6.setmore.com/lunacastaneda`, abre en nueva pestaña, y aparece tanto en el Hero de Servicios como en el CTA final.
- [ ] El botón de agendar, en el bloque CTA final sobre fondo negro, es un recuadro sólido en el rosa de marca con texto oscuro legible.
- [ ] El loop de clientas usa las 6 imágenes de `trabajos-loop/`, se mueve de derecha a izquierda, es infinito y sin cortes visibles, y su velocidad es lenta/elegante (no un ticker rápido).
- [ ] El mapa de Google (iframe de la sección 7) está embebido con las coordenadas exactas dadas, es responsive, y vive dentro de un tratamiento visual propio del sitio.
- [ ] Las tablas de precios reflejan exactamente los datos de la sección 4 — ningún precio o duración inventado o alterado.
- [ ] La micropigmentación aparece como servicio insignia sin precio fijo inventado, con CTA hacia agendar/consultar.
- [ ] Los 4 testimonios reales están presentes con su autoría real, no inventados ni modificados.
- [ ] Todas las animaciones/transiciones cumplen los mínimos de duración de la sección 8 (nada se siente "rápido" o tipo default de componente).
- [ ] Hay efecto de parallax/profundidad con el mouse en el Hero Principal como mínimo.
- [ ] `prefers-reduced-motion` está contemplado.
- [ ] El sitio es responsive desde 360px, con foco de teclado visible y contraste AA.
- [ ] Todo el copy está en español, terminado, sin lorem ipsum, con la voz de marca (cálida, profesional, sin relleno corporativo).
- [ ] No hay clichés visuales genéricos de IA (crema + terracota #D97757, tarjetas SaaS idénticas, eyebrows en mayúsculas, flechas "→", numeración 01/02/03 sin que sea una secuencia real).
- [ ] Las capturas de `marca-referencia/` y `servicios-referencia/` NO aparecen crudas en el sitio final — solo se usaron como fuente de datos.

---

## 11. Notas técnicas abiertas

No se impone un stack específico: si las skills instaladas (UI UX PROMAX / Emil Kowalski / Frontend Design) ya tienen convenciones propias de stack o estructura de proyecto, esas convenciones tienen prioridad sobre cualquier sugerencia de aquí. Como referencia general razonable si hace falta decidir: React/Next.js o HTML+CSS+JS con una librería de animación robusta (Framer Motion, GSAP, o similar) para cumplir los requisitos de la sección 8. Los assets de `assets/` deben copiarse a la carpeta de assets/public del proyecto final manteniendo (o adaptando de forma clara y documentada) la misma organización por carpetas que tienen aquí, para no perder la trazabilidad de qué foto va en qué sección.
