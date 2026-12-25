# Auditoría y entrega

Estado a 24 de diciembre de 2026. El detalle de las 180 tareas está en [TASKS.md](TASKS.md) y el material que falta, con sus prompts, en [PROMPTS.md](PROMPTS.md).

## Resumen

La web está completa y se puede recorrer entera: 60 páginas en español y las mismas 60 en inglés. Todo lo que se puede pulsar hace algo. No hay cifras, eventos ni atletas inventados: cada dato enlaza a su fuente y, donde nadie lo publica, la página lo dice.

De las 180 tareas, 176 están hechas y comprobadas y 3 esperan material que no existe con licencia libre: más fotos de cada envase (094), vídeo deportivo (105) y cuatro retratos de atletas (111). La que queda a medias es la 167: la portada en móvil no llega a la nota de velocidad que pedía el encargo.

## Antes de publicar

Esto no se arregla con código y conviene resolverlo antes de abrir la web al público:

- **Permiso de la marca.** El nombre, la garra y los diseños de las latas son marcas registradas. La web avisa en el pie y en `/legal` de que es un proyecto independiente, pero ese aviso no equivale a una autorización.
- **Permiso de las personas.** Las fotos de atletas tienen licencia libre de su autor. Usarlas para promocionar una bebida pide además el permiso de quien aparece.
- **Obligaciones de las licencias.** 21 de las 33 fotos y dos de las fuentes de las latas son CC BY-SA: obligan a citar al autor, cosa que `/creditos` ya hace, y a compartir con la misma licencia lo que se derive de ellas, como las etiquetas desplegadas y los recortes.

## Rutas

| Español | Inglés | Páginas por idioma |
| --- | --- | --- |
| `/` | `/en` | 1 |
| `/bebidas` y `/bebidas/…` | `/en/drinks` | 1 + 19 |
| `/deportes` y `/deportes/…` | `/en/sports` | 1 + 10 |
| `/atletas` y `/atletas/…` | `/en/athletes` | 1 + 11 |
| `/eventos` | `/en/events` | 1 |
| `/noticias` y `/noticias/…` | `/en/news` | 1 + 9 |
| `/monster-world` | `/en/monster-world` | 1 |
| `/faq`, `/contacto`, `/legal`, `/creditos` | `/en/faq`, `/en/contact`, `/en/legal`, `/en/credits` | 4 |

Además: página 404 y de error propias, `sitemap.xml`, `robots.txt`, índice del buscador (`search.json`) y un archivo de calendario por fecha.

## Componentes

El encargo pedía 16 piezas con nombre. Estas son las que cumplen cada papel:

| Pedido | En el proyecto |
| --- | --- |
| Header, MegaMenu, MobileMenu | `components/site/Header.tsx` |
| Hero | `components/hero/HeroSlider.tsx`, con el motor en `engine.ts` |
| ProductShowcase | `components/home/CanStory.tsx`, `components/product/World.tsx` |
| ProductSelector | `components/home/Picker.tsx` |
| ProductCard | `components/product/Card.tsx` |
| ProductDetails | `app/[lang]/bebidas/[slug]/page.tsx`, con `Facts.tsx` (tabla) y `Turn.tsx` (lata en 3D) |
| SportsGallery | `components/home/Panels.tsx`, `components/sport/Stack.tsx` |
| AthleteCard | `components/athlete/Wall.tsx` |
| EventCard | `components/event/Calendar.tsx` |
| NewsCard | `components/news/Stories.tsx` |
| EditorialSection | `components/home/NewsHome.tsx`, `components/ui/blocks.tsx` |
| SectionDivider | Papel rasgado (`.paper`, en `app/globals.css`), cinta (`Band.tsx`) y corte de 10° |
| AnimatedButton | `.cta` y `.act`, en `app/globals.css` |
| Footer | `components/site/Footer.tsx` |

## Decisiones de dirección artística

- **Una idea por página, sacada de su tema.** Las bebidas son latas que se tocan; los eventos, una entrada con su talón; Monster World, una persiana con pegatinas que se arrancan; las preguntas, la etiqueta trasera de una lata; el pie, los créditos de un cartel de cine.
- **Una sola inclinación, 10°,** para cortes, botones y separadores. El texto largo siempre va recto.
- **Verde solo para actuar o para llenar.** O es un botón, o es un campo de color entero. No hay brillos sueltos.
- **Cada bebida trae su mundo.** Fondo, luz, objetos y color salen de su envase. 19 escenarios distintos, no una plantilla con otro color.
- **Titulares que llenan la línea.** El ancho de cada letra crece de izquierda a derecha, como si cogiera velocidad.

