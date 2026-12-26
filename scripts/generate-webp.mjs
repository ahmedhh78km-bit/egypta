// One-off asset generator: creates responsive WebP variants of the
// site's JPG images. Originals are left untouched.
// Usage: node scripts/generate-webp.mjs
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(root, 'public')

const SOURCES = [
  'images/hero/hero-pyramids.jpg',
  'images/hero/hero-luxor.jpg',
  'images/hero/hero-aswan.jpg',
  'images/hero/hero-red-sea.jpg',
  'images/hero/hero-siwa.jpg',
  'images/welcome-egypt/welcome-egypt.jpg',
  'images/trips/classic-egypt-tour.jpg',
  'images/trips/red-sea-beach-holiday.jpg',
  'images/trips/siwa-oasis-desert.jpg',
  'images/experiences/history-culture.jpg',
  'images/experiences/beaches-relaxation.jpg',
  'images/experiences/nature-oases.jpg',
  'images/experiences/adventure-exploration.jpg',
  'images/travel-moments/timeless-pyramids.jpg',
  'images/travel-moments/magic-of-the-nile.jpg',
  'images/travel-moments/red-sea-escapes.jpg',
  'images/travel-moments/serenity-of-siwa.jpg',
  'images/trips/trips-hero.jpg',
  'images/trips/pyramids-cairo-overnight.jpg',
  'images/trips/grand-egyptian-museum.jpg',
  'images/trips/giza-pyramids-sphinx.jpg',
  'images/trips/hurghada-beach-escape.jpg',
  'images/trips/dahab-coastal-adventure.jpg',
  'images/trips/siwa-oasis-retreat.jpg',
  'images/trips/luxor-ancient-wonders.jpg',
  'images/trips/national-museum-old-cairo.jpg',
  'images/trips/abu-simbel-discovery.jpg',
  'images/trips/white-desert-expedition.jpg',
  'images/trips/new-alamein-experience.jpg',
  'images/destinations/giza.jpg',
  'images/destinations/luxor.jpg',
  'images/destinations/aswan.jpg',
  'images/destinations/red-sea.jpg',
  'images/destinations/siwa.jpg',
]

const WIDTHS = [800, 1600, 2400]
const QUALITY = 80

for (const rel of SOURCES) {
  const input = join(publicDir, rel)
  let meta
  try {
    meta = await sharp(input).metadata()
  } catch {
    console.warn(`⚠ missing, skipped: ${rel}`)
    continue
  }
  const origWidth = meta.width

  // Never upscale: only emit widths strictly smaller than the source.
  const widths = WIDTHS.filter((w) => w < origWidth)
  if (widths.length === 0) widths.push(origWidth)

  for (const width of widths) {
    const out = join(
      publicDir,
      rel.replace(/\.jpg$/i, `-${width}w.webp`)
    )
    await mkdir(dirname(out), { recursive: true })
    await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 5 })
      .toFile(out)
    console.log(`✓ ${rel} → ${width}w`)
  }
}
