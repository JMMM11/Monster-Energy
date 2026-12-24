# TASKS

Las 180 tareas del encargo, con su estado real a 24 de diciembre de 2026.

`[ ]` pendiente · `[~]` hecha, falta comprobarla · `[x]` hecha y comprobada · `[!]` bloqueada por un recurso que no existe todavía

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
- [~] 016 Equilibrio de intensidad
- [~] 017 Prohibiciones estéticas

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
- [x] 033 Contorno
- [x] 034 Tipografía de fondo
- [x] 035 Composición de titulares
- [x] 036 Legibilidad

## Fase 05. Header

- [x] 037 Personalidad
- [x] 038 Tres zonas
- [x] 039 Logotipo original sin cambios
- [x] 040 Fondo inicial
- [~] 041 Scroll
- [~] 042 Navegación
- [~] 043 Hover
- [~] 044 Mega menú de bebidas
- [~] 045 Mega menú de deportes
- [~] 046 Menú móvil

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
- [~] 060 Animación inicial
- [x] 061 Movimiento ambiental. «Nocturne» pide quietud total al acabar el clip, y así queda.
- [x] 062 Transición a la siguiente sección

## Fase 07. Componentes gráficos

- [~] 063 Franja tipográfica con botón de pausa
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
- [~] 075 Filtros
- [~] 076 Cuadrícula
- [x] 077 Tarjeta sin caja
- [x] 078 Fondo individual
- [~] 079 Interacción
- [~] 080 Transición entre filtros
- [~] 081 Estado sin resultados
- [~] 082 Vista rápida
- [~] 083 Selector de sabores
- [~] 084 Fondo reactivo
- [~] 085 Persistencia en la URL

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
- [~] 095 Rotación 3D, limitada al lado de la etiqueta que sale en la foto
- [~] 096 Información nutricional
- [~] 097 Anterior y siguiente
- [~] 098 Relacionados

## Fase 10. Deportes

- [x] 099 Personalidad
- [x] 100 Introducción
- [x] 101 Disciplinas. Las ocho del encargo más monta de toros y MMA.
- [~] 102 Galería expansible
- [~] 103 Tratamiento fotográfico
- [x] 104 Titulares
- [!] 105 Vídeo. No hay metraje autorizado. El reproductor está hecho: basta con dejar el archivo donde dice `PROMPTS.md`.
- [~] 106 Competición con aspecto de retransmisión
- [x] 107 Detalles de movimiento
- [x] 108 Una página por disciplina

## Fase 11. Atletas

- [x] 109 Personalidad
- [~] 110 Encabezado y filtros
- [!] 111 Retratos. Faltan cuatro: Herlings, Webb, Sadowski-Synnott y Bestwick. Las fotos libres que hay enseñan otra marca.
- [x] 112 Tarjetas
- [~] 113 Interacción
- [x] 114 Perfil
- [x] 115 Composición editorial
- [x] 116 Autenticidad

## Fase 12. Eventos y noticias

- [x] 117 Personalidad de eventos
- [x] 118 Evento destacado
- [~] 119 Calendario con filtros
- [x] 120 Tarjetas de eventos
- [~] 121 Cuenta regresiva
- [~] 122 Estados
- [x] 123 Personalidad de noticias
- [x] 124 Noticia principal
- [x] 125 Cuadrícula editorial
- [x] 126 Artículo
- [~] 127 Filtros y «Cargar más»

## Fase 13. Footer

- [x] 128 Personalidad
- [x] 129 Transición
- [x] 130 Tres niveles
- [x] 131 Logotipo
- [x] 132 Lema
- [~] 133 Enlaces
- [x] 134 Redes oficiales, en texto
- [~] 135 Volver arriba
- [x] 136 Información legal

## Fase 14. Movimiento

- [x] 137 Familias de movimiento
- [~] 138 Titulares
- [~] 139 Imágenes
- [~] 140 Activación única
- [~] 141 Parallax
- [~] 142 Botones
- [~] 143 Cursor contextual
- [~] 144 Transiciones entre páginas
- [~] 145 Secuencia fija
- [~] 146 Transición de productos
- [~] 147 Iconos
- [~] 148 Rendimiento
- [~] 149 Movimiento reducido

## Fase 15. Responsive

- [x] 150 Móvil independiente
- [x] 151 Hero móvil
- [~] 152 Tipografía móvil
- [~] 153 Navegación táctil
- [~] 154 Catálogo móvil
- [~] 155 Galerías móviles
- [~] 156 Efectos reducidos
- [~] 157 Adaptación a dispositivos
- [ ] 158 Matriz de 14 anchos

## Fase 16. Accesibilidad, SEO y rendimiento

- [~] 159 HTML semántico
- [ ] 160 Teclado
- [ ] 161 Contraste
- [~] 162 Recursos multimedia
- [~] 163 Imágenes
- [~] 164 Carga prioritaria
- [~] 165 Fuentes
- [~] 166 SEO
- [ ] 167 Objetivos de rendimiento

## Fase 17. Auditorías

- [ ] 168 Personalidad visual
- [ ] 169 Header
- [ ] 170 Hero
- [ ] 171 Catálogo
- [ ] 172 Profundidad y materiales
- [ ] 173 Tipografía
- [ ] 174 Animaciones
- [ ] 175 Responsive
- [ ] 176 Funcional
- [ ] 177 Diseños genéricos

## Fase 18. Entrega

- [ ] 178 Revisión de precisión
- [ ] 179 Verificación técnica
- [ ] 180 Documentación
