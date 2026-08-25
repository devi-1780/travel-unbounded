import DestinationCard from './DestinationCard';

export default function DestinationsSection({ title, subtitle, destinations }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <div className="mb-8 text-center">
        <h2 className="font-serif text-3xl font-bold text-forest">{title}</h2>
        {subtitle && <p className="mt-2 text-ink/60">{subtitle}</p>}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>
    </section>
  );
}
