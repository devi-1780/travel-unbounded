import { Compass, Users, MapPin, Headphones } from 'lucide-react';

const points = [
  {
    icon: Compass,
    title: 'Personally Vetted Experiences',
    description: 'Every destination, resort, and activity has been experienced by our own team first.',
  },
  {
    icon: Users,
    title: 'Local Guides, Real Stories',
    description: 'We work with local experts who know the culture, terrain, and hidden corners.',
  },
  {
    icon: MapPin,
    title: 'Custom Itineraries',
    description: 'No fixed packages — every trip is shaped around what you actually want to see.',
  },
  {
    icon: Headphones,
    title: '24x7 Support',
    description: 'From the moment you land to the moment you&apos;re home, we&apos;re a call away.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-center font-serif text-3xl font-bold text-forest">Why Choose Us</h2>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {points.map(({ icon: Icon, title, description }) => (
            <div key={title} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest/10 text-forest">
                <Icon className="h-7 w-7" strokeWidth={1.75} />
              </div>
              <h3 className="mt-4 font-semibold text-forest">{title}</h3>
              <p className="mt-2 text-sm text-ink/70">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
