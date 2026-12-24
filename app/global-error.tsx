'use client'
import './globals.css'

/** Last resort when the layout itself breaks: no header, no fonts, both languages. */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="es">
      <body>
        <title>Monster Energy</title>
        <main id="main" className="wrap" style={{ display: 'grid', placeContent: 'center start', gap: 24 }}>
          <h1 style={{ fontSize: 'var(--fs-h1)' }}>La web se ha atascado</h1>
          <p className="lead">Prueba otra vez. <span lang="en">The site got stuck. Try again.</span></p>
          <p><button type="button" className="cta" onClick={() => retry()}>Volver a intentarlo</button></p>
        </main>
      </body>
    </html>
  )
}
