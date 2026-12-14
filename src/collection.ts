export const retreats = [
  {
    id: 'fjord',
    name: 'Fjord House',
    location: 'Lysefjord, Norway',
    capacity: '4 guests',
    rooms: '2 bedrooms',
    amenity: 'Private sauna',
    intro: 'A glass pavilion between the pines and the water, with a front-row seat to the changing light on Lysefjord.',
    story: 'One long roof follows the line of the shore. Inside, oak ceilings and a low hearth draw everyone together, while two bedrooms open to the quieter side of the forest.',
    stay: 'Spend the morning on the water in a sea kayak. At dusk, follow the granite steps to the sauna and cool off with a dip in the fjord.',
    views: [
      ['The water’s edge', 'A glass and timber retreat above a still fjord at dusk'],
      ['The living room', 'Warm oak and a linen sofa beside a window overlooking the fjord'],
      ['The sauna', 'A timber sauna looking across the water to the mountains'],
    ],
  },
  {
    id: 'aegean',
    name: 'Casa Selene',
    location: 'Milos, Greece',
    capacity: '6 guests',
    rooms: '3 bedrooms',
    amenity: 'Infinity pool',
    intro: 'A sun-washed hillside home on Milos, built around an olive tree with a pool that meets the Aegean horizon.',
    story: 'Sheltered terraces step down the volcanic hillside. Each bedroom has a separate entrance from the courtyard, where a long stone table gathers the house for late dinners.',
    stay: 'Walk down to the cove before breakfast, then take the shaded seat by the pool. A local cook can bring the day’s catch from Adamas to your table.',
    views: [
      ['The pool terrace', 'An ivory villa, olive tree and infinity pool facing the Aegean at sunset'],
      ['The sea suite', 'Sunlight and linen curtains framing the islands beyond the bedroom'],
      ['The courtyard', 'Olive branches casting shadows across curved plaster walls and limestone steps'],
    ],
  },
  {
    id: 'sugi',
    name: 'Sugi House',
    location: 'Karuizawa, Japan',
    capacity: '2 guests',
    rooms: '1 bedroom',
    amenity: 'Open-air bath',
    intro: 'A cedar house for two, set just above the mossy floor of a forest in the Japanese Highlands.',
    story: 'A covered veranda runs the length of the house. Slide back the paper screens and the tea room, bedroom and forest become one continuous space.',
    stay: 'Start the day with tea on the tatami. Walk the old mountain road to Usui Pass and return for a long soak beneath the maple trees.',
    views: [
      ['The forest house', 'A cedar retreat with illuminated screens surrounded by moss and forest'],
      ['The tea room', 'A tea setting between shoji screens looking out towards cedar trees'],
      ['The open-air bath', 'Steam rising from a stone soaking bath beneath autumn maple leaves'],
    ],
  },
]

export type Retreat = typeof retreats[number]

export const photos = retreats.flatMap((house) =>
  house.views.map(([caption, alt], index) => ({
    house,
    caption,
    alt,
    portrait: index !== 0,
    src: '/images/' + house.id + (index ? '-' + (index - 1) : '') + '.webp',
  })),
)

export type Photo = typeof photos[number]
export const housePhotos = (house: Retreat) => photos.filter(photo => photo.house === house)
export const count = (index: number) => String(index).padStart(2, '0')
export const loop = (index: number, length: number) => (index + length) % length
