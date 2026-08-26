// Placeholder imagery. Swap these seeds for real BeeForReal photography
// before launch — every src is generated from a stable seed so images
// never break, but they are NOT the studio's actual work.
export const img = (seed: string, w = 1200, h = 1500) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`

export type Category =
  | 'Wedding'
  | 'Portrait'
  | 'Landscape'
  | 'Commercial'
  | 'Events'
  | 'Fashion'
  | 'Drone'
  | 'Family'

export interface GalleryImage {
  id: string
  src: string
  category: Category
  title: string
  location: string
  camera: string
  lens: string
  date: string
}

const cats: Category[] = [
  'Wedding',
  'Portrait',
  'Landscape',
  'Commercial',
  'Events',
  'Fashion',
  'Drone',
  'Family',
]

const titles: Record<Category, string[]> = {
  Wedding: ['First Look', 'The Vow', 'Golden Aisle', 'Reception Glow'],
  Portrait: ['Quiet Confidence', 'Studio Light', 'Unposed', 'Window Light'],
  Landscape: ['Before Dawn', 'Ridge Line', 'Low Tide', 'Highveld Sky'],
  Commercial: ['Product Study', 'Brand Line', 'Detail Shot', 'On Location'],
  Events: ['Opening Night', 'Keynote', 'Crowd Energy', 'After Hours'],
  Fashion: ['Editorial I', 'Editorial II', 'Backstage', 'Studio Cut'],
  Drone: ['Aerial Line', 'From Above', 'Coastline', 'City Grid'],
  Family: ['Sunday Light', 'Three Generations', 'Backyard', 'Morning Walk'],
}

const locations = [
  'Johannesburg',
  'Cape Town',
  'Benoni',
  'Pretoria',
  'Durban',
  'Franschhoek',
]
const cameras = ['Canon EOS R5', 'Sony A7 IV', 'Nikon Z8', 'Leica SL2']
const lenses = ['35mm f/1.4', '85mm f/1.2', '24-70mm f/2.8', '50mm f/1.4']

export const galleryImages: GalleryImage[] = Array.from({ length: 32 }).map((_, i) => {
  const category = cats[i % cats.length]
  const titleList = titles[category]
  return {
    id: `img-${i}`,
    src: img(`bfr-${category}-${i}`, 900, 700 + ((i * 137) % 500)),
    category,
    title: titleList[i % titleList.length],
    location: locations[i % locations.length],
    camera: cameras[i % cameras.length],
    lens: lenses[i % lenses.length],
    date: `2026-0${(i % 6) + 1}-1${i % 9}`,
  }
})

export const heroImages = [
  '/images/portfolio/IMG_3326.jpeg',
  '/images/portfolio/IMG_3333.jpeg',
  '/images/portfolio/IMG_3328.jpeg',
  '/images/portfolio/IMG_3334.jpeg',
]

export const bannerImages: Record<string, string> = {
  Wedding: '/images/services/IMG_3346.jpg',
  Portrait: '/images/services/IMG_3347.jpg',
  Corporate: '/images/services/IMG_3352.jpg',
  Events: '/images/services/IMG_3353.jpg',
  Graduation: '/images/services/IMG_3354.jpg',
  Fashion: img('bfr-banner-fashion', 800, 1000),
  Product: img('bfr-banner-product', 800, 1000),
  Drone: img('bfr-banner-drone', 800, 1000),
  Family: '/images/services/family.JPG',
  Branding: img('bfr-banner-branding', 800, 1000),
}
