# Material que falta y prompts para generarlo

La web funciona sin nada de esto. Cada hueco está preparado: guardas el archivo con el nombre exacto y aparece.

| Qué | Cuántos | ¿Vale con IA? | Dónde se ve |
| --- | --- | --- | --- |
| [Vídeos de deportes](#1-vídeos-de-deportes) | 10 | Sí | Arriba del todo en cada deporte |
| [Vídeo del escenario](#2-vídeo-del-escenario) | 1 | Sí | Monster World, al subir la persiana |
| [Entradas del hero](#3-entradas-del-hero-opcional) | 3 | Sí, con cuidado | Portada. Ya hay unas hechas en 3D |
| [Latas](#4-latas-foto-real) | 2 | **No** | Catálogo y ficha de Ultra Blue y Ultra Violet |
| [Atletas](#5-atletas-foto-real) | 4 | **No** | Pared de pósteres y perfiles |
| [Vanilla Shot](#6-noticia-de-vanilla-shot-foto-real) | 1 | **No** | Noticias |
| [Ingredientes](#7-ingredientes) | 14 | **No** | Ficha de cada bebida |

**Por qué «No»:** un generador se inventa la etiqueta de la lata y la cara de la persona. Tu encargo pide no hacer ninguna de las dos cosas.

---

## 1. Vídeos de deportes

Guárdalos en `public/media/video/` con estos nombres. El vídeo sustituye a la foto en cuanto carga; la foto se queda como primera imagen y para quien tenga el movimiento reducido.

**Ajustes para todos**

- 16:9, 1920 × 1080 o más, 8 segundos, 24 o 30 fps, sin audio.
- Que empiece y acabe casi igual, para que el bucle no salte.
- Nada importante en el tercio de abajo ni en el de arriba: ahí van el nombre del deporte y el menú.
- No subas las fotos de la web como primer fotograma. En varias salen personas reales.

**Texto negativo para todos**

```text
text, captions, watermark, logos, brand names, sponsor decals, readable lettering, recognizable face, celebrity, extra limbs, warped wheels, morphing, sudden cuts, slow zoom, cartoon, illustration, oversaturated HDR
```

### `motocross.mp4`

```text
Low camera locked at knee height on the inside of an indoor supercross berm at night. Riders in plain unbranded gear and full-face helmets with dark goggles rail the corner one after another, left to right, throwing a wall of wet brown dirt past the lens. Hard white stadium light from the upper left, black crowd in the background, dust hanging in the beams. 35mm lens, 1/250 shutter, real clods hitting the ground. Handheld shake only when a bike passes. Ends as it began, with an empty berm and settling dust. Seamless loop.
```

### `automovilismo.mp4`

```text
Tracking shot from a camera car driving alongside a plain matte black drift coupe, sideways at full lock on dark wet asphalt at dusk. Thick white tyre smoke rolls out of the rear wheels and fills the right side of the frame, lit from behind by a low orange sun. No decals, tinted windows, driver not visible. Camera keeps the same distance and height, 50mm lens, slight vibration. The car holds the same angle during the whole take so the loop is invisible.
```

### `surf.mp4`

```text
Water-level shot inside a heavy tropical reef break. A thick turquoise wave throws over and forms a wide barrel, seen from the shoulder. A single surfer in a plain black spring suit, small in frame and seen from behind, races through the tube. Backlit lip, spray blowing off the top, reef visible under clear water. Overcast silver light, 24mm lens in a water housing with a few drops on the glass. Real water physics, speed ramp from normal to slightly slow. Starts and ends with the same empty wall of water.
```

### `skate.mp4`

```text
Fisheye camera rolling 20 cm above the ground behind a skateboarder in a grey hoodie, jeans and worn black shoes, framed from the waist down. Pushing twice along rough concrete, then a clean kickflip over a crack in the pavement; the board spins once and lands under the feet. Late afternoon sun, long hard shadows, empty plaza with concrete ledges. Unbranded board with bare wood underside. Natural handheld bounce. Loops on the pushing.
```

### `bmx.mp4`

```text
Camera at the lip of a tall wooden vert ramp in an old warehouse, looking down the transition. A rider in a plain black full-face helmet comes up, flies two metres above the coping with the bike flat under them, and drops back in. Dust in the beams of a single row of skylights, scratched plywood, worn steel coping. Rider seen from below and from behind. 28mm lens, 60 fps feel, no slow motion. The ramp is empty at the start and at the end.
```

### `mtb.mp4`

```text
Chest-high follow camera behind a cross-country mountain biker climbing and then dropping into a rooty forest trail in the rain. Plain dark kit, mud on the back, face never visible. Wet ferns brush the lens, tyres slide on black roots, breath in the cold air. Soft green light through tall trees, fog between the trunks. 35mm lens, stabilised but alive. The trail keeps turning so start and end look alike.
```

### `snowboard.mp4`

```text
Drone following a lone snowboarder in a plain dark jacket through untouched powder on a steep alpine face at first light. Deep turns throw a tall white plume that catches the low sun from the left. Blue shadows, sharp ridge line far behind, tiny figure against a huge slope. The drone holds distance and height. No other tracks, no lifts, no buildings. Loops on the open slope.
```

### `esports.mp4`

```text
Slow lateral dolly behind a row of five players in plain black hoodies on a dark arena stage, seen from behind and out of focus. Hands on keyboards in focus in the foreground, abstract green and white light from the screens, no readable interface and no game footage. Haze, one hard white beam sweeping from the upper left, silhouettes of a full crowd in the distance. 50mm lens, shallow depth of field. The dolly moves so little that the loop is not noticed.
```

### `bull-riding.mp4`

```text
Low angle from behind the chute gate in an indoor rodeo arena. The gate swings open and a large grey bull bursts out bucking, with a rider in a plain helmet with a cage, a dark protective vest and leather chaps, one arm in the air, seen from behind. Dirt sprays toward the lens, hard white light from the upper left, black crowd. The rider stays on. Nobody is hurt. 35mm lens, camera braced, real weight in every jump. Ends on dust hanging in the light of the open gate.
```

### `mma.mp4`

```text
Close shot in a dark gym: two hands with worn plain black grappling gloves work a heavy bag, then rest on it. Sweat and chalk dust in one hard light from the upper left. Only hands, forearms and shoulder visible, never the face. The bag swings and the chain creaks. 85mm lens, very shallow focus, black background, small green practical light far behind. Starts and ends with the bag swinging alone.
```

---

## 2. Vídeo del escenario

`public/media/video/escenario.mp4`, con los mismos ajustes y el mismo texto negativo.

```text
Wide shot from the middle of the crowd at a hardcore show at night. Black silhouettes of raised hands in the lower third, a band on stage reduced to dark shapes by strong backlight, faces never visible. Rows of warm white par lamps and a few green ones pulse slowly through thick haze. Two tall blank black banners at the sides with no artwork. Camera sways slightly with the crowd. 35mm lens, film grain, deep blacks. The lights come back to the same level at the end so it loops.
```

---

## 3. Entradas del hero (opcional)

Las tres entradas ya están hechas en 3D: cae el hielo, salpica y se colocan las piezas. Si quieres una versión de IA más realista, usa **imagen a vídeo con primer y último fotograma**.

1. Saca los dos fotogramas de cada lata:

   ```powershell
   foreach ($s in 'original-green','ultra-white','mango-loco') {
     ffmpeg -y -i "public/media/hero/$s/before.webp" -vf crop=2048:1152:0:0 "$s-inicio.png"
     ffmpeg -y -i "public/media/hero/$s/plate.webp"  -vf crop=2048:1152:0:0 "$s-final.png"
   }
   ```

2. Genera 5,2 segundos a 25 fps en 1920 × 1080, sin audio, con el prompt de cada una.
3. Guarda el resultado encima de `public/media/hero/<lata>/entrance.mp4`.

**Mira la etiqueta fotograma a fotograma.** Si las letras se mueven, se derriten o cambian, tira ese vídeo: el que hay ahora respeta la lata.

`original-green`

```text
Locked camera, nothing moves except the drink and the floating pieces. The can on the left stays perfectly still, its label never changes. Two ice cubes fall from above into the tall glass on the right, hit the drink, make a small splash and settle. Dark ice shards slide out from behind the can and the glass and stop in their final places. Condensation runs down the metal and the glass. Studio light and shadows stay identical. The last frame matches the given end frame exactly and holds.
```

`ultra-white`

```text
Locked camera in a pale ice-grey studio. The silver-white can on the left stays perfectly still, its label never changes. Clear ice cubes drop into the glass of colourless sparkling drink on the right, bubbles rise, the surface settles. Clear ice pieces glide out from behind the can and the glass to their final places. Water droplets run down both. Light never changes. The last frame matches the given end frame exactly and holds.
```

`mango-loco`

```text
Locked camera in a warm orange studio. The blue can on the left stays perfectly still, its label never changes. Ice drops into the glass of cloudy mango drink on the right with a small splash. Mango cubes and curls of peel slide out from behind the can and the glass and stop in their final places. Droplets run down both. Light never changes. The last frame matches the given end frame exactly and holds.
```

---

## 4. Latas (foto real)

Faltan **Ultra Blue** y **Ultra Violet**. Con una foto de móvil basta:

- La lata de frente, con la garra centrada, sobre una mesa y contra una pared lisa.
- Aléjate dos o tres metros y usa zoom de 2× o 3×. De cerca la lata se deforma.
- Luz de ventana, sin flash y sin reflejos blancos encima del dibujo.
- Que se vea entera, con aire alrededor, y mida al menos 3.000 px de alto.

Pásame las fotos y yo saco la etiqueta y la monto en la lata 3D, igual que las otras 17. Si ya tienes la lata recortada con fondo transparente:

1. Guárdala en `public/media/cans/ultra-blue.webp` (o `ultra-violet.webp`), a 520 × 1280 px.
2. En `content/products.ts`, cambia `photo: false` por `photo: true` en esa lata.

---

## 5. Atletas (foto real)

| Atleta | Qué foto busca el póster | Nombre del archivo |
| --- | --- | --- |
| Jeffrey Herlings | En carrera con la Honda, temporada 2026 | `herlings.jpg` |
| Cooper Webb | Con la Yamaha número 2, en un estadio, de noche | `webb.jpg` |
| Zoi Sadowski-Synnott | En el aire, con el salto entero en cuadro | `sadowski.jpg` |
| Jamie Bestwick | Por encima del borde de la rampa de Vert | `bestwick.jpg` |

- 1920 px de ancho o más, con permiso de quien la hizo. En [Wikimedia Commons](https://commons.wikimedia.org/) la licencia sale en cada ficha.
- Que no se vea el logotipo de otra bebida energética. Por eso descarté las que encontré de Webb y de Herlings.

Guárdala en `public/media/photos/`, añade su línea en `content/photos.ts` y pon ese mismo nombre en `photo:` dentro de `content/athletes.ts`. Los créditos salen solos. O pásame el enlace y lo hago yo.

---

## 6. Noticia de Vanilla Shot (foto real)

Una foto de la lata de Vanilla Shot, horizontal, de 1920 px de ancho o más y con permiso. Hasta entonces la noticia sale como un bloque de color con el dato.

---

## 7. Ingredientes

En la ficha de 14 bebidas pone `[FALTA: lista de ingredientes, copiada de la lata]`. Hazle una foto a la parte de atrás de cada una y pásamela, o copia el texto en `ingredients` dentro de `content/products.ts`:

> Khaotic, Monarch, Nitro Super Dry, Pacific Punch, Rehab Tea + Lemonade, Reserve White Pineapple, Ultra Blue, Ultra Fiesta Mango, Ultra Gold, Ultra Paradise, Ultra Red, Ultra Strawberry Dreams, Ultra Violet y Ultra Watermelon.

---

## Antes de subir un vídeo

Déjalo por debajo de 4 MB:

```powershell
ffmpeg -i original.mp4 -an -vf "scale=1920:-2" -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart public/media/video/surf.mp4
```

Con `npm run dev` lo ves al recargar. En producción hay que repetir `npm run build`, porque la web comprueba qué vídeos existen al compilar.

Si el vídeo es de IA, dilo en la página de créditos. No lo presentes como imágenes de una carrera o de un atleta reales.