### El carrusel de la portada

Sigue la especificación «Nocturne» al detalle: mismas medidas, tiempos, estela, vuelo de la lata al carrito y formas de cambiar. Lo adaptado:

| En la especificación | Aquí | Por qué |
| --- | --- | --- |
| Marca y latas ficticias | Original Green, Ultra White y Mango Loco | Lo pediste con latas de Monster |
| Iconos SVG | Dibujados con CSS | Pediste la web sin SVG |
| La rueda se queda en el carrusel | En la última lata suelta la página | Debajo hay una web entera |
| Deslizar en vertical cambia de lata | Solo en horizontal | En vertical se baja por la página |
| Sin botón de pausa | Con botón de pausa | Lo exige la accesibilidad cuando algo se mueve solo |
| Un solo archivo HTML | Componente de Next.js | Forma parte de una web de 120 páginas |

## Recursos

- **33 fotografías** de Wikimedia Commons: 21 CC BY-SA, 9 CC BY y 3 de dominio público. Autor, licencia y enlace de cada una en `/creditos`.
- **17 latas** a partir de fotos reales con licencia. La etiqueta se despliega de la foto y se envuelve en una lata 3D hecha en Blender. No se ha dibujado ni inventado ninguna etiqueta, y por eso la lata gira 32° a cada lado: hasta donde llega la foto.
- **3 clips de entrada y 19 escenarios** hechos en Blender para este proyecto.
- **Texturas** de Poly Haven (CC0) y propias.
- **Tipografías** Archivo, Inter, Chivo Mono y Permanent Marker, de licencia abierta.

## Las cinco cosas que aún parecían de plantilla

| Qué era | Qué es ahora | Capturas |
| --- | --- | --- |
| Pie con cuatro columnas de enlaces | Bloque de créditos de cartel de cine, con los mismos enlaces | [antes](docs/capturas/antes-despues/pie-antes.jpg) · [después](docs/capturas/antes-despues/pie-despues.jpg) |
| 22 filas iguales con la etiqueta «Próximamente» | «En 9 días», y una franja negra a todo el ancho para las citas grandes | [antes](docs/capturas/antes-despues/eventos-antes.jpg) · [después](docs/capturas/antes-despues/eventos-despues.jpg) |
| «Su familia»: cuatro tarjetas en fila | Un estante cortado en diagonal, de lado a lado, con cada lata en su mundo | [antes](docs/capturas/antes-despues/familia-antes.jpg) · [después](docs/capturas/antes-despues/familia-despues.jpg) |
| Preguntas en acordeón | La etiqueta trasera de la lata, con todas las respuestas a la vista | [antes](docs/capturas/antes-despues/faq-antes.jpg) · [después](docs/capturas/antes-despues/faq-despues.jpg) |
| Palmarés en lista pequeña | El último título, enorme, sobre un brochazo | [antes](docs/capturas/antes-despues/palmares-antes.jpg) · [después](docs/capturas/antes-despues/palmares-despues.jpg) |

## Problemas encontrados y corregidos

