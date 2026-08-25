import Image from 'next/image';
import Link from 'next/link';

export default function DestinationCard({ destination }) {
  const { id, name, image, description, price } = destination;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-forest/5 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-bold text-forest">{name}</h3>
        <p className="mt-2 flex-1 text-sm text-ink/70">{description}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-clay">
            Starting from ₹{price.toLocaleString('en-IN')}
          </span>
          <Link
            href={`/contact?destination=${id}`}
            className="rounded-full border border-forest px-4 py-1.5 text-xs font-semibold text-forest transition hover:bg-forest hover:text-white"
          >
            Enquire
          </Link>
        </div>
      </div>
    </div>
  );
}
