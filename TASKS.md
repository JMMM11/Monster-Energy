# TASKS

Las 180 tareas del encargo, con su estado real a 24 de diciembre de 2026.

`[ ]` pendiente · `[~]` hecha en parte · `[x]` hecha y comprobada · `[!]` bloqueada por un recurso que no existe todavía

Dos encargos posteriores cambiaron parte del plan, y manda el último: la portada es el carrusel «Nocturne» con latas de Monster, y la web no lleva ningún SVG. Cuando eso choca con una tarea original, la nota lo dice.

## Fase 01. Análisis y planificación

- [x] 001 Inspección inicial. El repositorio solo tenía un README: no había nada que reutilizar.
- [x] 002 Inventario de recursos. Se buscaron o fabricaron todos; autores y licencias en `/creditos` y en `content/credits.ts`.
- [x] 003 Arquitectura de información. Las once áreas del encargo tienen página.
- [x] 004 Componentes. Tabla de equivalencias en `AUDIT.md`.
- [x] 005 Recorrido narrativo. Marca, sabor, lata de cerca, deportes, atletas, próxima fecha, noticias y cierre.
- [x] 006 Objetivos visuales. Un protagonista por pantalla.
- [x] 007 Configuración. Next.js 16, React 19, TypeScript, CSS propio, GSAP, Lenis y Three.js.
- [x] 008 Registro inicial. No existía interfaz previa que capturar.

## Fase 02. Dirección artística

- [x] 009 Personalidad general
- [x] 010 Furia
- [x] 011 Industrial. Persiana metálica, aluminio, cinta y placas.
- [x] 012 Urbana. Papel rasgado, pegatinas, carteles y pintura sobre persiana.
- [x] 013 Deportiva
- [x] 014 Cinematográfica
- [x] 015 Lenguaje geométrico. Una sola inclinación de 10°, en `--slant`.
- [x] 016 Equilibrio de intensidad. Comparado en las capturas de 15 pantallas.
- [x] 017 Prohibiciones estéticas. Repasada la lista entera sobre las capturas finales.

## Fase 03. Color y diseño

- [x] 018 Paleta. Los verdes son los del encargo; los neutros llevan una traza de verde.
- [x] 019 Distribución 70/20/10
- [x] 020 Colores por producto
- [x] 021 Espaciado
- [x] 022 Superficies
- [x] 023 Bordes. Rectos en toda la web salvo en el carrusel de portada, que pide píldoras.
- [x] 024 Cuadrícula de 12, 8 y 4 columnas, con máximo de 1600 px
- [x] 025 Profundidad
- [x] 026 Iluminación desde arriba a la izquierda, también en los renders
- [x] 027 Variables de movimiento

## Fase 04. Tipografía

- [x] 028 Protagonista: Archivo variable, de 62 % a 125 % de ancho
- [x] 029 Secundaria: Inter, pedida por el encargo de la portada
- [x] 030 Técnica: Chivo Mono, solo donde imprimiría una máquina (la entrada de eventos y el borde de la película en créditos)
- [x] 031 Escala fluida
- [x] 032 Titulares
- [x] 033 Contorno. El nombre de la familia detrás de «Lo que lleva» y «PEQUEÑA» en la página legal.
- [x] 034 Tipografía de fondo
- [x] 035 Composición de titulares
- [x] 036 Legibilidad

## Fase 05. Header

- [x] 037 Personalidad
- [x] 038 Tres zonas
- [x] 039 Logotipo original sin cambios
- [x] 040 Fondo inicial
- [x] 041 Scroll. Se estrecha al pasar de 80 px.
- [x] 042 Navegación
- [x] 043 Hover. La línea verde entra en 220 ms.
- [x] 044 Mega menú de bebidas. Se abre con teclado y Escape devuelve el foco.
- [x] 045 Mega menú de deportes. La foto cambia con el ratón y con el foco.
- [x] 046 Menú móvil. Pantalla completa; cierra con Escape, botón o enlace.

## Fase 06. Hero

