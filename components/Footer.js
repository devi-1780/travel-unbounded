import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-forest/10 bg-forest text-sand">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-3">
        <div>
          <p className="font-serif text-lg font-bold">Travel Unbounded</p>
          <p className="mt-2 text-sm text-sand/70">
            India&apos;s Most Trusted Experiential Travel Experts.
          </p>
        </div>

        <div className="text-sm text-sand/80">
          <p className="font-semibold text-sand">Offices</p>
          <p className="mt-2">Bengaluru — HQ</p>
          <p>Kochi — Kerala</p>
          <p>Nairobi — Kenya</p>
        </div>

        <div className="text-sm text-sand/80">
          <p className="font-semibold text-sand">Explore</p>
          <ul className="mt-2 space-y-1">
            <li><Link href="/" className="hover:text-clay">Home</Link></li>
            <li><Link href="/about" className="hover:text-clay">About</Link></li>
            <li><Link href="/contact" className="hover:text-clay">Enquire</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-sand/10 py-4 text-center text-xs text-sand/50">
        © {new Date().getFullYear()} Travel Unbounded. All rights reserved.
      </div>
    </footer>
  );
}