| Problema | Corrección |
| --- | --- |
| Tres secciones de la portada no aparecían sin JavaScript | Se activan por partes, pero el texto llega siempre en el HTML |
| Los titulares usaban hasta 90 anchos de letra por página y frenaban la carga en móvil | Ocho anchos fijos y una escala corta de tamaños |
| En ventanas de 861 a 1023 px y en móviles apaisados, la segunda columna quedaba en una tira y cortaba texto | La retícula cambia de columnas a la vez que las secciones |
| En tablet, las pegatinas tapaban la palabra «MONSTER» | Un tercio más pequeñas en ese formato |
| La cinta de deportes seguía moviéndose fuera de la pantalla | Se para al salir |
| La cuenta atrás y las fechas recalculaban sus formatos en cada pieza | Formatos compartidos |
| Llegar a la lata 3D podía dar un tirón | Los materiales se preparan en segundo plano |
| Contacto decía «Cierran el jueves» siendo jueves | «Cierran hoy», y avisa de los festivos |
| La flecha del carrusel tardaba entre 264 y 584 ms en responder | Primero se pinta el botón y después se prepara el cambio: 16–32 ms en el mismo ordenador |
| En la portada, Next precargaba mal tres enlaces del pie y dejaba errores 404 en la consola | Se apaga su predicción de rutas, que no entiende las direcciones en español. La prueba de consola ahora lo vigila |
| En móvil, las cifras verdes de «Una lata, de cerca» caían sobre la garra verde | La lata ocupa el hueco que deja el texto y se funde a negro donde empieza la cifra |
| Un cubito de hielo aclaraba el fondo justo detrás de «Bebidas», en el menú | La imagen se funde con el fondo detrás del menú |
| En la entrada de los eventos, cuatro de los cinco estados se veían iguales | Cada estado tiene su aspecto |
| Con la conexión lenta, la fila de latas del catálogo saltaba mientras llegaba la página (CLS de hasta 0,587) | Cada lata tiene su ancho desde el principio: 0 en 14 cargas |
| Los titulares se movían al llegar la fuente (CLS de 0,144 en Deportes y 0,150 en Eventos) | Cada tramo reserva su ancho final |
| Fotos libres de Webb, de Herlings y de la big air de Québec enseñan publicidad de otra bebida | No se usan; el hueco queda marcado |

## Pruebas

Última pasada, sobre la versión de producción:

| Prueba | Resultado |
| --- | --- |
| Compilación, tipos y lint | Sin errores ni avisos |
| Lógica (`npm test`) | 28 de 28 |
| Navegador (`npm run test:e2e`) | 99 de 99, en unos 4 minutos |
| Textos cortados | Ninguno en 18 páginas por 19 tamaños, de 320 a 2560 px, con cuatro móviles apaisados |
| Zonas táctiles de 44 px | Correctas en las mismas 18 páginas |
| Enlaces internos y datos de cada página | Correctos en las 120 |
| Consola | Sin errores en las páginas principales |
| Textos con muletillas de IA | Ninguna coincidencia en las 120 páginas |

### Accesibilidad

- **axe:** 0 infracciones en todas las plantillas de página, en móvil y escritorio.
- **Lighthouse:** 100 en las nueve páginas medidas, en móvil y en escritorio.
- **Teclado:** menús, buscador, carrito, carrusel, filtros, vista rápida, resultados y lata 3D se manejan sin ratón. Escape cierra y devuelve el foco.
- **Contraste:** medido sobre lo pintado, no sobre el código. Todo el texto llega a 4,5:1, o a 3:1 si es grande.
- **Movimiento reducido:** nada se mueve solo y no falta contenido, comprobado en 9 páginas.
- **Sin probar:** lectores de pantalla reales (NVDA, VoiceOver) y personas con discapacidad.

### Rendimiento

Lighthouse sobre la versión de producción, en este portátil, sin otras pruebas en marcha. Móvil es la mediana de tres pasadas con el ajuste de serie (procesador cuatro veces más lento, red simulada). Escritorio es una sola pasada, así que orienta menos.

| Página | Móvil: nota (pasadas) | LCP | TBT | CLS | Escritorio: nota | LCP |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | **74** (72, 74, 85) | 2,36 s | 1180 ms | 0,020 | 96 | 0,50 s |
| `/bebidas` | 94 (91, 94, 97) | 1,22 s | 292 ms | 0 | 100 | 0,36 s |
| `/bebidas/mango-loco` | 98 (96, 98, 99) | 1,38 s | 162 ms | 0 | 100 | 0,45 s |
| `/deportes` | 97 (96, 97, 97) | 2,05 s | 162 ms | 0 | 100 | 0,62 s |
| `/atletas` | 98 (97, 98, 98) | 1,68 s | 133 ms | 0 | 100 | 0,32 s |
| `/eventos` | 95 (93, 95, 95) | 2,36 s | 206 ms | 0,001 | 100 | 0,49 s |
| `/noticias` | 98 (98, 98, 99) | 1,61 s | 126 ms | 0 | 100 | 0,40 s |
| `/monster-world` | 98 (90, 98, 98) | 1,22 s | 149 ms | 0 | **84** | 0,36 s |
| `/faq` | 99 (96, 99, 99) | 1,30 s | 116 ms | 0 | 100 | 0,38 s |

Buenas prácticas y SEO: 100 en todas.

