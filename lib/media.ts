import { existsSync } from 'node:fs'
import { join } from 'node:path'

/** Path of a file under public/, or null while nobody has supplied it. PROMPTS.md lists the files the pages look for. */
export const media = (path: string) => (existsSync(join(/*turbopackIgnore: true*/ process.cwd(), 'public', path)) ? path : null)
