# Monster Energy: Unleash the Beast

Web de marca en español e inglés: 19 bebidas, 10 deportes, 11 atletas, 23 fechas y 9 noticias, con carrusel de latas, latas en 3D y carrito.

Es un proyecto conceptual independiente, sin relación con Monster Energy Company. La marca, el logotipo y los nombres de las bebidas son de sus dueños.

## Arrancar

Hace falta Node 22.18 o posterior.

```bash
npm install
npm run dev        # http://localhost:3000
```

Para la versión de producción, `SITE_URL` es la dirección pública. De ella salen el sitemap, las URL canónicas y las imágenes que se ven al compartir:

```bash
SITE_URL=https://tu-dominio.com npm run build
npm start
```

En PowerShell: `$env:SITE_URL='https://tu-dominio.com'; npm run build`.

No hay base de datos, claves ni servicios externos. El carrito se guarda en el navegador de cada visitante.

## Comprobar

| Orden | Qué mira |
| --- | --- |
| `npm run typecheck` | Tipos |
| `npm run lint` | Estilo y errores de React |
| `npm test` | 28 pruebas de lógica: carrito, filtros, fechas, titulares, SEO |
| `npm run test:e2e` | 99 pruebas en Chrome: botones, enlaces, teclado, consola, 19 tamaños de pantalla, movimiento |

Las pruebas de Chrome usan la versión de producción en el puerto 3200. Si no está encendida, la arrancan ellas, así que antes hay que haber hecho `npm run build`.

## Dónde está cada cosa

```
app/[lang]/      una carpeta por sección; el español va en la raíz y el inglés en /en
components/      piezas, agrupadas por sección, cada una con su CSS al lado
content/         todos los datos y textos: bebidas, deportes, atletas, fechas, noticias, créditos
lib/             lógica sin pantalla: carrito, filtros, idiomas, fechas, ajuste de titulares
public/media/    fotos, latas, escenarios, texturas y clips
tests/           unit (lógica) y e2e (navegador)
tools/media/     programas de Python y Node que fabricaron las imágenes y los clips
```

Colores, espacios, curvas y duraciones están una sola vez, al principio de `app/globals.css`.

## Cambiar contenido

- **Bebida:** una entrada en `content/products.ts`, su foto en `public/media/cans/` (520 × 1280, fondo transparente) y su etiqueta en `public/media/labels/`. La ficha, el catálogo, los filtros y el buscador salen de ahí. Los datos que falten se dejan sin poner: la ficha escribe «sin publicar».
- **Fecha:** una línea en `content/events.ts`, con la hora local del recinto y su zona. El estado, la cuenta atrás y el archivo de calendario se calculan solos.
- **Atleta o noticia:** `content/athletes.ts` y `content/news.ts`.
- **Foto:** el archivo en `public/media/photos/` y su línea en `content/photos.ts`, con autor y licencia. El crédito aparece solo en `/creditos`.
- **Vídeo de un deporte:** el archivo en `public/media/video/`, con el nombre que indica `PROMPTS.md`.

`PROMPTS.md` trae la lista del material que falta y los textos para generarlo.

## Publicar

Es una web de Next.js normal: vale cualquier alojamiento con Node, o Vercel sin configurar nada salvo `SITE_URL`. Antes de hacerla pública, lee «Antes de publicar» en `AUDIT.md`.

## Tipografías

Archivo, Inter, Chivo Mono y Permanent Marker, con licencia abierta y servidas desde la propia web. Los archivos de `app/fonts` están recortados a los pesos y caracteres que se usan: Archivo de 600 a 900 e Inter de 400 a 700. Si algún texto nuevo necesita otro peso, hay que volver a recortar el original de Google Fonts.