| Objetivo | Resultado |
| --- | --- |
| LCP menor de 2,5 s y CLS menor de 0,1 | Cumplidos en las nueve páginas |
| Accesibilidad, buenas prácticas y SEO por encima de 95 | Cumplidos |
| Rendimiento por encima de 90 en móvil | Ocho de nueve. **La portada no llega:** prepara a la vez el carrusel, los clips y las secciones animadas |
| Rendimiento por encima de 90 en escritorio | Ocho de nueve. Monster World sacó 84 en su única pasada |
| INP menor de 200 ms | Casi todo cumple en laboratorio (tabla siguiente). En móvil, cambiar de lata llega a 208 ms |

**Las notas varían con el portátil.** Su potencia, según el propio Lighthouse, fue de 777 a 2168 puntos en las pasadas de móvil. Al repetir tres páginas con el procesador solo dos veces más lento, el portátil iba más despacio y las medianas fueron 74 en la portada, 97 en Eventos y 84 en Monster World (pasadas de 80 a 99). Conviene volver a medir la web ya publicada.

**Con la red lenta de verdad y sin nada guardado,** en diez páginas, el CLS fue de 0,027 como mucho en móvil y 0,005 en escritorio. El LCP en móvil quedó entre 0,94 y 2,44 s. En escritorio, a 6 Mbps y cargando tres páginas a la vez, la portada tardó 5,6 s y Deportes 5,4 s; la causa está sin investigar.

**Respuesta al pulsar.** Tiempo entre pulsar y ver el cambio, medido en laboratorio. El INP de verdad solo se conoce con visitantes reales.

| Acción | Ordenador | Móvil simulado, cuatro veces más lento |
| --- | --- | --- |
| Flecha del carrusel | 16–32 ms | 72–136 ms |
| Abrir el menú | 56–96 ms | Sin medir |
| Cambiar de lata en la portada | 72–88 ms | 168–208 ms |
| Filtrar el catálogo | 16 ms | 64–72 ms |
| Añadir al carrito | 32–40 ms | 48–96 ms |
| Filtrar atletas o fechas | 16 ms | 48–88 ms |
| Cargar más noticias | 40 ms | 96 ms |

## Capturas

- [Escritorio, 1440 px](docs/capturas/escritorio.jpg)
- [Tablet, 820 px](docs/capturas/tablet.jpg)
- [Móvil, 390 px](docs/capturas/movil.jpg)
- Portada completa, pantalla a pantalla: [escritorio](docs/capturas/portada.jpg) y [móvil](docs/capturas/portada-movil.jpg)
- [Las cinco cosas de plantilla, antes y después](docs/capturas/antes-despues/resumen.jpg)

## Qué falta y quién puede darlo

Los huecos están marcados en la web y no rompen nada. `PROMPTS.md` dice cómo entregar cada cosa.

| Material | Dónde se nota |
| --- | --- |
| Foto de las latas Ultra Blue y Ultra Violet | Sus fichas y el catálogo |
| Fotos reales de Jeffrey Herlings, Cooper Webb, Zoi Sadowski-Synnott y Jamie Bestwick | Atletas |
| Foto de la Vanilla Shot | Una noticia |
| Lista de ingredientes de 14 bebidas | Tabla de cada ficha |
| Vídeos de deportes y del escenario | Páginas de deportes y Monster World; mientras tanto hay foto |

## Limitaciones reales

- **El carrito no cobra.** Guarda latas y cantidades y enlaza a la página oficial de puntos de venta. Vender de verdad necesita un acuerdo con la marca y una pasarela de pago.
- **Los datos están copiados a mano** el 24 de diciembre de 2026. Fechas, resultados y tablas cambian: hay que revisarlos.
- **Las latas no giran del todo.** Harían falta fotos de la parte de atrás.
- **Probado solo en Chrome,** en un ordenador. Faltan Safari, Firefox y teléfonos de verdad.
- **Un cierre sin explicar.** Durante una medición, la pestaña de Chrome se cerró sola en `/eventos` a tamaño de móvil. No se repitió en 53 intentos.

## Cómo ejecutarlo

```bash
npm install
npm run dev                       # desarrollo, http://localhost:3000
npm run build && npm start        # producción
npm run typecheck && npm run lint && npm test && npm run test:e2e
```

Más detalle en [README.md](README.md).