- [x] 047 Personalidad
- [x] 048 Dimensiones
- [x] 049 Composición. La del encargo «Nocturne»: lata y vaso en el centro, texto debajo.
- [x] 050 Fondo por planos
- [x] 051 Lata protagonista. Va recta, como pide «Nocturne», en lugar de inclinada entre 8 y 14 grados.
- [x] 052 Iluminación
- [x] 053 Sombras
- [x] 054 Condensación. Gotas modeladas sobre la lata, sin tapar la etiqueta.
- [x] 055 «Unleash the Beast»
- [x] 056 Texto introductorio
- [x] 057 «Explorar bebidas». Es el segundo botón; el primero añade al carrito, como pide «Nocturne».
- [x] 058 Acceso a deportes. El carrusel solo admite dos botones, así que está en el menú y en la franja que lo cierra.
- [x] 059 Elementos técnicos. Tres guiones que dicen en qué lata estás y un botón de pausa.
- [x] 060 Animación inicial. La entrada es el clip de la especificación Nocturne; sin JavaScript el contenido se ve igual.
- [x] 061 Movimiento ambiental. «Nocturne» pide quietud total al acabar el clip, y así queda.
- [x] 062 Transición a la siguiente sección

## Fase 07. Componentes gráficos

- [x] 063 Franja tipográfica con botón de pausa. Se para con el botón, con el ratón encima y fuera de la pantalla.
- [x] 064 Separadores: corte diagonal, papel rasgado y regla con marcas
- [x] 065 Grano
- [x] 066 Pintura
- [x] 067 Líneas de velocidad: las barras de las placas de deportes y la estela al cambiar de lata
- [x] 068 Etiquetas técnicas
- [x] 069 Iconografía dibujada con CSS, sin SVG
- [x] 070 Máscaras

## Fase 08. Catálogo

- [x] 071 Personalidad
- [x] 072 Encabezado
- [x] 073 Datos tipados, cada cifra con su fuente
- [x] 074 Categorías verificadas
- [x] 075 Filtros
- [x] 076 Cuadrícula
- [x] 077 Tarjeta sin caja
- [x] 078 Fondo individual
- [x] 079 Interacción
- [x] 080 Transición entre filtros
- [x] 081 Estado sin resultados
- [x] 082 Vista rápida
- [x] 083 Selector de sabores. Cinco cambios rápidos acaban en la última lata.
- [x] 084 Fondo reactivo
- [x] 085 Persistencia en la URL

## Fase 09. Producto

- [x] 086 Personalidad individual. Un decorado 3D distinto por bebida.
- [x] 087 Hero de producto
- [x] 088 Monster Original
- [x] 089 Ultra White
- [x] 090 Mango Loco
- [x] 091 Pipeline Punch
- [x] 092 Ultra Paradise
- [x] 093 Productos adicionales. Los 19 tienen decorado propio.
- [!] 094 Galería. No hay más fotos libres de cada envase; en su lugar la lata se gira en 3D.
- [x] 095 Rotación 3D. Gira 32° a cada lado, hasta donde llega la foto de la etiqueta.
- [x] 096 Información nutricional. Donde nadie publica el dato, pone «sin publicar».
- [x] 097 Anterior y siguiente
- [x] 098 Relacionados

## Fase 10. Deportes

- [x] 099 Personalidad
- [x] 100 Introducción
- [x] 101 Disciplinas. Las ocho del encargo más monta de toros y MMA.
- [x] 102 Galería expansible
- [x] 103 Tratamiento fotográfico
- [x] 104 Titulares
- [!] 105 Vídeo. No hay metraje autorizado. El reproductor está hecho: basta con dejar el archivo donde dice `PROMPTS.md`.
- [x] 106 Competición con aspecto de retransmisión. Solo resultados reales, con su fuente.
- [x] 107 Detalles de movimiento
- [x] 108 Una página por disciplina

## Fase 11. Atletas

- [x] 109 Personalidad
- [x] 110 Encabezado y filtros
- [!] 111 Retratos. Faltan cuatro: Herlings, Webb, Sadowski-Synnott y Bestwick. Las fotos libres que hay enseñan otra marca.
- [x] 112 Tarjetas
- [x] 113 Interacción
- [x] 114 Perfil
- [x] 115 Composición editorial
- [x] 116 Autenticidad

## Fase 12. Eventos y noticias

