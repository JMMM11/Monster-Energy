import localFont from 'next/font/local'

/** Chivo Mono, only where a machine would have printed the text: tickets, the edge of a film. */
export const mono = localFont({ src: '../../app/fonts/mono.woff2', variable: '--font-mono', display: 'swap', preload: false })
