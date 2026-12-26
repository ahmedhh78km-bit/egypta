import sharp from 'sharp'
import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const files = []
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f)
    if (statSync(p).isDirectory()) walk(p)
    else if (/\.(webp|jpe?g)$/.test(f)) files.push(p)
  }
}
walk('public/images')

for (const f of files.sort()) {
  const m = await sharp(f).metadata()
  console.log(`${m.width}x${m.height}`, `${Math.round(statSync(f).size / 1024)}KB`, f.replaceAll('\\', '/'))
}
