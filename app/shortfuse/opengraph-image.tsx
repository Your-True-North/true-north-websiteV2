import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const alt = "It's never really about what triggers you. The Short Fuse, a free 14 day course from True."
export const size = { width: 1200, height: 630 }
export const contentType = 'image/jpeg'

// The card is a ready-made JPG (og-card.jpg): the sign-up page's look with
// True's portrait. A JPG keeps it small (about 95 KB), because apps such as
// WhatsApp skip large preview images and fall back to the site logo.
export default async function Image() {
  const jpg = await readFile(join(process.cwd(), 'app/shortfuse/og-card.jpg'))
  return new Response(new Uint8Array(jpg), {
    headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=86400' },
  })
}
