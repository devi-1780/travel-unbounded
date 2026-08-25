import Link from 'next/link';

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[70vh] items-center justify-center bg-cover bg-center text-center text-white"
      style={{
        backgroundImage:
          "linear-gradient(rgba(15,30,25,0.55), rgba(15,30,25,0.55)), url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="mx-auto max-w-2xl px-5">
        <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">
          India&apos;s Most Trusted Experiential Travel Experts
        </h1>
        <p className="mt-4 text-lg text-sand/90">
          Journeys built around the people taking them — not sold from a catalogue.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-full bg-clay px-8 py-3 font-semibold text-white transition hover:bg-clay/90"
        >
          Plan Your Trip
        </Link>
      </div>
    </section>
  );
}