- [x] 117 Personalidad de eventos
- [x] 118 Evento destacado
- [x] 119 Calendario con filtros
- [x] 120 Tarjetas de eventos
- [x] 121 Cuenta regresiva. Se convierte en el estado del evento al llegar la fecha.
- [x] 122 Estados. Los cinco tienen aspecto propio; hoy ningún evento está cancelado ni cambiado.
- [x] 123 Personalidad de noticias
- [x] 124 Noticia principal
- [x] 125 Cuadrícula editorial
- [x] 126 Artículo
- [x] 127 Filtros y «Cargar más»

## Fase 13. Footer

- [x] 128 Personalidad
- [x] 129 Transición
- [x] 130 Tres niveles
- [x] 131 Logotipo
- [x] 132 Lema
- [x] 133 Enlaces. Los 120 enlaces del mapa del sitio responden.
- [x] 134 Redes oficiales, en texto
- [x] 135 Volver arriba
- [x] 136 Información legal

## Fase 14. Movimiento

- [x] 137 Familias de movimiento
- [x] 138 Titulares
- [x] 139 Imágenes
- [x] 140 Activación única. Nada se repite al volver a pasar.
- [x] 141 Parallax. Fondos, titulares y motocross a distinta velocidad.
- [x] 142 Botones. Con foco, carga y desactivado.
- [x] 143 Cursor contextual. Una palabra sigue al ratón sobre lo que se arrastra y se va tras el primer uso.
- [x] 144 Transiciones entre páginas. La lata viaja del catálogo a su ficha.
- [x] 145 Secuencia fija. Cuatro capítulos con la lata fija.
- [x] 146 Transición de productos
- [x] 147 Iconos. Dibujados con CSS, por el encargo sin SVG.
- [x] 148 Rendimiento. Nada se mueve ni se dibuja fuera de la pantalla.
- [x] 149 Movimiento reducido. Comprobado en 9 páginas.

## Fase 15. Responsive

- [x] 150 Móvil independiente
- [x] 151 Hero móvil
- [x] 152 Tipografía móvil
- [x] 153 Navegación táctil. 44 px en 18 páginas.
- [x] 154 Catálogo móvil
- [x] 155 Galerías móviles
- [x] 156 Efectos reducidos. Menos resolución en 3D, imágenes del tamaño justo y sin capas de adorno.
- [x] 157 Adaptación a dispositivos. Con `svh` y márgenes seguros. Sin probar en teléfonos de verdad.
- [x] 158 Matriz de 14 anchos. Los 14 anchos y 5 tamaños más, en 18 páginas.

## Fase 16. Accesibilidad, SEO y rendimiento

- [x] 159 HTML semántico
- [x] 160 Teclado. Doce páginas recorridas con el tabulador.
- [x] 161 Contraste. Medido sobre lo pintado.
- [x] 162 Recursos multimedia. No hay vídeo con información que necesite subtítulos.
- [x] 163 Imágenes. AVIF y WebP, con tamaños reservados.
- [x] 164 Carga prioritaria
- [x] 165 Fuentes. Cuatro WOFF2 recortados a los pesos en uso.
- [x] 166 SEO
- [~] 167 Objetivos de rendimiento. Se cumplen LCP, CLS, accesibilidad, buenas prácticas y SEO. En rendimiento faltan la portada en móvil (74) y Monster World en escritorio (84). Medidas en `AUDIT.md`.

## Fase 17. Auditorías

- [x] 168 Personalidad visual. Cinco partes parecían de plantilla y se rehicieron: antes y después en `AUDIT.md`.
- [x] 169 Header
- [x] 170 Hero
- [x] 171 Catálogo
- [x] 172 Profundidad y materiales
- [x] 173 Tipografía
- [x] 174 Animaciones. 16 pruebas de movimiento.
- [x] 175 Responsive. 15 pantallas en móvil, tablet y escritorio, en `docs/capturas`.
- [x] 176 Funcional. 99 pruebas en Chrome.
- [x] 177 Diseños genéricos

## Fase 18. Entrega

- [x] 178 Revisión de precisión. Uniones entre secciones al 100 % y al 200 %.
- [x] 179 Verificación técnica. Compilación, tipos, lint, 28 pruebas de lógica y 99 en Chrome.
- [x] 180 Documentación. `README.md`, `AUDIT.md`, `PROMPTS.md` y este archivo.
