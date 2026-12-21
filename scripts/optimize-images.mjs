// Turns source images in assets-src/ into WebP files in public/images/.
// Photos of me are grayscale; project screenshots keep their colour.
import sharp from 'sharp'

const jobs = [
  {
    // 4:5 crop centred on the face
    input: 'assets-src/portrait.jpg',
    crop: { left: 180, top: 0, width: 740, height: 924 },
    name: 'portrait',
    widths: [480, 720],
    ratio: 5 / 4,
    grayscale: true,
  },
  {
    // 4:5 crop around the three people on stage
    input: 'assets-src/sambal-event.jpg',
    crop: { left: 212, top: 12, width: 438, height: 548 },
    name: 'about',
    widths: [438],
    ratio: 5 / 4,
    grayscale: true,
  },
  { input: 'assets-src/pos.jpg', name: 'projects/pos', widths: [640, 1200], ratio: 10 / 16 },
  { input: 'assets-src/cms.jpg', name: 'projects/cms', widths: [640, 1200], ratio: 10 / 16 },
]

for (const job of jobs) {
  let image = sharp(job.input)
  if (job.crop) image = image.extract(job.crop)
  if (job.grayscale) image = image.grayscale().linear(1.15, -12)
  for (const width of job.widths) {
    const out = `public/images/${job.name}-${width}.webp`
    await image
      .clone()
      .resize({ width, height: Math.round(width * job.ratio), fit: 'cover' })
      .webp({ quality: 80 })
      .toFile(out)
    console.log(out)
  }
}
