// Static/dummy destination data used across the site.
// Images are hotlinked from Unsplash for placeholder purposes.

export const destinations = [
  // ---------- India ----------
  {
    id: 'kerala',
    name: 'Kerala',
    country: 'India',
    category: 'india',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
    description:
      'Drift through the calm backwaters on a houseboat, wander spice-scented hill towns, and unwind on palm-fringed beaches.',
    price: 24999,
  },
  {
    id: 'himachal-pradesh',
    name: 'Himachal Pradesh',
    country: 'India',
    category: 'india',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
    description:
      'Snow-capped peaks, pine-covered valleys, and cosy mountain towns made for slow mornings and long treks.',
    price: 21999,
  },
  {
    id: 'ladakh',
    name: 'Ladakh',
    country: 'India',
    category: 'india',
    image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80',
    description:
      'High-altitude desert landscapes, turquoise lakes, and ancient monasteries under some of the clearest skies on earth.',
    price: 32999,
  },
  {
    id: 'andaman',
    name: 'Andaman',
    country: 'India',
    category: 'india',
    image: 'https://images.unsplash.com/photo-1589197331516-4d84b72ebde3?auto=format&fit=crop&w=800&q=80',
    description:
      'Powder-white beaches, coral reefs, and turquoise water — an island escape without leaving the country.',
    price: 27999,
  },
  {
    id: 'goa',
    name: 'Goa',
    country: 'India',
    category: 'india',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    description:
      'Sun-soaked beaches, laid-back beach shacks, Portuguese-era lanes, and sunsets that stop conversations.',
    price: 15999,
  },
  // ---------- International ----------
  {
    id: 'kenya',
    name: 'Kenya',
    country: 'Kenya',
    category: 'international',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80',
    description:
      'Watch the Big Five at dawn in the Masai Mara and experience the Great Migration up close.',
    price: 129999,
  },
  {
    id: 'vietnam',
    name: 'Vietnam',
    country: 'Vietnam',
    category: 'international',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80',
    description:
      'Cruise the limestone karsts of Ha Long Bay at sunset and explore lantern-lit old towns.',
    price: 89999,
  },
  {
    id: 'tanzania',
    name: 'Tanzania',
    country: 'Tanzania',
    category: 'international',
    image: 'https://images.unsplash.com/photo-1516724562728-afc824a36e84?auto=format&fit=crop&w=800&q=80',
    description:
      'Endless Serengeti plains, Ngorongoro Crater wildlife, and safari camps under a blanket of stars.',
    price: 139999,
  },
  {
    id: 'iceland',
    name: 'Iceland',
    country: 'Iceland',
    category: 'international',
    image: 'https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=800&q=80',
    description:
      'Thundering waterfalls, glacier lagoons, and — if you time it right — the Northern Lights overhead.',
    price: 164999,
  },
  {
    id: 'sri-lanka',
    name: 'Sri Lanka',
    country: 'Sri Lanka',
    category: 'international',
    image: 'https://images.unsplash.com/photo-1586183189334-1a1e9e6be1e4?auto=format&fit=crop&w=800&q=80',
    description:
      'Misty tea plantations, ancient forts, and coastlines where the jungle meets the sea.',
    price: 74999,
  },
];

export const getDestinationsByCategory = (category) =>
  destinations.filter((d) => d.category === category);

export const getDestinationById = (id) => destinations.find((d) => d.id === id);
