// Central image mapping for trip cards, heroes, and galleries.
// All paths are local; missing files fall back to the card placeholder.
export const TRIP_IMAGES = {
  'classic-egypt-tour': '/images/trips/classic-egypt-tour.jpg',
  'nile-cruise-luxor': '/images/hero/hero-aswan.jpg',
  'pyramids-overnight': '/images/trips/pyramids-cairo-overnight.jpg',
  'red-sea-beach-holiday': '/images/trips/hurghada-beach-escape.jpg',
  'dahab-nomad-diving': '/images/trips/dahab-coastal-adventure.jpg',
  'siwa-oasis-desert': '/images/trips/siwa-oasis-retreat.jpg',
  'grand-egyptian-museum': '/images/trips/grand-egyptian-museum.jpg',
  'national-museum-old-cairo': '/images/trips/national-museum-old-cairo.jpg',
  'luxor-ancient-wonders': '/images/trips/luxor-ancient-wonders.jpg',
  'abu-simbel-discovery': '/images/trips/abu-simbel-discovery.jpg',
  'white-desert-expedition': '/images/trips/white-desert-expedition.jpg',
  'new-alamein-experience': '/images/trips/new-alamein-experience.jpg',
}

// Trips whose hero photo is portrait/near-square — shown with
// object-contain so key subjects (e.g. the Tutankhamun mask) are not cropped.
export const TRIP_HERO_CONTAIN = new Set([
  'grand-egyptian-museum',
  'new-alamein-experience',
])

// Desktop hero framing for portrait sources shown with object-cover:
// keeps the main subject inside the cropped window.
export const TRIP_HERO_POSITION = {
  'grand-egyptian-museum': 'lg:object-[center_45%]',
  'new-alamein-experience': 'lg:object-[center_45%]',
}

// Gallery sets — own photo first, then thematically related local assets.
export const TRIP_GALLERIES = {
  'classic-egypt-tour': [
    '/images/trips/classic-egypt-tour.jpg',
    '/images/hero/hero-pyramids.jpg',
    '/images/hero/hero-luxor.jpg',
    '/images/hero/hero-aswan.jpg',
  ],
  'nile-cruise-luxor': [
    '/images/hero/hero-aswan.jpg',
    '/images/hero/hero-luxor.jpg',
    '/images/travel-moments/magic-of-the-nile.jpg',
    '/images/trips/luxor-ancient-wonders.jpg',
  ],
  'pyramids-overnight': [
    '/images/trips/pyramids-cairo-overnight.jpg',
    '/images/trips/giza-pyramids-sphinx.jpg',
    '/images/hero/hero-pyramids.jpg',
  ],
  'red-sea-beach-holiday': [
    '/images/trips/hurghada-beach-escape.jpg',
    '/images/hero/hero-red-sea.jpg',
    '/images/travel-moments/red-sea-escapes.jpg',
  ],
  'dahab-nomad-diving': [
    '/images/trips/dahab-coastal-adventure.jpg',
    '/images/experiences/beaches-relaxation.jpg',
    '/images/hero/hero-red-sea.jpg',
  ],
  'siwa-oasis-desert': [
    '/images/trips/siwa-oasis-retreat.jpg',
    '/images/hero/hero-siwa.jpg',
    '/images/experiences/nature-oases.jpg',
  ],
  'grand-egyptian-museum': [
    '/images/trips/grand-egyptian-museum.jpg',
    '/images/trips/pyramids-cairo-overnight.jpg',
    '/images/hero/hero-pyramids.jpg',
  ],
  'national-museum-old-cairo': [
    '/images/trips/national-museum-old-cairo.jpg',
    '/images/experiences/history-culture.jpg',
    '/images/trips/classic-egypt-tour.jpg',
  ],
  'luxor-ancient-wonders': [
    '/images/trips/luxor-ancient-wonders.jpg',
    '/images/hero/hero-luxor.jpg',
    '/images/experiences/history-culture.jpg',
  ],
  'abu-simbel-discovery': [
    '/images/trips/abu-simbel-discovery.jpg',
    '/images/hero/hero-aswan.jpg',
    '/images/travel-moments/magic-of-the-nile.jpg',
  ],
  'white-desert-expedition': [
    '/images/trips/white-desert-expedition.jpg',
    '/images/trips/siwa-oasis-retreat.jpg',
    '/images/experiences/adventure-exploration.jpg',
  ],
  'new-alamein-experience': [
    '/images/trips/new-alamein-experience.jpg',
    '/images/experiences/beaches-relaxation.jpg',
    '/images/travel-moments/red-sea-escapes.jpg',
  ],
}
